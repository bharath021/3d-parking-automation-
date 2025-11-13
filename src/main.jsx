// src/main.jsx
import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/routes.jsx";
import { AuthProvider } from "./auth/useAuth"; // ← extension optional
import "./index.css";

/* ---------- Tiny loading UI ---------- */
function Fallback() {
  return (
    <div style={wrap}>
      <div style={card}>
        <h1 style={{ margin: 0 }}>Loading…</h1>
        <p style={{ opacity: 0.75 }}>Preparing routes and assets.</p>
      </div>
    </div>
  );
}

/* ---------- Error boundary so you never see a blank screen ---------- */
class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div style={wrap}>
        <div style={card}>
          <h1 style={{ margin: 0 }}>Something went wrong</h1>
          <pre style={pre}>{String(error?.stack || error)}</pre>
        </div>
      </div>
    );
  }
}

/* ---------- Mount ---------- */
const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error('Missing <div id="root"></div> in index.html — cannot mount.');
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <RootErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<Fallback />}>
            <AppRoutes />
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </RootErrorBoundary>
  </React.StrictMode>
);

/* ---------- inline styles ---------- */
const wrap = {
  minHeight: "100vh",
  display: "grid",
  placeItems: "center",
  background: "#0a1020",
  color: "#E6EDF3",
  fontFamily: "Inter, ui-sans-serif, system-ui, Arial",
};
const card = {
  textAlign: "center",
  padding: "24px 20px",
  background: "linear-gradient(180deg,#0c1628,#0a1020)",
  border: "1px solid rgba(24,224,255,.25)",
  borderRadius: 16,
  boxShadow: "0 10px 30px rgba(0,0,0,.35)",
};
const pre = {
  marginTop: 12,
  textAlign: "left",
  padding: 12,
  borderRadius: 8,
  background: "#101826",
  border: "1px solid rgba(24,224,255,.2)",
  maxWidth: 900,
  maxHeight: "45vh",
  overflow: "auto",
  fontSize: 12,
  lineHeight: 1.4,
};