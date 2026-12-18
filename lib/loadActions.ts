// lib/loadActions.ts
// Booking flow:
//   open  --(carrier requests)-->  requested  --(shipper confirms)-->  matched
//                                     |
//                                     +--(shipper declines / carrier withdraws)--> open
//
// Every step runs in a transaction, so two people acting at the same time
// can't overwrite each other. Firestore rules enforce the same steps.
import { deleteField, doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

export class LoadActionError extends Error {}

export function loadActionMessage(err: unknown) {
  if (err instanceof LoadActionError) return err.message;
  return "Something went wrong. Please try again.";
}

// Fire-and-forget email trigger. Never blocks or breaks the UI.
export async function notify(event: string, loadId?: string) {
  try {
    const token = await auth.currentUser?.getIdToken();
    if (!token) return;
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ event, loadId }),
    });
  } catch (err) {
    console.warn("Email notification failed:", err);
  }
}

// Carrier asks to take an open load
export async function requestLoad(loadId: string, uid: string) {
  const loadRef = doc(db, "shipments", loadId);
  const driverRef = doc(db, "drivers", uid);

  await runTransaction(db, async (tx) => {
    const [loadSnap, driverSnap] = await Promise.all([tx.get(loadRef), tx.get(driverRef)]);

    if (!driverSnap.exists() || driverSnap.data().status !== "approved") {
      throw new LoadActionError(
        "Your carrier account is still being verified. You can request loads once it's approved."
      );
    }
    if (!loadSnap.exists()) throw new LoadActionError("This load no longer exists.");
    if (loadSnap.data().status !== "open") {
      throw new LoadActionError("Sorry, another carrier just requested this load.");
    }

    const d = driverSnap.data();
    tx.update(loadRef, {
      status: "requested",
      carrierId: uid,
      // Public carrier info the shipper sees before confirming.
      // Phone and email are only shared by email after the shipper confirms.
      carrier: {
        fullName: d.fullName || "",
        companyName: d.companyName || "",
        truckType: d.truckType || "",
        cargoInsured: !!d.cargoInsured,
        insuranceProvider: d.insuranceProvider || "",
        completedTrips: Number(d.completedTrips) || 0,
      },
      requestedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  notify("requested", loadId);
}

// Carrier changes their mind before the shipper answers
export async function withdrawRequest(loadId: string, uid: string) {
  const loadRef = doc(db, "shipments", loadId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(loadRef);
    if (!snap.exists() || snap.data().status !== "requested" || snap.data().carrierId !== uid) {
      throw new LoadActionError("This request can't be withdrawn any more.");
    }
    tx.update(loadRef, {
      status: "open",
      carrierId: deleteField(),
      carrier: deleteField(),
      updatedAt: serverTimestamp(),
    });
  });
}

// Shipper accepts the carrier
export async function confirmCarrier(loadId: string, uid: string) {
  const loadRef = doc(db, "shipments", loadId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(loadRef);
    if (!snap.exists() || snap.data().shipperId !== uid) {
      throw new LoadActionError("You can only confirm carriers on your own loads.");
    }
    if (snap.data().status !== "requested") {
      throw new LoadActionError("This request is no longer waiting for you. Refresh the page.");
    }
    tx.update(loadRef, {
      status: "matched",
      matchedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  notify("confirmed", loadId);
}

// Shipper says no. Load goes back on the board.
export async function declineCarrier(loadId: string, uid: string) {
  const loadRef = doc(db, "shipments", loadId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(loadRef);
    if (!snap.exists() || snap.data().shipperId !== uid) {
      throw new LoadActionError("You can only decline carriers on your own loads.");
    }
    if (snap.data().status !== "requested") {
      throw new LoadActionError("This request is no longer waiting for you. Refresh the page.");
    }
    tx.update(loadRef, {
      status: "open",
      lastDeclinedCarrierId: snap.data().carrierId,
      carrierId: deleteField(),
      carrier: deleteField(),
      updatedAt: serverTimestamp(),
    });
  });

  notify("declined", loadId);
}
