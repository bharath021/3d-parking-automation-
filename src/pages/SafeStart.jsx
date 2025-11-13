// src/pages/SafeStart.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function SafeStart() {
  return (
    <div style={wrap}>
      <div style={card}>
        <h1 style={h1}>App is running ✅</h1>
        <p style={p}>Routing is active. Choose where to go:</p>

        <nav style={row}>
          <Link to="/parkingLayoutNew" style={btn}>2D Robotic Deck</Link>
          <Link to="/3d" style={btn}>3D Blueprint Layout</Link>
          <Link to="/dashBoard" style={btn}>Dashboard</Link>
          <Link to="/login" style={btn}>Login</Link>
        </nav>

        {/* Diagnostics (safe in browser) */}
        <div style={diag}>
          <span>Env:&nbsp;</span>
          <code>{import.meta.env.MODE}</code>
          <span style={{ opacity: 0.6 }}>&nbsp;•&nbsp;</span>
          <span>Vite:&nbsp;</span>
          <code>{import.meta.env.VITE_APP_VERSION ?? "n/a"}</code>
        </div>

        {/* Help tip */}
        <small style={tip}>
          If you ever see a blank page, come back to <code>/</code> (this screen) first.
        </small>
      </div>
    </div>
  );
}

const wrap = {
  minHeight: "100vh",
  display: "grid",
  placeItems: "center",
  background: "#0a1020",
  fontFamily: "Inter, ui-sans-serif, system-ui, Arial",
  color: "#E6EDF3",
};

const card = {
  textAlign: "center",
  padding: "28px 24px",
  width: "min(92vw, 760px)",
  background: "linear-gradient(180deg,#0c1628,#0a1020)",
  border: "1px solid rgba(24,224,255,.25)",
  borderRadius: 16,
  boxShadow: "0 10px 30px rgba(0,0,0,.35)",
};

const h1 = { margin: 0, letterSpacing: ".02em" };
const p = { marginTop: 8, opacity: 0.8 };

const row = {
  marginTop: 16,
  display: "flex",
  gap: 12,
  justifyContent: "center",
  flexWrap: "wrap",
};

const btn = {
  padding: "10px 14px",
  borderRadius: 10,
  background: "#12203a",
  color: "#fff",
  textDecoration: "none",
  border: "1px solid rgba(24,224,255,.35)",
  boxShadow: "0 0 0 1px rgba(8,12,20,.6) inset",
};

const diag = {
  marginTop: 16,
  fontSize: 12,
  opacity: 0.8,
  display: "flex",
  gap: 6,
  justifyContent: "center",
  alignItems: "center",
};

const tip = { display: "block", marginTop: 10, opacity: 0.7 };