// lib/acceptLoad.ts
// Accept a load safely. Runs as a transaction, so if two carriers click
// "Accept" at the same time, only the first one wins.
import { doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export class AcceptLoadError extends Error {
  constructor(
    public code: "not_verified" | "already_taken" | "not_found",
    message: string
  ) {
    super(message);
  }
}

export async function acceptLoad(loadId: string, uid: string) {
  const loadRef = doc(db, "shipments", loadId);
  const driverRef = doc(db, "drivers", uid);

  await runTransaction(db, async (tx) => {
    const [loadSnap, driverSnap] = await Promise.all([tx.get(loadRef), tx.get(driverRef)]);

    if (!driverSnap.exists() || driverSnap.data().status !== "approved") {
      throw new AcceptLoadError(
        "not_verified",
        "Your carrier account is still being verified. You can accept loads once it's approved."
      );
    }
    if (!loadSnap.exists()) {
      throw new AcceptLoadError("not_found", "This load no longer exists.");
    }
    if (loadSnap.data().status !== "open") {
      throw new AcceptLoadError("already_taken", "Sorry, another carrier just took this load.");
    }

    const d = driverSnap.data();

    tx.update(loadRef, {
      status: "matched",
      carrierId: uid,
      // Public carrier info the shipper can see. The full driver profile
      // (licence, documents) stays private.
      carrier: {
        fullName: d.fullName || "",
        companyName: d.companyName || "",
        truckType: d.truckType || "",
        cargoInsured: !!d.cargoInsured,
        insuranceProvider: d.insuranceProvider || "",
      },
      matchedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
}

export function acceptErrorMessage(err: unknown) {
  if (err instanceof AcceptLoadError) return err.message;
  return "Couldn't accept this load. Please try again.";
}
