"use client";

// The homepage is two pages in one. Carriers and shippers each get their own
// story, form and questions. "/" opens on carriers, "/shippers" on shippers.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CarrierSections from "./CarrierSections";
import LeadForm from "./LeadForm";
import ShipperSections from "./ShipperSections";
import TruckDemo from "./TruckDemo";
import type { Who } from "./motion";

export default function HomePage({ start = "carrier" }: { start?: Who }) {
  const [who, setWho] = useState<Who>(start);
  const isCarrier = who === "carrier";
  const isShipper = !isCarrier;

  const pickCarrier = () => setWho("carrier");
  const pickShipper = () => setWho("shipper");
  const switchWho = () => setWho(isCarrier ? "shipper" : "carrier");

  const carrierBg = isCarrier ? "#ffffff" : "transparent";
  const carrierInk = isCarrier ? "#0e1a30" : "#ffffff";
  const shipperBg = isShipper ? "#ffffff" : "transparent";
  const shipperInk = isShipper ? "#0e1a30" : "#ffffff";
  const otherLabel = isCarrier ? "For shippers" : "For carriers";
  const navCta = isCarrier ? "List your truck" : "Get a price";
  const endTitle = isCarrier ? "Where's your next truck going?" : "What do you need moved?";
  const endText = isCarrier
    ? "Tell us your next trip and we'll start looking."
    : "Tell us what you're sending and we'll look for a truck.";

  return (
    <div className="home">
      <header style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 28px" }}>
        <a href="#top" style={{ display: "block" }}>
          <Image src="/ftl-cargo-logo.jpg" alt="FTL Cargo" width={320} height={100} priority style={{ height: 52, width: "auto", display: "block" }} />
        </a>
        <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 26px", fontSize: 16, fontWeight: 600 }}>
          <a href="#how" style={{ textDecoration: "none", padding: "11px 0" }}>
            How it works
          </a>
          <a href="#price" style={{ textDecoration: "none", padding: "11px 0" }}>
            Our fee
          </a>
          <a href="#top" onClick={switchWho} style={{ textDecoration: "none", padding: "11px 0" }}>
            {otherLabel}
          </a>
          <a href="#questions" style={{ textDecoration: "none", padding: "11px 0" }}>
            Questions
          </a>
          <Link href="/login" style={{ textDecoration: "none", padding: "11px 0" }}>
            Sign in
          </Link>
          <a href="#top" style={{ textDecoration: "none", padding: "12px 20px", borderRadius: 6, background: "#0e1a30", color: "#ffffff" }}>
            {navCta}
          </a>
        </nav>
      </header>

      <section id="top" style={{ background: "#0e1a30", color: "#ffffff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 24px 64px", display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-end" }}>
            <div style={{ flex: "999 1 540px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22 }}>
              <div role="group" aria-label="Choose what you need" style={{ display: "flex", alignSelf: "flex-start", padding: 4, borderRadius: 8, background: "#22304c" }}>
                <button type="button" aria-pressed={isCarrier} onClick={pickCarrier} style={{ minHeight: 44, border: 0, borderRadius: 6, padding: "0 18px", fontSize: 16, fontWeight: 700, background: carrierBg, color: carrierInk }}>
                  I have a truck
                </button>
                <button type="button" aria-pressed={isShipper} onClick={pickShipper} style={{ minHeight: 44, border: 0, borderRadius: 6, padding: "0 18px", fontSize: 16, fontWeight: 700, background: shipperBg, color: shipperInk }}>
                  I have goods
                </button>
              </div>
              {isCarrier && (
                <>
                  <h1 style={{ margin: 0, fontSize: "clamp(40px, 5.4vw, 70px)", lineHeight: 1.02, fontWeight: 800, letterSpacing: "-0.02em" }}>
                    Got space on your truck? Get paid for it.
                  </h1>
                  <p style={{ margin: 0, maxWidth: "34em", fontSize: 20, color: "#d3dae7" }}>
                    Half full, or coming home empty? We look for a load on your route. You make one stop and earn more from a trip you&apos;re already driving.
                  </p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px 26px", fontSize: 17, fontWeight: 600 }}>
                    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Every shipper checked
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Every fee shown
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      No job, no fee
                    </li>
                  </ul>
                </>
              )}
              {isShipper && (
                <>
                  <h1 style={{ margin: 0, fontSize: "clamp(40px, 5.4vw, 70px)", lineHeight: 1.02, fontWeight: 800, letterSpacing: "-0.02em" }}>
                    Put your pallets on a truck already going there.
                  </h1>
                  <p style={{ margin: 0, maxWidth: "34em", fontSize: 20, color: "#d3dae7" }}>
                    Send 100 kg to 5 tons, door to door, on one truck. No warehouse in the middle. You see the full price before you book.
                  </p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px 26px", fontSize: 17, fontWeight: 600 }}>
                    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Every carrier checked
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Every fee shown
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Same truck all the way
                    </li>
                  </ul>
                </>
              )}
            </div>
            <div style={{ flex: "1 1 340px", minWidth: 0, boxSizing: "border-box", background: "#ffffff", color: "#0e1a30", borderRadius: 10, padding: 24 }}>
              <LeadForm key={who} who={who} />
            </div>
          </div>
          <TruckDemo key={who} who={who} />
        </div>
      </section>

      {isCarrier ? <CarrierSections pickShipper={pickShipper} /> : <ShipperSections />}

      <section id="questions" style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "36px 72px" }}>
        <h2 style={{ margin: 0, flex: "1 1 300px", fontSize: "clamp(32px, 3.6vw, 48px)", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.015em" }}>
          Fair questions
        </h2>
        <div style={{ flex: "999 1 540px", minWidth: 0 }}>
          {isCarrier && (
            <>
              <details open style={{ borderBottom: "1px solid #c3cbd9", padding: "0 0 20px" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  What&apos;s the catch?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  We&apos;re new, and we&apos;re starting with one route. So we can&apos;t promise a load for every trip yet. If we don&apos;t find one, you pay nothing.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #c3cbd9", padding: "20px 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  How far off my route will I go?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  You tell us your limit. We only show you loads inside it.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #c3cbd9", padding: "20px 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  Can I add a load if a customer&apos;s goods are on board?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  Check with your customer first. Some pay for the whole truck and don&apos;t want extra stops.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #c3cbd9", padding: "20px 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  When do I get paid?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  You see the payment terms before you say yes to a job.
                </p>
              </details>
              <details style={{ padding: "20px 0 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  Can agents and forwarders use it?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  Yes, with a clear label. Nobody can take a load here and quietly list it again for more.
                </p>
              </details>
            </>
          )}
          {isShipper && (
            <>
              <details open style={{ borderBottom: "1px solid #c3cbd9", padding: "0 0 20px" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  What&apos;s the catch?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  We&apos;re new, and we&apos;re starting with one route. So we may not have a truck for you every time. If we can&apos;t find one, you pay nothing.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #c3cbd9", padding: "20px 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  What can I send?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  Goods on pallets, from 100 kg to 5 tons. Most loads are 1 to 6 pallets.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #c3cbd9", padding: "20px 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  Are my goods insured?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  We check that the carrier has CMR insurance. It has limits, often based on weight, so it may not cover the full value. If your goods are worth a lot, ask us before you book.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #c3cbd9", padding: "20px 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  How fast will it get there?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  You see the pickup and delivery days before you book. If you need it tomorrow, we may not be the right choice.
                </p>
              </details>
              <details style={{ padding: "20px 0 0" }}>
                <summary style={{ cursor: "pointer", minHeight: 32, fontSize: 20, fontWeight: 700 }}>
                  What if the carrier cancels?
                </summary>
                <p style={{ margin: "8px 0 0", maxWidth: "38em", color: "#36435b" }}>
                  You get our fee back, and we look for another truck.
                </p>
              </details>
            </>
          )}
        </div>
      </section>

      <section id="start" style={{ background: "#0e1a30", color: "#ffffff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "84px 24px", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "32px 64px" }}>
          <div style={{ flex: "999 1 540px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ margin: 0, fontSize: "clamp(38px, 5vw, 66px)", lineHeight: 1.03, fontWeight: 800, letterSpacing: "-0.02em" }}>
              {endTitle}
            </h2>
            <p style={{ margin: 0, maxWidth: "32em", fontSize: 20, color: "#d3dae7" }}>
              We&apos;re starting with one route. {endText}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {isCarrier && (
              <>
                <a href="#top" onClick={pickCarrier} style={{ display: "inline-flex", alignItems: "center", minHeight: 54, padding: "0 26px", borderRadius: 6, background: "#ff7a1a", color: "#0e1a30", fontSize: 18, fontWeight: 800, textDecoration: "none" }}>
                  List your truck
                </a>
                <a href="#top" onClick={pickShipper} style={{ display: "inline-flex", boxSizing: "border-box", alignItems: "center", minHeight: 54, padding: "0 24px", border: "2px solid #ffffff", borderRadius: 6, color: "#ffffff", fontSize: 18, fontWeight: 800, textDecoration: "none" }}>
                  Send goods
                </a>
              </>
            )}
            {isShipper && (
              <>
                <a href="#top" onClick={pickShipper} style={{ display: "inline-flex", alignItems: "center", minHeight: 54, padding: "0 26px", borderRadius: 6, background: "#ff7a1a", color: "#0e1a30", fontSize: 18, fontWeight: 800, textDecoration: "none" }}>
                  Get a price
                </a>
                <a href="#top" onClick={pickCarrier} style={{ display: "inline-flex", boxSizing: "border-box", alignItems: "center", minHeight: 54, padding: "0 24px", border: "2px solid #ffffff", borderRadius: 6, color: "#ffffff", fontSize: 18, fontWeight: 800, textDecoration: "none" }}>
                  I have a truck
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      <footer style={{ background: "transparent", borderRadius: 0, maxWidth: 1200, margin: "0 auto", padding: "32px 24px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 32px", fontSize: 15, color: "#47536a" }}>
        <span>© {new Date().getFullYear()} FTLCargo. Small loads for trucks already on the road.</span>
      </footer>
    </div>
  );
}
