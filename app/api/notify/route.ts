// app/api/notify/route.ts
// Sends booking emails. The browser only says "this happened". The server
// checks the load really is in that state and the caller is allowed to
// trigger it, then sends each email at most once.
import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminApp, adminAuth, adminDb } from "@/lib/server/firebaseAdmin";

export const runtime = "nodejs";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://ftlcargo.com";
const FROM = process.env.EMAIL_FROM || "FTLcargo <bookings@ftlcargo.com>";

type Event = "requested" | "confirmed" | "declined" | "driver_onboarded";

async function sendEmail(to: string | undefined, subject: string, text: string) {
  if (!to) return;
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn(`[notify] RESEND_API_KEY missing. Would send to ${to}: ${subject}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to, subject, text }),
  });
  if (!res.ok) console.error("[notify] Resend error", res.status, await res.text());
}

async function emailOf(uid: string | undefined): Promise<string | undefined> {
  if (!uid) return;
  const snap = await adminDb().doc(`users/${uid}`).get();
  return snap.get("email") || (await adminAuth().getUser(uid)).email;
}

// Returns true the first time a key is claimed, false after that.
async function claimOnce(path: string, key: string) {
  const ref = adminDb().doc(path);
  return adminDb().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.get(`notified.${key}`)) return false;
    tx.update(ref, { [`notified.${key}`]: FieldValue.serverTimestamp() });
    return true;
  });
}

function route(l: FirebaseFirestore.DocumentData) {
  return `${l.pickupCity} to ${l.deliveryCity}`;
}

function loadSummary(l: FirebaseFirestore.DocumentData) {
  return [
    `Route: ${route(l)}`,
    `Pickup date: ${l.pickupDate || "not set"}`,
    l.pallets ? `Pallets: ${l.pallets}` : null,
    `Weight: ${l.weightKg} kg`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(req: NextRequest) {
  if (!adminApp()) {
    console.warn("[notify] FIREBASE_SERVICE_ACCOUNT missing, emails are off");
    return NextResponse.json({ ok: true, skipped: true });
  }

  // Who is calling?
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  let uid: string;
  try {
    uid = (await adminAuth().verifyIdToken(token)).uid;
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { event, loadId } = (await req.json()) as { event: Event; loadId?: string };

  // ---- New carrier finished onboarding: tell the admin to verify them ----
  if (event === "driver_onboarded") {
    const dSnap = await adminDb().doc(`drivers/${uid}`).get();
    if (!dSnap.exists || dSnap.get("status") !== "pending_review") {
      return NextResponse.json({ ok: true });
    }
    if (!(await claimOnce(`drivers/${uid}`, "review"))) return NextResponse.json({ ok: true });

    const d = dSnap.data()!;
    const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    await sendEmail(
      process.env.ADMIN_EMAIL,
      `New carrier to verify: ${d.companyName || d.fullName}`,
      `A new carrier just signed up.

Name: ${d.fullName}
Company: ${d.companyName || "-"}
Phone: ${d.phone || "-"}
Email: ${await emailOf(uid)}
Truck: ${d.truckType || "-"}, ${d.capacityKg || "?"} kg, plate ${d.licensePlate || "-"}
Main route: ${d.primaryFrom || "?"} to ${d.primaryTo || "?"}
Insurance: ${d.insuranceProvider || "-"} ${d.insurancePolicyNumber || ""}

Licence front: ${d.licenseFrontUrl || "not uploaded"}
Licence back: ${d.licenseBackUrl || "not uploaded"}
Insurance doc: ${d.insuranceUrl || "not uploaded"}

To approve, open their record and set status to "approved":
https://console.firebase.google.com/project/${project}/firestore/data/~2Fdrivers~2F${uid}`
    );
    return NextResponse.json({ ok: true });
  }

  // ---- Load events ----
  if (!loadId) return NextResponse.json({ error: "missing loadId" }, { status: 400 });
  const path = `shipments/${loadId}`;
  const snap = await adminDb().doc(path).get();
  if (!snap.exists) return NextResponse.json({ error: "not found" }, { status: 404 });
  const l = snap.data()!;
  const link = `${SITE}/loads/${loadId}`;

  if (event === "requested") {
    if (l.status !== "requested" || l.carrierId !== uid) return NextResponse.json({ ok: true });
    const stamp = l.requestedAt?.toMillis?.() ?? "x";
    if (!(await claimOnce(path, `requested_${uid}_${stamp}`))) return NextResponse.json({ ok: true });

    const c = l.carrier || {};
    await sendEmail(
      await emailOf(l.shipperId),
      `A carrier wants your load: ${route(l)}`,
      `Good news. A verified carrier wants to take your load.

Carrier: ${c.fullName}${c.companyName ? `, ${c.companyName}` : ""}
Truck: ${c.truckType || "-"}
Cargo insurance: ${c.cargoInsured ? `yes${c.insuranceProvider ? `, ${c.insuranceProvider}` : ""}` : "not confirmed"}

${loadSummary(l)}

Confirm or decline here:
${link}

Once you confirm, we'll send you their phone and email.

FTLcargo`
    );
    return NextResponse.json({ ok: true });
  }

  if (event === "confirmed") {
    if (l.shipperId !== uid || !["matched", "in_transit", "delivered"].includes(l.status)) {
      return NextResponse.json({ ok: true });
    }
    if (!(await claimOnce(path, "confirmed"))) return NextResponse.json({ ok: true });

    const d = (await adminDb().doc(`drivers/${l.carrierId}`).get()).data() || {};
    const carrierEmail = await emailOf(l.carrierId);
    const shipperEmail = await emailOf(l.shipperId);

    await Promise.all([
      sendEmail(
        shipperEmail,
        `Booked: ${route(l)}`,
        `Your load is booked.

Your carrier:
${d.fullName}${d.companyName ? `, ${d.companyName}` : ""}
Phone: ${d.phone || "-"}
Email: ${carrierEmail}
Truck plate: ${d.licensePlate || "-"}

${loadSummary(l)}

Give them a call to agree the pickup time. You can follow the load here:
${link}

FTLcargo`
      ),
      sendEmail(
        carrierEmail,
        `You got the load: ${route(l)}`,
        `The shipper confirmed you. The load is yours.

${loadSummary(l)}
Pickup address: ${l.pickupAddress || l.pickupCity}
Delivery address: ${l.deliveryAddress || l.deliveryCity}
${l.specialInstructions ? `Notes: ${l.specialInstructions}\n` : ""}
Shipper email: ${shipperEmail}

Reach out to agree the pickup time. When you set off, tap "Start trip" here:
${link}

FTLcargo`
      ),
    ]);
    return NextResponse.json({ ok: true });
  }

  if (event === "declined") {
    const declined = l.lastDeclinedCarrierId;
    if (l.shipperId !== uid || !declined) return NextResponse.json({ ok: true });
    const stamp = l.updatedAt?.toMillis?.() ?? "x";
    if (!(await claimOnce(path, `declined_${declined}_${stamp}`))) return NextResponse.json({ ok: true });

    await sendEmail(
      await emailOf(declined),
      `Not this time: ${route(l)}`,
      `The shipper went with someone else for ${route(l)}.

No problem. There are more loads waiting:
${SITE}/browse-loads

FTLcargo`
    );
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "unknown event" }, { status: 400 });
}
