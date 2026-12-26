"use client";

// The same job on two bills, with sliders so carriers can use their own numbers.
import { useState } from "react";
import { useReveal } from "./motion";

// 5% from each side: 10% in total, never under €20 or over €75 a job
function jobPrices(job: number, cutPercent: number) {
  const fee = Math.min(75, Math.max(20, job * 0.1));
  const paid = Math.round(job + fee / 2);
  const ourPay = Math.round(job - fee / 2);
  const agentCut = Math.round((paid * cutPercent) / 100);
  return { paid, ourPay, ourFee: paid - ourPay, agentCut, agentPay: paid - agentCut };
}

const euros = (n: number) => n.toLocaleString("en-GB");

export default function PriceCompare() {
  const [job, setJobPrice] = useState(300);
  const [cut, setCutPercent] = useState(20);
  const { ref: priceRef, shown, setShown } = useReveal<HTMLDivElement>(1400);

  const prices = jobPrices(job, cut);
  const paid = euros(prices.paid);
  const ourPay = euros(prices.ourPay);
  const ourFee = prices.ourFee;
  const agentCut = euros(prices.agentCut);
  const agentPay = euros(prices.agentPay);
  const gain = euros(prices.ourPay - prices.agentPay);
  const jobText = euros(job);
  const barScale = shown ? "scaleX(0)" : "scaleX(1)";
  const barsLabel = shown ? "Hide it again" : "Show what they hid";
  const toggleBars = () => setShown(!shown);
  const setJob = (e: React.ChangeEvent<HTMLInputElement>) => setJobPrice(Number(e.target.value));
  const setCut = (e: React.ChangeEvent<HTMLInputElement>) => setCutPercent(Number(e.target.value));

  return (
    <section id="price" style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 24px", display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h2 style={{ margin: 0, maxWidth: "13em", fontSize: "clamp(38px, 5vw, 66px)", lineHeight: 1.03, fontWeight: 800, letterSpacing: "-0.02em" }}>
          Ask your agent what the shipper paid.
        </h2>
        <p style={{ margin: 0, maxWidth: "34em", fontSize: 20, color: "#36435b" }}>
          If they won&apos;t say, that&apos;s your answer. Here&apos;s the same job on two bills.
        </p>
      </div>
      <div ref={priceRef} style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 24 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: "26px 28px", background: "#eef1f6", display: "flex", flexDirection: "column", gap: 6 }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>
            With a hidden agent
          </h3>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 52, borderBottom: "1.5px dashed #a9b4c6", fontSize: 19 }}>
            <span>
              Shipper paid
            </span>
            <span style={{ position: "relative", fontWeight: 700 }}>
              €{paid}
              <span aria-hidden="true" style={{ position: "absolute", inset: "4px -4px", borderRadius: 3, background: "#0e1a30", transformOrigin: "right", transform: barScale, transition: "transform 700ms cubic-bezier(.6,0,.2,1) 0ms" }}>
              </span>
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 52, borderBottom: "1.5px dashed #a9b4c6", fontSize: 19 }}>
            <span>
              Agent kept
            </span>
            <span style={{ position: "relative", fontWeight: 700 }}>
              €{agentCut}
              <span aria-hidden="true" style={{ position: "absolute", inset: "4px -4px", borderRadius: 3, background: "#0e1a30", transformOrigin: "right", transform: barScale, transition: "transform 700ms cubic-bezier(.6,0,.2,1) 250ms" }}>
              </span>
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, paddingTop: 12 }}>
            <span style={{ fontSize: 20, fontWeight: 700 }}>
              You get
            </span>
            <span style={{ fontSize: 46, lineHeight: 1, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
              €{agentPay}
            </span>
          </div>
          <button type="button" onClick={toggleBars} style={{ alignSelf: "flex-start", marginTop: 16, minHeight: 46, padding: "0 18px", border: "2px solid #0e1a30", borderRadius: 6, background: "transparent", color: "#0e1a30", fontSize: 16, fontWeight: 700 }}>
            {barsLabel}
          </button>
        </div>
        <div style={{ flex: "1 1 360px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: "26px 28px", background: "#ff7a1a", display: "flex", flexDirection: "column", gap: 6 }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>
            With FTLCargo
          </h3>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 52, borderBottom: "1.5px dashed #0e1a30", fontSize: 19 }}>
            <span>
              Shipper paid
            </span>
            <span style={{ fontWeight: 700 }}>
              €{paid}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 52, borderBottom: "1.5px dashed #0e1a30", fontSize: 19 }}>
            <span>
              Both our fees
            </span>
            <span style={{ fontWeight: 700 }}>
              €{ourFee}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, paddingTop: 12 }}>
            <span style={{ fontSize: 20, fontWeight: 700 }}>
              You get
            </span>
            <span style={{ fontSize: 46, lineHeight: 1, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
              €{ourPay}
            </span>
          </div>
          <p style={{ margin: "16px 0 0", minHeight: 46, display: "flex", alignItems: "center", fontSize: 18, fontWeight: 700 }}>
            You see this before you say yes.
          </p>
        </div>
      </div>
      <div style={{ borderRadius: 10, background: "#0e1a30", color: "#ffffff", padding: "30px 28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px 56px" }}>
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <p aria-live="polite" style={{ margin: 0, fontSize: "clamp(34px, 4vw, 50px)", lineHeight: 1.05, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
            <span style={{ color: "#ff7a1a" }}>
              €{gain} more
            </span>
            {" "}for you. Same drive.
          </p>
          <p style={{ margin: "10px 0 0", fontSize: 16, color: "#d3dae7" }}>
            Example numbers. Move the sliders to match your jobs.
          </p>
        </div>
        <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18, fontSize: 17, fontWeight: 600 }}>
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <span>
                Price of the job
              </span>
              <span>
                €{jobText}
              </span>
            </span>
            <input type="range" min="200" max="1500" step="50" value={job} onChange={setJob} style={{ width: "100%", height: 32, margin: 0, accentColor: "#ff7a1a" }} />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <span>
                Agent&apos;s hidden cut
              </span>
              <span>
                {cut}%
              </span>
            </span>
            <input type="range" min="10" max="30" step="1" value={cut} onChange={setCut} style={{ width: "100%", height: 32, margin: 0, accentColor: "#ff7a1a" }} />
          </label>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 56px" }}>
        <p style={{ margin: 0, flex: "1 1 280px", fontSize: 25, lineHeight: 1.25, fontWeight: 800 }}>
          5% from each side. Never more than €75 a job in total.
        </p>
        <p style={{ margin: 0, flex: "1 1 280px", fontSize: 19, color: "#36435b" }}>
          There&apos;s a €20 minimum per job. Both sides always see both fees.
        </p>
        <p style={{ margin: 0, flex: "1 1 280px", fontSize: 19, color: "#36435b" }}>
          No job, no fee. If a carrier cancels, the shipper gets our fee back.
        </p>
      </div>
    </section>
  );
}
