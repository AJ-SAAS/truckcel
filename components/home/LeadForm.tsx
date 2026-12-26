"use client";

import Link from "next/link";
import { useState } from "react";
import type { Who } from "./motion";

const FORMS = {
  carrier: {
    title: "Where's your truck going?",
    button: "Find me a load",
    note: "Free to join. No job, no fee.",
    fields: [
      { name: "from", label: "From", placeholder: "Hamburg" },
      { name: "to", label: "To", placeholder: "Riga" },
      { name: "when", label: "Leaving", placeholder: "Thursday" },
      { name: "pallets", label: "Free pallets", placeholder: "9" },
    ],
  },
  shipper: {
    title: "What are you sending?",
    button: "Get a price",
    note: "See the full price first. Book only if you like it.",
    fields: [
      { name: "from", label: "Pick up", placeholder: "Hamburg" },
      { name: "to", label: "Drop off", placeholder: "Riga" },
      { name: "pallets", label: "Pallets", placeholder: "6" },
      { name: "weight", label: "Total weight, kg", placeholder: "1500" },
    ],
  },
};

const labelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 5,
  minWidth: 0,
  fontSize: 14,
  fontWeight: 600,
};

const inputStyle: React.CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  height: 48,
  border: "1px solid #8792a6",
  borderRadius: 6,
  padding: "0 12px",
  fontSize: 16,
  fontWeight: 400,
  color: "#0e1a30",
  background: "#ffffff",
};

// Render with key={who}, so each side gets a fresh form.
export default function LeadForm({ who }: { who: Who }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const form = FORMS[who];

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, who }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <div role="status" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.15, fontWeight: 800 }}>Got it. We&apos;re on it.</h2>
        <p style={{ margin: 0, fontSize: 17, color: "#36435b" }}>
          We&apos;ll get back to you {who === "carrier" ? "if we find a load that fits" : "with a price if we find a truck"}.
        </p>
        <Link href="/register" style={{ fontSize: 17, fontWeight: 700, textDecoration: "underline", padding: "10px 0" }}>
          Create a free account
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={send} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <h2 style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>{form.title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
        {form.fields.map((f) => (
          <label key={f.name} style={labelStyle}>
            {f.label}
            <input
              type="text"
              name={f.name}
              placeholder={f.placeholder}
              required
              maxLength={80}
              inputMode={f.name === "pallets" || f.name === "weight" ? "numeric" : undefined}
              style={inputStyle}
            />
          </label>
        ))}
        <label style={{ ...labelStyle, gridColumn: "1 / -1" }}>
          Your phone or email
          <input type="text" name="contact" placeholder="So we can reach you" required minLength={6} maxLength={120} style={inputStyle} />
        </label>
        {/* Hidden from people. Bots fill it in, and the server drops those. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        style={{ minHeight: 52, border: 0, borderRadius: 6, background: "#ff7a1a", color: "#0e1a30", fontSize: 18, fontWeight: 800, cursor: "pointer" }}
      >
        {state === "sending" ? "Sending..." : form.button}
      </button>
      {state === "failed" ? (
        <p role="alert" style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#a11a00" }}>
          That didn&apos;t send. Please try again in a minute.
        </p>
      ) : (
        <p style={{ margin: 0, fontSize: 15, color: "#47536a" }}>{form.note}</p>
      )}
    </form>
  );
}
