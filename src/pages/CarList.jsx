// src/pages/CarList.jsx
import React, { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import carsSeed from "../data/cars"; // [{ reg, jobCard, status }...]

const tabs = [
  { key: "new", label: "NEW" },
  { key: "authorised", label: "AUTHORISED" },
  { key: "saved", label: "SAVED" },
  { key: "checked", label: "CHECKED" },
];

export default function CarList() {
  const [active, setActive] = useState("new");
  const [q, setQ] = useState("");
  const nav = useNavigate();

  const cars = useMemo(() => {
    const list = Array.isArray(carsSeed) ? carsSeed : [];
    const byTab =
      active === "new" ? list : list.filter((c) => (c.status || "new") === active);
    if (!q) return byTab;
    const s = q.toLowerCase();
    return byTab.filter(
      (c) =>
        c.reg?.toLowerCase().includes(s) ||
        String(c.jobCard || "").toLowerCase().includes(s)
    );
  }, [active, q]);

  return (
    <div>
      {/* Tabs */}
      <div style={tabRow}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            style={t.key === active ? tabActive : tabBtn}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginTop: 10 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search"
          aria-label="Search cars"
          style={search}
        />
      </div>

      {/* Header row */}
      <div style={headRow}>
        <div style={{ flex: 1 }}>REGISTRATION</div>
        <div style={{ width: 220 }}>JOB CARD</div>
        <div style={{ width: 220, textAlign: "right" }}>ACTIONS</div>
      </div>

      {/* List */}
      <div style={{ marginTop: 8 }}>
        {cars.map((c, i) => (
          <div key={`${c.reg}-${i}`} style={item}>
            <div
              style={{ flex: 1, cursor: "pointer" }}
              onClick={() => nav(`/cars/${encodeURIComponent(c.reg)}`)}
              title="Open details"
            >
              {c.reg}
            </div>

            <div style={{ width: 220 }}>{c.jobCard || "—"}</div>

            <div
              style={{
                width: 220,
                display: "flex",
                justifyContent: "flex-end",
                gap: 8,
              }}
            >
              {/* Details */}
              <Link to={`/cars/${encodeURIComponent(c.reg)}`} style={btnGhost}>
                Details
              </Link>

              {/* 🔗 Track (QR) */}
              <Link to={`/track/${encodeURIComponent(c.reg)}`} style={btnPrimary}>
                Track (QR)
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Spacer to mimic bottom padding */}
      <div style={{ height: 120 }} />
    </div>
  );
}

/* styles */
const tabRow = { display: "flex", gap: 18, alignItems: "center" };
const tabBtn = {
  fontSize: 12,
  fontWeight: 600,
  color: "#6b7280",
  background: "transparent",
  border: 0,
  padding: "6px 0",
  cursor: "pointer",
};
const tabActive = {
  ...tabBtn,
  color: "#ef4444",
  borderBottom: "2px solid #ef4444",
};
const search = {
  width: "100%",
  height: 36,
  borderRadius: 8,
  background: "#fff",
  border: "1px solid #e5e7eb",
  padding: "0 10px",
};
const headRow = {
  marginTop: 14,
  color: "#6b7280",
  fontSize: 12,
  display: "flex",
  alignItems: "center",
  padding: "8px 14px",
};
const item = {
  display: "flex",
  alignItems: "center",
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: "14px",
  marginBottom: 10,
};
const btnGhost = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #d1d5db",
  background: "#fff",
  color: "#111827",
  textDecoration: "none",
  fontSize: 13,
};
const btnPrimary = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #ef4444",
  background: "#ef4444",
  color: "#fff",
  textDecoration: "none",
  fontSize: 13,
};