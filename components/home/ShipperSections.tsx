export default function ShipperSections() {
  return (
    <>
      <section id="how" style={{ background: "#eef1f6" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: "clamp(38px, 5vw, 66px)", lineHeight: 1.03, fontWeight: 800, letterSpacing: "-0.02em" }}>
              One truck. Not three.
            </h2>
            <p style={{ margin: 0, maxWidth: "34em", fontSize: 20, color: "#36435b" }}>
              Small loads often get passed from truck to truck. Yours goes on once and comes off once.
            </p>
          </div>
          <div style={{ borderRadius: 10, background: "#ffffff", padding: "30px 28px", display: "flex", flexDirection: "column", gap: 34 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 24px" }}>
                <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>
                  Through depots
                </h3>
                <p style={{ margin: 0, fontSize: 18, color: "#36435b" }}>
                  3 trucks. On and off 3 times.
                </p>
              </div>
              <div style={{ position: "relative", height: 112 }}>
                <div style={{ position: "absolute", left: 23, right: 23, top: 55, height: 4, background: "#a9b4c6" }}>
                </div>
                <div style={{ position: "absolute", left: 0, top: 34, transform: "translateX(0)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 8, background: "#0e1a30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="#ffffff" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap" }}>
                    Pickup
                  </span>
                </div>
                <div style={{ position: "absolute", left: "33.33%", top: 34, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 8, background: "#c3cbd9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M2 9l10-5 10 5v11h-3v-8H5v8H2zM7 14h10v2H7zM7 18h10v2H7z" fill="#0e1a30" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap" }}>
                    Depot
                  </span>
                </div>
                <div style={{ position: "absolute", left: "66.66%", top: 34, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 8, background: "#c3cbd9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M2 9l10-5 10 5v11h-3v-8H5v8H2zM7 14h10v2H7zM7 18h10v2H7z" fill="#0e1a30" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap" }}>
                    Depot
                  </span>
                </div>
                <div style={{ position: "absolute", left: "100%", top: 34, transform: "translateX(-100%)", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 8, background: "#0e1a30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="#ffffff" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap" }}>
                    Drop-off
                  </span>
                </div>
                <div style={{ position: "absolute", left: 23, right: 23, top: 4, height: 24 }}>
                  <span style={{ position: "absolute", left: "100%", top: 0, width: 30, height: 24, marginLeft: -15, borderRadius: 4, background: "#ff7a1a", animation: "home-relay 8s linear infinite" }}>
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 30, borderTop: "1px solid #c3cbd9" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 24px" }}>
                <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>
                  With FTLCargo
                </h3>
                <p style={{ margin: 0, fontSize: 18, color: "#36435b" }}>
                  1 truck. On and off once.
                </p>
              </div>
              <div style={{ position: "relative", height: 112 }}>
                <div style={{ position: "absolute", left: 23, right: 23, top: 55, height: 4, background: "#ff7a1a" }}>
                </div>
                <div style={{ position: "absolute", left: 0, top: 34, transform: "translateX(0)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 8, background: "#0e1a30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="#ffffff" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap" }}>
                    Pickup
                  </span>
                </div>
                <div style={{ position: "absolute", left: "100%", top: 34, transform: "translateX(-100%)", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 8, background: "#0e1a30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="#ffffff" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap" }}>
                    Drop-off
                  </span>
                </div>
                <div style={{ position: "absolute", left: 23, right: 23, top: 4, height: 24 }}>
                  <span style={{ position: "absolute", left: "100%", top: 0, width: 30, height: 24, marginLeft: -15, borderRadius: 4, background: "#ff7a1a", animation: "home-direct 8s linear infinite" }}>
                  </span>
                </div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 15, color: "#47536a" }}>
              Example route. The truck may stop for its other goods, but yours stay on board.
            </p>
          </div>
        </div>
      </section>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "44px 72px" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 26 }}>
          <h2 style={{ margin: 0, fontSize: "clamp(34px, 4.2vw, 56px)", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.02em" }}>
            Know who has your goods.
          </h2>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", fontSize: 19, color: "#36435b" }}>
            <li style={{ padding: "0 0 18px", borderBottom: "1px solid #c3cbd9" }}>
              <strong style={{ display: "block", color: "#0e1a30", fontWeight: 800 }}>
                We check every carrier first
              </strong>
              Licence and insurance papers, before they can take a load.
            </li>
            <li style={{ padding: "18px 0", borderBottom: "1px solid #c3cbd9" }}>
              <strong style={{ display: "block", color: "#0e1a30", fontWeight: 800 }}>
                You get their name and number
              </strong>
              As soon as you book. Call them, not a call centre.
            </li>
            <li style={{ padding: "18px 0 0" }}>
              <strong style={{ display: "block", color: "#0e1a30", fontWeight: 800 }}>
                You get two photos
              </strong>
              One when your goods go on. One when they come off.
            </li>
          </ul>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, fontSize: 17, fontWeight: 700 }}>
          <div>
            <svg viewBox="0 0 120 84" aria-hidden="true" style={{ display: "block", width: "100%", borderRadius: 6, background: "#dfe6f1" }}>
              <rect x="0" y="66" width="120" height="18" fill="#aab6ca" />
              <rect x="30" y="18" width="29" height="22" fill="#c98a4b" />
              <rect x="61" y="18" width="29" height="22" fill="#b97a3c" />
              <rect x="30" y="42" width="29" height="22" fill="#b97a3c" />
              <rect x="61" y="42" width="29" height="22" fill="#c98a4b" />
              <path d="M27 65h66v4H27zM30 69h8v5h-8zM56 69h8v5h-8zM82 69h8v5h-8z" fill="#6b4a26" />
            </svg>
            <span style={{ display: "block", marginTop: 10 }}>
              Picked up, Hamburg
            </span>
          </div>
          <div style={{ paddingTop: 56 }}>
            <svg viewBox="0 0 120 84" aria-hidden="true" style={{ display: "block", width: "100%", borderRadius: 6, background: "#22304c" }}>
              <rect x="0" y="66" width="120" height="18" fill="#0e1a30" />
              <rect x="30" y="18" width="29" height="22" fill="#c98a4b" />
              <rect x="61" y="18" width="29" height="22" fill="#b97a3c" />
              <rect x="30" y="42" width="29" height="22" fill="#b97a3c" />
              <rect x="61" y="42" width="29" height="22" fill="#c98a4b" />
              <path d="M27 65h66v4H27zM30 69h8v5h-8zM56 69h8v5h-8zM82 69h8v5h-8z" fill="#6b4a26" />
            </svg>
            <span style={{ display: "block", marginTop: 10 }}>
              Dropped off, Riga
            </span>
          </div>
        </div>
      </section>
      <section id="price" style={{ background: "#eef1f6" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "84px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 72px" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            <h2 style={{ margin: 0, fontSize: "clamp(34px, 4.2vw, 56px)", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.02em" }}>
              See where every euro goes.
            </h2>
            <p style={{ margin: 0, maxWidth: "30em", fontSize: 20, color: "#36435b" }}>
              The truck is going there anyway, so the carrier can charge less for the space. We add 5%, and we show it.
            </p>
            <p style={{ margin: 0, maxWidth: "30em", fontSize: 20, color: "#36435b" }}>
              <strong style={{ color: "#0e1a30", fontWeight: 800 }}>
                Can your goods wait a few days?
              </strong>
              {" "}Tell us. More trucks to pick from can mean a better price.
            </p>
          </div>
          <div style={{ flex: "1 1 380px", minWidth: 0, boxSizing: "border-box", borderRadius: 10, padding: "26px 28px", background: "#ff7a1a", display: "flex", flexDirection: "column", gap: 6 }}>
            <h3 style={{ margin: "0 0 8px", fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>
              6 pallets, Hamburg to Riga
            </h3>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 52, borderBottom: "1.5px dashed #0e1a30", fontSize: 19 }}>
              <span>
                Carrier&apos;s price
              </span>
              <span style={{ fontWeight: 700 }}>
                €300
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 52, borderBottom: "1.5px dashed #0e1a30", fontSize: 19 }}>
              <span>
                Our 5%
              </span>
              <span style={{ fontWeight: 700 }}>
                €15
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, paddingTop: 12 }}>
              <span style={{ fontSize: 20, fontWeight: 700 }}>
                You pay
              </span>
              <span style={{ fontSize: 46, lineHeight: 1, fontWeight: 800 }}>
                €315
              </span>
            </div>
            <p style={{ margin: "14px 0 0", fontSize: 16 }}>
              Example numbers, before VAT. The carrier pays us 5% too. Together that&apos;s never under €20 or over €75 a job.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
