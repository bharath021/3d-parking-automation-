// src/App.jsx
import React, { useMemo, useState, useRef, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Tracking3D from "./pages/Tracking3D.jsx";

/** ---- Demo data ---- */
const sampleData = [
  { reg: "10/30400", job: "34336947" },
  { reg: "10/73288", job: "34415746" },
  { reg: "17/53149", job: "34415740" },
];

/** ---- Tabs metadata (kept for UI look) ---- */
const tabs = [
  { id: "NEW", icon: "bi-eye" },
  { id: "AUTHORISED", icon: "bi-hand-thumbs-up" },
  { id: "SAVED", icon: "bi-floppy2" },
  { id: "CHECKED", icon: "bi-check2-square" },
];

/** ---- Home Page (your list) ---- */
function HomePage() {
  const [active, setActive] = useState("NEW");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    model: "",
    variant: "",
    year: "",
    recall: false,
    serviceCategory: "",
    serviceType: "",
    jobGroup: "",
    jobModel: "",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sampleData;
    return sampleData.filter(
      (r) => r.reg.toLowerCase().includes(q) || r.job.toLowerCase().includes(q)
    );
  }, [query]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Campaign Saved Successfully!", { position: "top-right", autoClose: 3000 });
    setShowForm(false);
  };

  useEffect(() => {
    const out = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false); };
    document.addEventListener("mousedown", out);
    return () => document.removeEventListener("mousedown", out);
  }, []);

  // demo mapping – replace with real values from each row when you have them
  const getDemoSlotForRow = () => "F1-1-07";       // e.g., row.slotId
  const getDemoStatusForRow = () => "WASH";        // A | WASH | PAYMENT | PARKED

  return (
    <div className="min-h-screen bg-gray-100 relative">
      {/* Top status bar */}
      <div className="h-6 w-full bg-black text-white text-xs flex items-center px-3">VHC List</div>

      <header className="px-4 md:px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold">VHC List</h1>

          <div className="relative" ref={menuRef}>
            <button className="btn btn-light rounded-circle" onClick={() => setShowMenu((p) => !p)}>
              <i className="bi-three-dots-vertical"></i>
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => navigate("/3d")}>
                  3D Tracking
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`vhc-pill ${active === t.id ? "active" : "text-gray-500"}`}
            >
              <i className={`${t.icon}`}></i>
              <span className="uppercase text-sm tracking-wide">{t.id}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="mt-4">
          <div className="relative">
            <i className="bi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-gray-50"
            />
          </div>
        </div>
      </header>

      {/* Table header */}
      <div className="px-4 md:px-8 mt-6">
        <div className="grid grid-cols-12 px-4 py-2 text-gray-500">
          <div className="col-span-6 vhc-badge">Registration</div>
          <div className="col-span-4 vhc-badge">Job Card</div>
          <div className="col-span-2 text-right vhc-badge">Actions</div>
        </div>

        {/* Rows */}
        <div className="space-y-3">
          {filtered.length > 0 ? (
            filtered.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 items-center bg-white rounded-2xl shadow-soft px-4 py-4">
                <div className="col-span-6 font-extrabold text-gray-800 text-lg">{row.reg}</div>

                <div className="col-span-6 flex items-center justify-between">
                  <span className="text-gray-800">{row.job}</span>

                  <div className="flex items-center gap-2">
                    {/* Existing details button (demo) */}
                    <button
                      className="btn btn-link p-0 text-black fw-bold"
                      title="Open Details"
                      onClick={() => navigate(`/customer-details/${row.job}`)}
                    >
                      <i className="bi-chevron-right fs-5 text-black fw-bold"></i>
                    </button>

                    {/* NEW: Open 3D tracking for this row */}
                    <button
                      className="btn btn-outline-primary rounded px-2 py-1"
                      title="Track in 3D"
                      onClick={() => {
                        const slot = getDemoSlotForRow(row);
                        const status = getDemoStatusForRow(row);
                        navigate(`/3d?slot=${encodeURIComponent(slot)}&status=${encodeURIComponent(status)}`);
                      }}
                    >
                      3D
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-8 text-lg">No records found</div>
          )}
        </div>
      </div>

      {/* (Optional) small demo form kept here */}
      {showForm && (
        <div className="absolute top-20 right-4 w-96 bg-white p-6 rounded-xl shadow-lg border z-50">
          <h2 className="text-lg font-bold mb-4">Campaign Form</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" name="model" value={formData.model} onChange={handleChange} placeholder="Model" className="w-full border p-2 rounded" />
            {/* add other inputs back if you use them */}
            <div className="flex justify-end gap-2 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
            </div>
          </form>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

/** ---- App Routes (no BrowserRouter here; main.jsx already wraps it) ---- */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/3d" element={<Tracking3D />} />
      {/* simple placeholders so other links never go blank */}
      <Route path="/parkingLayout" element={<div style={{padding:24}}>parkingLayout placeholder</div>} />
      <Route path="/parkingLayoutnew" element={<div style={{padding:24}}>parkingLayoutnew placeholder</div>} />
      <Route path="/dashBoard" element={<div style={{padding:24}}>dashBoard placeholder</div>} />
      <Route path="/ChangePassword" element={<div style={{padding:24}}>ChangePassword placeholder</div>} />
      <Route path="/customer-details/:job" element={<div style={{padding:24}}>customer details placeholder</div>} />
      {/* catch-all: unknown paths go Home */}
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
