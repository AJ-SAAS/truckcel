"use client";

import { useState } from "react";
import PriceCompare from "./PriceCompare";
import { palletSlots, useReveal } from "./motion";

export default function CarrierSections({ pickShipper }: { pickShipper: () => void }) {
  const [offer, setOffer] = useState<"open" | "yes" | "no">("open");
  const { ref: kindsRef, shown: kindsShown } = useReveal<HTMLDivElement>();
  const { ref: howRef, shown: howShown } = useReveal<HTMLDivElement>();

  const partFull = palletSlots(12, 6, kindsShown, 300);
  const emptyLeg = palletSlots(33, 6, kindsShown, 900);
  const checked = howShown ? 1 : 0;

  const offerOpen = offer === "open";
  const offerDone = !offerOpen;
  const offerTitle = offer === "yes" ? "It's yours. €285." : "No problem.";
  const offerText =
    offer === "yes"
      ? "We send you the address and the phone number. The shipper gets yours."
      : "You pay nothing. We'll keep looking for a better one.";
  const offerYes = () => setOffer("yes");
  const offerNo = () => setOffer("no");
  const offerBack = () => setOffer("open");

  return (
    <>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 24px 80px", display: "flex", flexDirection: "column", gap: 40 }}>
        <h2 style={{ margin: 0, maxWidth: "17em", fontSize: "clamp(32px, 3.6vw, 48px)", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.015em" }}>
          Two kinds of empty space. Both can earn.
        </h2>
        <div ref={kindsRef} style={{ display: "flex", flexWrap: "wrap", gap: "48px 56px" }}>
          <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <div aria-hidden="true" style={{ boxSizing: "border-box", background: "#eef1f6", borderRadius: 6, padding: 12, display: "grid", gridAutoFlow: "column", gridTemplateColumns: "repeat(11, minmax(0, 1fr))", gridTemplateRows: "repeat(3, minmax(0, 1fr))", gap: 5, aspectRatio: "11 / 2.9", overflow: "hidden" }}>
              {partFull.map((s, i) => (
                <div key={i} style={{ borderRadius: 3, background: s.base, boxShadow: `inset 0 0 0 1.5px ${s.edge}` }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: 3, background: "#ff7a1a", opacity: s.show, transform: s.pos, transition: s.move }}>
                  </div>
                </div>
              ))}
            </div>
            <h3 style={{ margin: 0, fontSize: 27, lineHeight: 1.15, fontWeight: 800 }}>
              Your truck is part full
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", color: "#36435b" }}>
              The trip is already paid for. Add one load close to your route, and what it pays goes on top.
            </p>
          </div>
          <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <div aria-hidden="true" style={{ boxSizing: "border-box", background: "#eef1f6", borderRadius: 6, padding: 12, display: "grid", gridAutoFlow: "column", gridTemplateColumns: "repeat(11, minmax(0, 1fr))", gridTemplateRows: "repeat(3, minmax(0, 1fr))", gap: 5, aspectRatio: "11 / 2.9", overflow: "hidden" }}>
              {emptyLeg.map((s, i) => (
                <div key={i} style={{ borderRadius: 3, background: s.base, boxShadow: `inset 0 0 0 1.5px ${s.edge}` }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: 3, background: "#ff7a1a", opacity: s.show, transform: s.pos, transition: s.move }}>
                  </div>
                </div>
              ))}
            </div>
            <h3 style={{ margin: 0, fontSize: 27, lineHeight: 1.15, fontWeight: 800 }}>
              Your truck is coming home empty
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", color: "#36435b" }}>
              You pay for fuel, tolls and the driver either way. One load helps you win some of that money back.
            </p>
          </div>
        </div>
      </section>
      <section id="how" style={{ background: "#eef1f6" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 style={{ margin: 0, maxWidth: "15em", fontSize: "clamp(34px, 4.2vw, 56px)", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.02em" }}>
              Send one message. We do the looking.
            </h2>
            <p style={{ margin: 0, maxWidth: "34em", fontSize: 20, color: "#36435b" }}>
              No load board. No calls to ten agents. You keep driving.
            </p>
          </div>
          <div ref={howRef} style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            <div style={{ flex: "5 1 340px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: 30, background: "#0e1a30", color: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 36 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 28, lineHeight: 1.12, fontWeight: 800 }}>
                  Tell us like you&apos;d tell a mate
                </h3>
                <p style={{ margin: "8px 0 0", fontSize: 18, color: "#d3dae7" }}>
                  That&apos;s the whole form.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 19, lineHeight: 1.4 }}>
                <p style={{ margin: "0 0 0 10%", padding: "14px 18px", borderRadius: "16px 16px 4px 16px", background: "#ff7a1a", color: "#0e1a30", fontWeight: 600 }}>
                  Leaving Hamburg Thursday, going to Riga. 9 pallets free, about 6 tons.
                </p>
                <p style={{ margin: "0 22% 0 0", padding: "14px 18px", borderRadius: "16px 16px 16px 4px", background: "#22304c", opacity: checked, transition: "opacity 400ms ease 300ms" }}>
                  Got it. Looking now.
                </p>
              </div>
            </div>
            <div style={{ flex: "7 1 440px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: 30, background: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 30 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 28, lineHeight: 1.12, fontWeight: 800 }}>
                  We throw out the bad ones
                </h3>
                <p style={{ margin: "8px 0 0", fontSize: 18, color: "#36435b" }}>
                  Too big, too heavy, wrong day, too far. You only hear about a load that works.
                </p>
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 16px", borderRadius: 6, background: "#eef1f6" }}>
                  <span style={{ minWidth: 0 }}>
                    <strong style={{ display: "block", fontSize: 18, lineHeight: 1.3, fontWeight: 800 }}>
                      12 pallets, Bremen
                    </strong>
                    <span style={{ fontSize: 16, color: "#47536a" }}>
                      To Riga, Thursday
                    </span>
                  </span>
                  <span style={{ flex: "none", padding: "5px 12px", borderRadius: 5, background: "#d5dbe6", color: "#0e1a30", fontSize: 16, fontWeight: 700, opacity: checked, transition: "opacity 300ms ease 500ms" }}>
                    Too big
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 16px", borderRadius: 6, background: "#eef1f6" }}>
                  <span style={{ minWidth: 0 }}>
                    <strong style={{ display: "block", fontSize: 18, lineHeight: 1.3, fontWeight: 800 }}>
                      4 pallets, Munich
                    </strong>
                    <span style={{ fontSize: 16, color: "#47536a" }}>
                      To Riga, Friday
                    </span>
                  </span>
                  <span style={{ flex: "none", padding: "5px 12px", borderRadius: 5, background: "#d5dbe6", color: "#0e1a30", fontSize: 16, fontWeight: 700, opacity: checked, transition: "opacity 300ms ease 1000ms" }}>
                    Too far away
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 16px", borderRadius: 6, background: "#ff7a1a" }}>
                  <span style={{ minWidth: 0 }}>
                    <strong style={{ display: "block", fontSize: 18, lineHeight: 1.3, fontWeight: 800 }}>
                      6 pallets, Szczecin
                    </strong>
                    <span style={{ fontSize: 16, color: "#0e1a30" }}>
                      To Riga, Friday
                    </span>
                  </span>
                  <span style={{ flex: "none", padding: "5px 12px", borderRadius: 5, background: "#0e1a30", color: "#ffffff", fontSize: 16, fontWeight: 700, opacity: checked, transition: "opacity 300ms ease 1500ms" }}>
                    Fits
                  </span>
                </li>
              </ul>
            </div>
            <div style={{ flex: "7 1 440px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: 30, background: "#ffffff", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px 36px" }}>
              <div style={{ flex: "1 1 200px", minWidth: 0 }}>
                <h3 style={{ margin: 0, fontSize: 28, lineHeight: 1.12, fontWeight: 800 }}>
                  You see it all. Then you choose.
                </h3>
                <p style={{ margin: "8px 0 0", fontSize: 18, color: "#36435b" }}>
                  Who&apos;s sending it, what they pay, and what lands in your pocket. Go on, try it.
                </p>
              </div>
              <div style={{ flex: "1 1 260px", minWidth: 0, boxSizing: "border-box", border: "2px solid #0e1a30", borderRadius: 10, padding: 20, display: "flex", flexDirection: "column", gap: 14, minHeight: 268 }}>
                {offerOpen && (
                  <>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.35 }}>
                      <strong style={{ fontWeight: 800 }}>
                        6 pallets, 1,500 kg
                      </strong>
                      <br />
                      Szczecin to Riga, 8 km off your route
                    </p>
                    <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr auto", gap: "4px 16px", fontSize: 17 }}>
                      <dt>
                        Shipper pays
                      </dt>
                      <dd style={{ margin: 0, textAlign: "right" }}>
                        €315
                      </dd>
                      <dt>
                        Both our fees
                      </dt>
                      <dd style={{ margin: 0, textAlign: "right" }}>
                        €30
                      </dd>
                      <dt style={{ fontWeight: 800, fontSize: 24 }}>
                        You get
                      </dt>
                      <dd style={{ margin: 0, textAlign: "right", fontWeight: 800, fontSize: 24 }}>
                        €285
                      </dd>
                    </dl>
                    <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
                      <button type="button" onClick={offerNo} style={{ flex: 1, minHeight: 48, border: "2px solid #0e1a30", borderRadius: 6, background: "#ffffff", color: "#0e1a30", fontSize: 17, fontWeight: 700 }}>
                        No thanks
                      </button>
                      <button type="button" onClick={offerYes} style={{ flex: 1, minHeight: 48, border: 0, borderRadius: 6, background: "#ff7a1a", color: "#0e1a30", fontSize: 17, fontWeight: 800 }}>
                        Take it
                      </button>
                    </div>
                  </>
                )}
                {offerDone && (
                  <>
                    <p role="status" style={{ margin: 0, fontSize: 26, lineHeight: 1.15, fontWeight: 800 }}>
                      {offerTitle}
                    </p>
                    <p style={{ margin: 0, fontSize: 18, color: "#36435b" }}>
                      {offerText}
                    </p>
                    <button type="button" onClick={offerBack} style={{ marginTop: "auto", minHeight: 48, border: "2px solid #0e1a30", borderRadius: 6, background: "#ffffff", color: "#0e1a30", fontSize: 17, fontWeight: 700 }}>
                      Go back
                    </button>
                  </>
                )}
              </div>
            </div>
            <div style={{ flex: "5 1 340px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: 30, background: "#dbe2ee", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 28 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 28, lineHeight: 1.12, fontWeight: 800 }}>
                  Two photos and you&apos;re done
                </h3>
                <p style={{ margin: "8px 0 0", fontSize: 18 }}>
                  One when it goes on. One when it comes off. If anyone asks, you&apos;ve got proof.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12, fontSize: 16, fontWeight: 700 }}>
                <div style={{ opacity: checked, transition: "opacity 400ms ease 700ms" }}>
                  <svg viewBox="0 0 120 84" aria-hidden="true" style={{ display: "block", width: "100%", borderRadius: 6, background: "#dfe6f1" }}>
                    <rect x="0" y="66" width="120" height="18" fill="#aab6ca" />
                    <rect x="30" y="18" width="29" height="22" fill="#c98a4b" />
                    <rect x="61" y="18" width="29" height="22" fill="#b97a3c" />
                    <rect x="30" y="42" width="29" height="22" fill="#b97a3c" />
                    <rect x="61" y="42" width="29" height="22" fill="#c98a4b" />
                    <path d="M27 65h66v4H27zM30 69h8v5h-8zM56 69h8v5h-8zM82 69h8v5h-8z" fill="#6b4a26" />
                  </svg>
                  <span style={{ display: "block", marginTop: 8 }}>
                    Picked up, Szczecin
                  </span>
                </div>
                <div style={{ opacity: checked, transition: "opacity 400ms ease 1500ms" }}>
                  <svg viewBox="0 0 120 84" aria-hidden="true" style={{ display: "block", width: "100%", borderRadius: 6, background: "#22304c" }}>
                    <rect x="0" y="66" width="120" height="18" fill="#0e1a30" />
                    <rect x="30" y="18" width="29" height="22" fill="#c98a4b" />
                    <rect x="61" y="18" width="29" height="22" fill="#b97a3c" />
                    <rect x="30" y="42" width="29" height="22" fill="#b97a3c" />
                    <rect x="61" y="42" width="29" height="22" fill="#c98a4b" />
                    <path d="M27 65h66v4H27zM30 69h8v5h-8zM56 69h8v5h-8zM82 69h8v5h-8z" fill="#6b4a26" />
                  </svg>
                  <span style={{ display: "block", marginTop: 8 }}>
                    Dropped off, Riga
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PriceCompare>
      </PriceCompare>
      <section style={{ background: "#eef1f6" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "44px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 48px" }}>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.25, fontWeight: 800 }}>
            Got goods to send instead? We do that too.
          </p>
          <a href="#top" onClick={pickShipper} style={{ display: "inline-flex", alignItems: "center", minHeight: 50, padding: "0 22px", border: "2px solid #0e1a30", borderRadius: 6, fontSize: 17, fontWeight: 700, textDecoration: "none" }}>
            Show me the shipper page
          </a>
        </div>
      </section>
    </>
  );
}
