// app/api/lead/route.ts
// Emails homepage form entries to ADMIN_EMAIL. Uses the same Resend settings
// as app/api/notify. Answers with an error when the email was not sent, so the
// form never tells a visitor "got it" when nobody did.
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const FROM = process.env.EMAIL_FROM || "FTLcargo <bookings@ftlcargo.com>";

const LABELS: Record<string, string> = {
  from: "From",
  to: "To",
  when: "Leaving",
  pallets: "Pallets",
  weight: "Weight (kg)",
  contact: "Contact",
};

const REQUIRED = {
  carrier: ["from", "to", "when", "pallets", "contact"],
  shipper: ["from", "to", "pallets", "weight", "contact"],
};

// Light brake on repeat sends. Each server instance keeps its own count.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  times.push(now);
  recent.set(ip, times);
  return times.length > 5;
}

const clean = (v: unknown) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 120) : "";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }

  // Bots fill the hidden field. Let them think it worked.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const who = body.who;
  if (who !== "carrier" && who !== "shipper") {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  const lead = Object.fromEntries(REQUIRED[who].map((k) => [k, clean(body[k])]));
  if (Object.values(lead).some((v) => !v)) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) {
    return NextResponse.json({ error: "too many requests" }, { status: 429 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL;
  if (!key || !to) {
    console.error("[lead] RESEND_API_KEY or ADMIN_EMAIL missing, lead not sent");
    return NextResponse.json({ error: "not set up" }, { status: 503 });
  }

  const subject = `${who === "carrier" ? "Truck" : "Goods"}: ${lead.from} to ${lead.to}, ${lead.pallets} pallets`;
  const text = REQUIRED[who].map((k) => `${LABELS[k]}: ${lead[k]}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to, subject, text }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("[lead] email failed", err);
    return NextResponse.json({ error: "not sent" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
