// src/components/TopBar.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const nav = useNavigate();
  const { user, logout } = useAuth();
  const loc = useLocation();

  // close the menu when route changes or clicking outside
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    function onDoc(e) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header style={bar}>
      <div style={barInner}>
        <Link to={user ? "/cars" : "/login"} style={brand}>
          VHC List
        </Link>

        <div style={{ marginLeft: "auto", position: "relative" }} ref={menuRef}>
          <button
            aria-label="menu"
            title="More"
            onClick={() => setOpen((v) => !v)}
            style={dots}
          >
            ⋮
          </button>

          {open && (
            <nav style={menu}>
              <MenuItem label="New" onClick={() => nav("/initialRequest")} />
              <MenuItem label="Layout" onClick={() => nav("/parkingLayoutNew")} />
              <MenuItem label="Dashboard" onClick={() => nav("/dashBoard")} />
              <MenuItem label="Campaign Form" onClick={() => nav("/addJobs")} />
              <MenuItem label="Change Password" onClick={() => nav("/changePassword")} />
              <hr style={hr} />
              <MenuItem
                label="Sign out"
                onClick={() => {
                  if (logout) logout();
                  else nav("/login");
                }}
              />
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

function MenuItem({ label, onClick }) {
  return (
    <button onClick={onClick} style={mi}>
      {label}
    </button>
  );
}

/* styles */
const bar = {
  position: "sticky",
  top: 0,
  zIndex: 40,
  background: "#ffffff",
  borderBottom: "1px solid #e5e7eb",
};
const barInner = {
  height: 56,
  display: "flex",
  alignItems: "center",
  gap: 12,
  maxWidth: 1280,
  margin: "0 auto",
  padding: "0 16px",
};
const brand = {
  fontWeight: 600,
  color: "#111827",
  textDecoration: "none",
};
const dots = {
  width: 36,
  height: 36,
  borderRadius: 10,
  background: "#fff",
  border: "1px solid #e5e7eb",
  cursor: "pointer",
};
const menu = {
  position: "absolute",
  right: 0,
  marginTop: 8,
  minWidth: 220,
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  boxShadow: "0 20px 40px rgba(0,0,0,.08)",
  padding: 8,
};
const mi = {
  display: "block",
  width: "100%",
  textAlign: "left",
  padding: "8px 10px",
  borderRadius: 8,
  border: 0,
  background: "transparent",
  cursor: "pointer",
  color: "#111827",
};
const hr = { border: 0, height: 1, background: "#f1f5f9", margin: "6px 8px" };