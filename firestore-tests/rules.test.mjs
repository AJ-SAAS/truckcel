// Firestore rules tests for FTLcargo. Run with the emulator:
//   npx firebase emulators:exec --only firestore --project demo-t "node test.mjs"
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { readFileSync } from "fs";
import { doc, setDoc, getDoc, updateDoc, runTransaction, increment, deleteField } from "firebase/firestore";

const env = await initializeTestEnvironment({
  projectId: "demo-t",
  firestore: { rules: readFileSync(new URL("../firestore.rules", import.meta.url), "utf8"), host: "127.0.0.1", port: 8080 },
});

await env.withSecurityRulesDisabled(async (c) => {
  const d = c.firestore();
  await setDoc(doc(d, "users/ship"), { role: "shipper" });
  await setDoc(doc(d, "users/ship2"), { role: "shipper" });
  await setDoc(doc(d, "users/drvA"), { role: "driver" });
  await setDoc(doc(d, "users/drvB"), { role: "driver" });
  await setDoc(doc(d, "users/drvP"), { role: "driver" });
  await setDoc(doc(d, "drivers/drvA"), { status: "approved", fullName: "A" });
  await setDoc(doc(d, "drivers/drvB"), { status: "approved", fullName: "B" });
  await setDoc(doc(d, "drivers/drvP"), { status: "pending_review" });
});

const db = (u) => env.authenticatedContext(u).firestore();
const anon = env.unauthenticatedContext().firestore();
const S = db("ship"), S2 = db("ship2"), A = db("drvA"), B = db("drvB"), P = db("drvP");
const L1 = (d) => doc(d, "shipments/L1");

let ok = 0, bad = 0;
async function t(name, fn) {
  try { await fn(); console.log("PASS", name); ok++; }
  catch (e) { console.log("FAIL", name, e.message); bad++; }
}
const yes = (p) => () => assertSucceeds(p());
const no = (p) => () => assertFails(p());

// Creating and reading
await t("shipper creates open load", yes(() => setDoc(L1(S), { shipperId: "ship", status: "open", weightKg: 500 })));
await t("driver can't create load", no(() => setDoc(doc(A, "shipments/X"), { shipperId: "drvA", status: "open" })));
await t("shipper can't create pre-booked load", no(() => setDoc(doc(S, "shipments/X2"), { shipperId: "ship", status: "matched", carrierId: "drvA" })));
await t("logged-out visitor can't read loads", no(() => getDoc(L1(anon))));
await t("shipper edits own open load", yes(() => updateDoc(L1(S), { weightKg: 600 })));
await t("other shipper can't edit it", no(() => updateDoc(L1(S2), { weightKg: 1 })));

// Verification
await t("unverified driver can't request", no(() => updateDoc(L1(P), { status: "requested", carrierId: "drvP" })));
await t("driver can't approve themselves", no(() => updateDoc(doc(P, "drivers/drvP"), { status: "approved" })));
await t("driver can't sign up as approved", no(() => setDoc(doc(db("drvN"), "drivers/drvN"), { status: "approved" })));

// Request / withdraw / decline / confirm
await t("carrier can't skip straight to booked", no(() => updateDoc(L1(A), { status: "matched", carrierId: "drvA" })));
await t("approved A requests", yes(() => updateDoc(L1(A), { status: "requested", carrierId: "drvA", carrier: { fullName: "A" } })));
await t("B can't take a requested load", no(() => updateDoc(L1(B), { status: "requested", carrierId: "drvB" })));
await t("A can't confirm itself", no(() => updateDoc(L1(A), { status: "matched" })));
await t("A withdraws", yes(() => updateDoc(L1(A), { status: "open", carrierId: deleteField(), carrier: deleteField() })));
await t("B requests after withdraw", yes(() => updateDoc(L1(B), { status: "requested", carrierId: "drvB", carrier: { fullName: "B" } })));
await t("decline must record who was declined", no(() => updateDoc(L1(S), { status: "open", carrierId: deleteField(), carrier: deleteField() })));
await t("shipper declines B", yes(() => updateDoc(L1(S), { status: "open", carrierId: deleteField(), carrier: deleteField(), lastDeclinedCarrierId: "drvB" })));
await t("A requests again", yes(() => updateDoc(L1(A), { status: "requested", carrierId: "drvA", carrier: { fullName: "A" } })));
await t("other shipper can't confirm", no(() => updateDoc(L1(S2), { status: "matched" })));
await t("shipper confirms A", yes(() => updateDoc(L1(S), { status: "matched" })));
await t("shipper can't edit a booked load", no(() => updateDoc(L1(S), { weightKg: 1 })));
await t("shipper can't read private driver doc", no(() => getDoc(doc(S, "drivers/drvA"))));

// Trip
await t("B can't start A's trip", no(() => updateDoc(L1(B), { status: "in_transit" })));
await t("A starts trip", yes(() => updateDoc(L1(A), { status: "in_transit" })));
await t("deliver without photo fails", no(() => updateDoc(L1(A), { status: "delivered" })));
await t("deliver with photo", yes(() => updateDoc(L1(A), { status: "delivered", podImageUrl: "x" })));
await t("completedTrips +1 ok", yes(() => updateDoc(doc(A, "drivers/drvA"), { completedTrips: increment(1) })));
await t("completedTrips +5 blocked", no(() => updateDoc(doc(A, "drivers/drvA"), { completedTrips: increment(5) })));
await t("can't switch role", no(() => updateDoc(doc(A, "users/drvA"), { role: "shipper" })));

// Cancelling
await t("shipper cancels a requested load", yes(async () => {
  await setDoc(doc(S, "shipments/L2"), { shipperId: "ship", status: "open" });
  await updateDoc(doc(A, "shipments/L2"), { status: "requested", carrierId: "drvA" });
  await updateDoc(doc(S, "shipments/L2"), { status: "cancelled" });
}));

// Two carriers click at the same moment
await setDoc(doc(S, "shipments/L3"), { shipperId: "ship", status: "open" });
const req = (d, u) => runTransaction(d, async (tx) => {
  const s = await tx.get(doc(d, "shipments/L3"));
  if (s.data().status !== "open") throw new Error("taken");
  tx.update(doc(d, "shipments/L3"), { status: "requested", carrierId: u });
});
const r = await Promise.allSettled([req(A, "drvA"), req(B, "drvB")]);
const wins = r.filter((x) => x.status === "fulfilled").length;
await t(`race: exactly one winner (got ${wins})`, async () => { if (wins !== 1) throw new Error("expected 1"); });

console.log(`${ok} passed, ${bad} failed`);
await env.cleanup();
process.exit(bad ? 1 : 0);
