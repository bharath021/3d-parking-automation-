/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Picture5_yellow_glow from "../assets/Picture5_yellow_glow.png";
import Picture4_transparent from "../assets/Picture4_transparent.png";

/* ---------- local CSS ---------- */
const Styles = () => (
  <style>{`
    :root { --bp-cyan: rgba(24,224,255,.25); --ink:#cfe2ff; --bg:#060a12; --panel:#0a1220; }
    .lot-bg {
      background: repeating-linear-gradient(90deg,#0a1220,#0a1220 40px,#0c1628 40px,#0c1628 80px);
    }
    .grid7 { display:grid; grid-template-columns:repeat(7, minmax(110px, 1fr)); gap:24px; }
    @media (max-width: 960px){ .grid7{ grid-template-columns:repeat(4,minmax(100px,1fr)); } }
    @media (max-width: 640px){ .grid7{ grid-template-columns:repeat(3,minmax(90px,1fr)); } }
    .slot {
      position:relative; width:100%; height:140px; border-radius:16px;
      background:linear-gradient(180deg,#0b1220,#0c1628);
      border:1px solid var(--bp-cyan);
      box-shadow: inset 0 0 0 2px rgba(8,12,20,.8);
      cursor:pointer; overflow:hidden;
    }
    .slot .lbl {
      position:absolute; top:8px; left:8px; font:11px/1.2 ui-sans-serif,system-ui,Arial;
      letter-spacing:.1em; color:#9edcff; padding:4px 6px; border-radius:6px;
      background:rgba(13,22,40,.7); border:1px solid var(--bp-cyan);
    }
    .slot.free     { outline:2px solid rgba(124,255,124,.85); box-shadow: inset 0 0 18px rgba(124,255,124,.7); }
    .slot.occupied { outline:2px solid rgba(255,61,113,.7); box-shadow: inset 0 0 18px rgba(255,77,109,.25); }
    .slot.reserved { outline:2px solid rgba(255,176,32,.6); }
    .slot.ev       { outline:2px solid rgba(0,191,255,.95); box-shadow: inset 0 0 28px rgba(30,144,255,.8); }
    .road {
      position:relative; height:92px; border-radius:16px; overflow:hidden;
      background:linear-gradient(180deg,#0b1324,#0e172b);
      border:1px solid var(--bp-cyan);
      box-shadow: inset 0 0 0 1px rgba(8,12,20,.7);
    }
    .road:before, .road:after {
      content:""; position:absolute; left:0; right:0; height:4px;
      background: repeating-linear-gradient(90deg, transparent 0 14px, rgba(255,219,77,.9) 14px 28px);
    }
    .road:before { top:10px; opacity:.9; }
    .road:after  { bottom:10px; opacity:.9; }
    @keyframes drift { to{ transform:translateX(-50%); } }
    .road .scan {
      content:""; position:absolute; inset:-200% 0 0; opacity:.6; mix-blend-mode:screen;
      background: repeating-linear-gradient(90deg, transparent 0 22px, rgba(124,255,124,.25) 22px 32px, transparent 32px 64px);
      animation: drift 10s linear infinite;
    }
    .carDot { position:absolute; top:50%; transform:translate(-50%, -50%);
      width:72px; pointer-events:none; filter:drop-shadow(0 6px 12px rgba(0,0,0,.45)); }
  `}</style>
);

/* ---------- slot component ---------- */
function Slot({ id, state, flags, showLabels, onToggle }) {
  const cls =
    "slot " +
    (state === "occupied"
      ? "occupied"
      : state === "reserved"
      ? "reserved"
      : state === "ev"
      ? "ev"
      : "free");

  return (
    <div className={cls} onClick={onToggle} data-id={id}>
      {showLabels && <div className="lbl">{id}</div>}
      {state === "occupied" && !flags.ev && (
        <img
          src={Picture4_transparent}
          alt="car"
          style={{
            position: "absolute", inset: "10% 16%", width: "70%", objectFit: "contain",
            opacity: 0.95, filter: "drop-shadow(0 8px 16px rgba(255,61,113,.7))", pointerEvents: "none",
          }}
        />
      )}
      {flags.ev && (
        <img
          src={Picture5_yellow_glow}
          alt="ev"
          style={{
            position: "absolute", inset: "10% 16%", width: "70%", objectFit: "contain",
            opacity: 0.95, filter: "drop-shadow(0 8px 16px rgba(0,0,0,.45))", pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}

/* ---------- main page ---------- */
export default function RoboticParkingDeck() {
  const [slots, setSlots] = useState([]);
  const [floor, setFloor] = useState("F1");
  const [layout, setLayout] = useState("Standard");
  const [showLabels, setShowLabels] = useState(true);
  const [mode, setMode] = useState("Manual");
  const [carProgress, setCarProgress] = useState(0);
  const navigate = useNavigate();

  const goTo3D = (slot = "F1-1-07", status = "A") => {
    navigate(`/3d?slot=${encodeURIComponent(slot)}&status=${encodeURIComponent(status)}`);
  };

  /* Build fake slots */
  useEffect(() => {
    const out = [];
    for (let i = 0; i < 14; i++) {
      const id = `${floor}-${Math.floor(i / 2) + 1}-${String((i % 7) + 1).padStart(2, "0")}`;
      const state = Math.random() < 0.4 ? "occupied" : "free";
      out.push({ id, state, flags: { ev: Math.random() < 0.1, reserved: false } });
    }
    setSlots(out);
  }, [floor]);

  /* Demo animation */
  useEffect(() => {
    if (mode !== "Demo") return;
    setCarProgress(0);
    const id = setInterval(() => {
      setCarProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setMode("Manual");
          goTo3D("F1-1-07", "A");
          return 100;
        }
        return p + 1.6;
      });
    }, 70);
    return () => clearInterval(id);
  }, [mode]);

  const randomize = () => setSlots((prev) => prev.map((s) => ({
    ...s,
    state: Math.random() < 0.5 ? "occupied" : "free",
  })));

  const reset = () => {
    setShowLabels(true);
    setFloor("F1");
    setLayout("Standard");
    setMode("Manual");
    randomize();
  };

  const toggleSlotState = (slotId) =>
    setSlots((prev) =>
      prev.map((s) =>
        s.id === slotId ? { ...s, state: s.state === "free" ? "occupied" : "free" } : s
      )
    );

  return (
    <div style={{ minHeight: "100vh", color: "#c9d6ff", fontFamily: "Inter, ui-sans-serif, system-ui, Arial" }}>
      <Styles />

      {/* HUD top bar */}
      <div style={hud}>
        <div style={{ width: 8, height: 8, borderRadius: 999, background: "#19e36e", boxShadow: "0 0 8px #19e36e" }} />
        <strong style={{ letterSpacing: ".12em", textTransform: "uppercase", fontSize: 14 }}>
          Robotic Parking Deck (2D)
        </strong>
        <small style={{ opacity: 0.8 }}>Mode: {mode}</small>
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 16, padding: 16, paddingTop: 84 }}>
        {/* ---------- CONTROL PANEL ---------- */}
        <aside style={aside}>
          <h3 style={subhead}>CONTROLS</h3>

          {/* Main buttons */}
          <div style={grid2}>
            <button style={btn("blue")} onClick={() => setMode("Demo")}>Start Demo</button>
            <button style={btn("green")} onClick={randomize}>Randomize</button>
            <button style={btn("rose")} onClick={reset}>Reset</button>
            <button style={btn("violet")} onClick={() => setShowLabels((v) => !v)}>Toggle Labels</button>
          </div>

          {/* Floor & Layout */}
          <div style={{ marginTop: 12 }}>
            <label style={chip}>
              Floors
              <select style={select} value={floor} onChange={(e) => setFloor(e.target.value)}>
                <option value="F1">F1</option>
                <option value="F2">F2</option>
                <option value="B1">B1</option>
              </select>
            </label>
          </div>
          <div style={{ marginTop: 10 }}>
            <label style={chip}>
              Layout
              <select style={select} value={layout} onChange={(e) => setLayout(e.target.value)}>
                <option value="Standard">Standard</option>
                <option value="Compact">Compact</option>
                <option value="Wide">Wide</option>
              </select>
            </label>
          </div>

          {/* Jump (3D) */}
          <h3 style={{ ...subhead, marginTop: 16 }}>JUMP (3D)</h3>
          <div style={grid2}>
            <button style={btn("emerald")} onClick={() => goTo3D("F1-1-07", "A")}>Service</button>
            <button style={btn("cyan")} onClick={() => goTo3D("F1-1-07", "WASH")}>Wash</button>
            <button style={btn("amber")} onClick={() => goTo3D("F1-1-07", "PAYMENT")}>Payment</button>
            <button style={btn("violet")} onClick={() => goTo3D("F1-1-07", "PARKED")}>Parked</button>
          </div>

          {/* Legend */}
          <h3 style={{ ...subhead, marginTop: 16 }}>LEGEND</h3>
          <div style={legendGrid}>
            <span>Free</span><span>Occupied</span><span>Reserved</span>
            <span style={{ gridColumn: "span 3" }}>EV Charging</span>
          </div>

          {/* About */}
          <h3 style={{ ...subhead, marginTop: 12 }}>ABOUT</h3>
          <p style={{ fontSize: 13, lineHeight: 1.5, color: "#9fb6dd" }}>
            A cinematic, neon-glow layout inspired by sci-fi heist movies.
          </p>
        </aside>

        {/* ---------- LOT VISUAL ---------- */}
        <main style={main}>
          <div className="lot-bg" style={{ minHeight: 640, position: "relative", padding: 24 }}>
            <div className="grid7" style={{ marginBottom: 24 }}>
              {slots.map((s) => (
                <Slot key={s.id} {...s} showLabels={showLabels} onToggle={() => toggleSlotState(s.id)} />
              ))}
            </div>

            {/* Road animation */}
            <div className="road" style={{ margin: "18px 8px" }}>
              <div className="scan" />
              <img src={Picture4_transparent} alt="car" className="carDot" style={{ left: `${carProgress}%` }} />
            </div>

            <div className="grid7" style={{ marginTop: 24 }}>
              {slots.map((s) => (
                <Slot key={`bottom-${s.id}`} {...s} showLabels={showLabels} onToggle={() => toggleSlotState(s.id)} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------- tiny helpers ---------- */
const subhead = { margin: 0, fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color: "#aeefff" };
const chip = {
  display: "inline-flex", alignItems: "center", gap: 8,
  padding: "8px 10px", borderRadius: 999,
  border: "1px dashed rgba(124,255,124,.35)",
  color: "#d8ffe1", fontSize: 12,
};
const select = { background: "transparent", color: "white", border: "none", outline: "none" };
const grid2 = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 };
const legendGrid = { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, fontSize: 13, color: "#bcd0ff" };
const aside = {
  background: "linear-gradient(180deg,rgba(16,24,39,.9),rgba(10,16,28,.9))",
  border: "1px solid rgba(24,224,255,.2)",
  borderRadius: 18, padding: 16,
  boxShadow: "inset 0 0 0 1px rgba(124,255,124,.12)",
};
const main = { border: "1px solid rgba(24,224,255,.25)", borderRadius: 22, overflow: "auto" };
const hud = {
  position: "fixed", left: 320, right: 16, top: 16, zIndex: 30,
  background: "linear-gradient(180deg,rgba(24,224,255,.08),rgba(24,224,255,.03))",
  border: "1px solid rgba(24,224,255,.25)", borderRadius: 14,
  padding: "10px 14px", display: "flex", gap: 10,
  alignItems: "center", backdropFilter: "blur(6px)", color: "#cfe2ff",
};
function btn(color) {
  const colors = {
    blue: "#2563eb", green: "#16a34a", rose: "#e11d48",
    violet: "#8b5cf6", emerald: "#059669", cyan: "#0891b2",
    amber: "#d97706",
  };
  return {
    padding: "10px 12px", borderRadius: 10,
    border: "1px solid rgba(255,255,255,.1)",
    background: colors[color] || "#475569",
    color: "white", fontSize: 13, cursor: "pointer",
    fontWeight: 600,
  };
}