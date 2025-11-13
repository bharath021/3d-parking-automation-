// src/pages/CarDetails.jsx
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function CarDetails() {
  const { reg } = useParams();
  const nav = useNavigate();
  return (
    <div style={card}>
      <h2 style={{ margin: 0 }}>Car Details</h2>
      <p style={{ marginTop: 8, color: "#6b7280" }}>Registration: <b>{reg}</b></p>
      <div style={{ marginTop: 12 }}>
        <button onClick={() => nav(-1)} style={btn}>Back</button>
      </div>
    </div>
  );
}

const card = {
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 18,
  maxWidth: 560,
};
const btn = {
  padding: "8px 12px",
  background: "#111827",
  color: "#fff",
  borderRadius: 10,
  border: 0,
  cursor: "pointer",
};