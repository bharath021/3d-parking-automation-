import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      // perform login (mock or real)
      await login({ email: form.email, password: form.password });
      // go straight to car list (your requirement)
      navigate("/cars", { replace: true });
    } catch (ex) {
      setErr(ex?.message || "Login failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6" }}>
      {/* top thin header like your video */}
      <div style={{
        maxWidth: 1100, margin: "0 auto", padding: "8px 12px",
        color: "#111", fontSize: 12
      }}>
        <strong>Sign In</strong>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 12px" }}>
        <form onSubmit={onSubmit}>
          {/* “Login” title bar */}
          <div
            style={{
              textAlign: "center",
              fontSize: 12,
              color: "#444",
              border: "1px solid #e5e7eb",
              borderBottom: "none",
              background: "#e5e7eb",
              padding: "6px 8px",
            }}
          >
            Login
          </div>

          {/* inputs area */}
          <div style={{ border: "1px solid #e5e7eb", padding: 12 }}>
            <div style={{ position: "relative", marginBottom: 12 }}>
              <input
                type="email"
                name="email"
                placeholder="example@yahoo.com"
                value={form.email}
                onChange={onChange}
                autoComplete="username"
                required
                style={{
                  width: "100%", height: 34, padding: "0 10px",
                  border: "1px solid #ef4444", borderRadius: 2, outline: "none"
                }}
              />
            </div>

            <div style={{ position: "relative" }}>
              <input
                type="password"
                name="password"
                placeholder=""
                value={form.password}
                onChange={onChange}
                autoComplete="current-password"
                required
                style={{
                  width: "100%", height: 34, padding: "0 10px",
                  border: "1px solid #ef4444", borderRadius: 2, outline: "none"
                }}
              />
            </div>
          </div>

          {/* submit bar (solid red like your screenshot) */}
          <button
            type="submit"
            style={{
              width: "100%",
              height: 34,
              background: "#dc2626",
              color: "#fff",
              border: "1px solid #dc2626",
              borderTop: "none",
              cursor: "pointer"
            }}
          >
            Submit
          </button>

          {err ? (
            <div style={{ color: "#b91c1c", fontSize: 12, marginTop: 8 }}>
              {err}
            </div>
          ) : null}
        </form>
      </div>
    </div>
  );
}