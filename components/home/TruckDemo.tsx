"use client";

// The looping demo: a truck with empty spaces, one load, one stop.
import { useEffect, useRef, useState } from "react";
import { palletSlots, prefersCalm, type Who } from "./motion";

const LAST = 4;
const HOLD = [2600, 2800, 3600, 3400, 4600];

const STORY: Record<Who, { name: string; title: string; text: string }[]> = {
  carrier: [
    { name: "Driving", title: "9 spaces empty.", text: "The truck is driving to Riga anyway." },
    { name: "Load found", title: "A load shows up near the route.", text: "It fits the space, the weight and the day." },
    { name: "You decide", title: "You see the whole price.", text: "Shipper pays €315. We take €30. You get €285." },
    { name: "One stop", title: "One stop. 6 pallets on board.", text: "You said yes, so you pick it up on the way." },
    { name: "Dropped off", title: "Same trip. €285 more.", text: "Dropped off in Riga. Photo taken. Job done." },
  ],
  shipper: [
    { name: "Truck found", title: "A truck is going your way.", text: "It has 9 empty spaces on board." },
    { name: "It fits", title: "Your 6 pallets fit.", text: "Right route, right day, enough space." },
    { name: "You decide", title: "You see the whole price.", text: "€315, and our fee is already in it." },
    { name: "Picked up", title: "Picked up at your door.", text: "A photo is taken when the goods go on." },
    { name: "Dropped off", title: "Dropped off in Riga.", text: "Same truck the whole way. No warehouse." },
  ],
};

function amount(who: Who, step: number) {
  if (who === "carrier") return step >= LAST ? 285 : 0;
  return step >= 2 ? 315 : 0;
}

// Render with key={who}, so the story restarts when the visitor switches side.
export default function TruckDemo({ who }: { who: Who }) {
  const [step, setStep] = useState(LAST);
  const [playing, setPlaying] = useState(false);
  const [money, setMoney] = useState(amount(who, LAST));
  const moneyNow = useRef(money);

  // Start the loop, unless the visitor asked for less motion
  useEffect(() => {
    if (prefersCalm()) return;
    const timer = setTimeout(() => {
      setStep(0);
      setPlaying(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((step + 1) % STORY[who].length), HOLD[step]);
    return () => clearTimeout(timer);
  }, [playing, step, who]);

  // Count the money up, or snap it back down
  useEffect(() => {
    const to = amount(who, step);
    const from = moneyNow.current;
    const jump = to <= from || prefersCalm();
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const k = jump ? 1 : Math.min(1, Math.max(0, (now - start) / 900));
      moneyNow.current = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      setMoney(moneyNow.current);
      if (k < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [step, who]);

  const carrier = who === "carrier";
  const driving = step < 2 || step === LAST;
  const capTitle = STORY[who][step].title;
  const capText = STORY[who][step].text;
  const moneyText = !carrier && step < 2 ? "€ ?" : `€${money}`;
  const moneyLabel = carrier ? "extra for the trip (example)" : "door to door (example)";
  const truckLeft = ["22%", "34%", "40%", "52%", "100%"][step];
  const truckMove = step === 0 ? "none" : `${step === LAST ? 2600 : 1300}ms cubic-bezier(.45,.05,.35,1)`;
  const pinShow = step === 0 || step === LAST ? 0 : 1;
  const pinPing = step === 1 ? "home-ping 1200ms ease-out infinite" : "none";
  const roadState = driving && playing ? "running" : "paused";
  const slots = palletSlots(9, 6, step >= 3, step === 3 ? 1000 : 0);
  const sceneLabel =
    "A truck driving from Hamburg to Riga with 9 empty pallet spaces. It makes one stop, picks up 6 pallets, and drops them off in Riga.";
  const playLabel = playing ? "Pause" : "Play";
  const steps = STORY[who].map(({ name }, i) => ({
    name,
    on: i === step,
    bar: i <= step ? "#ff7a1a" : "#3c4d70",
    go: () => {
      setPlaying(false);
      setStep(i);
    },
  }));

  const togglePlay = () => {
    if (!playing && step === LAST) setStep(0);
    setPlaying(!playing);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div role="img" aria-label={sceneLabel} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ position: "relative", height: 96, fontSize: 16, fontWeight: 700 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 62, height: 4, borderRadius: 2, background: "#3c4d70" }}>
          </div>
          <div style={{ position: "absolute", left: 0, top: 62, width: truckLeft, height: 4, borderRadius: 2, background: "#ff7a1a", transition: truckMove }}>
          </div>
          <span style={{ position: "absolute", left: 0, top: 74, lineHeight: 1.3 }}>
            Hamburg
          </span>
          <span style={{ position: "absolute", right: 0, top: 74, lineHeight: 1.3 }}>
            Riga
          </span>
          <div style={{ position: "absolute", left: "50%", top: 0, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: pinShow, transition: "opacity 400ms ease" }}>
            <span style={{ whiteSpace: "nowrap", padding: "4px 12px", borderRadius: 5, background: "#ff7a1a", color: "#0e1a30", lineHeight: 1.4 }}>
              6 pallets to Riga
            </span>
            <span style={{ width: 3, height: 21, background: "#ff7a1a" }}>
            </span>
            <span style={{ position: "relative", width: 16, height: 16, marginTop: 3, borderRadius: "50%", background: "#ff7a1a" }}>
              <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#ff7a1a", animation: pinPing }}>
              </span>
            </span>
          </div>
          <div style={{ position: "absolute", left: truckLeft, top: 53, width: 56, height: 22, marginLeft: -56, display: "flex", gap: 2, transition: truckMove }}>
            <span style={{ flex: 1, borderRadius: 3, background: "#ffffff" }}>
            </span>
            <span style={{ width: 13, borderRadius: "2px 6px 6px 2px", background: "#ffffff" }}>
            </span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ flex: "1 1 0", minWidth: 0, boxSizing: "border-box", background: "#ffffff", borderRadius: 6, padding: "clamp(5px, 0.9vw, 12px)", display: "grid", gridAutoFlow: "column", gridTemplateColumns: "repeat(11, minmax(0, 1fr))", gridTemplateRows: "repeat(3, minmax(0, 1fr))", gap: "clamp(3px, 0.5vw, 7px)", aspectRatio: "11 / 2.1", overflow: "hidden" }}>
            {slots.map((s, i) => (
              <div key={i} style={{ borderRadius: 3, background: s.base, boxShadow: `inset 0 0 0 1.5px ${s.edge}` }}>
                <div style={{ width: "100%", height: "100%", borderRadius: 3, background: "#ff7a1a", opacity: s.show, transform: s.pos, transition: s.move }}>
                </div>
              </div>
            ))}
          </div>
          <div style={{ flex: "0 0 9%", alignSelf: "stretch", display: "flex", alignItems: "center" }}>
            <div style={{ boxSizing: "border-box", width: "100%", height: "88%", borderRadius: "5px 16px 16px 5px", background: "#ffffff", display: "flex", justifyContent: "flex-end", padding: "10% 12%" }}>
              <div style={{ width: "26%", borderRadius: "2px 8px 8px 2px", background: "#0e1a30" }}>
              </div>
            </div>
          </div>
        </div>
        <div style={{ height: 4, background: "repeating-linear-gradient(90deg, #6e7f9f 0 36px, transparent 36px 64px)", animation: "home-road 700ms linear infinite", animationPlayState: roadState }}>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "18px 48px" }}>
        <div style={{ flex: "999 1 420px", minWidth: 0, minHeight: 92 }}>
          <p style={{ margin: 0, fontSize: 27, lineHeight: 1.2, fontWeight: 800 }}>
            {capTitle}
          </p>
          <p style={{ margin: "6px 0 0", fontSize: 18, color: "#d3dae7" }}>
            {capText}
          </p>
        </div>
        <div style={{ flex: "0 0 auto", minWidth: 210 }}>
          <p style={{ margin: 0, fontSize: 54, lineHeight: 1, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: "#ff7a1a" }}>
            {moneyText}
          </p>
          <p style={{ margin: "6px 0 0", fontSize: 16, color: "#d3dae7" }}>
            {moneyLabel}
          </p>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        {steps.map((st, i) => (
          <button key={i} type="button" aria-pressed={st.on} onClick={st.go} style={{ flex: "1 1 130px", minHeight: 46, padding: "0 12px", textAlign: "left", borderStyle: "solid", borderWidth: "4px 0 0", borderColor: st.bar, background: "transparent", color: "#ffffff", fontSize: 16, fontWeight: 700 }}>
            {st.name}
          </button>
        ))}
        <button type="button" onClick={togglePlay} style={{ flex: "0 0 auto", minWidth: 92, minHeight: 46, border: "2px solid #ffffff", borderRadius: 6, background: "transparent", color: "#ffffff", fontSize: 16, fontWeight: 700 }}>
          {playLabel}
        </button>
      </div>
    </div>
  );
}
