// src/pages/CarTrack.jsx
import React, { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Plane, Line, Text } from "@react-three/drei";

/* ----------------------------- Data helpers ----------------------------- */
/**
 * We expect these from src/data/carHelpers.js:
 *   - getCarByReg(reg)
 *   - STATUS, STATUS_FLOW, nextStatus(status)
 * If they aren’t present yet, we provide minimal fallbacks so this page still runs.
 */
let getCarByReg, STATUS, STATUS_FLOW, nextStatus;

// Try to load your real helpers (no crash if file not found)
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires, import/no-unresolved
  const helpers = require("../data/carHelpers");
  getCarByReg = helpers.getCarByReg;
  STATUS = helpers.STATUS;
  STATUS_FLOW = helpers.STATUS_FLOW;
  nextStatus = helpers.nextStatus;
} catch {
  // Fallback (keeps page working)
  STATUS = {
    PARKED: "parked",
    QR: "qr",
    SERVICE: "service",
    WASH: "wash",
    PAYMENT: "payment",
    FINAL: "final",
  };
  STATUS_FLOW = [STATUS.PARKED, STATUS.QR, STATUS.SERVICE, STATUS.WASH, STATUS.PAYMENT, STATUS.FINAL];
  nextStatus = (s) => {
    const i = STATUS_FLOW.indexOf(s);
    return i === -1 || i === STATUS_FLOW.length - 1 ? STATUS.FINAL : STATUS_FLOW[i + 1];
  };
  getCarByReg = (reg) => ({
    reg,
    jobCard: "—",
    slotId: "F1-1-01",
    status: STATUS.PARKED,
    etaMin: 20,
    tech: "—",
  });
}

/* ----------------------------- Tiny data stream ----------------------------- */
function useCarStream(reg) {
  const [car, setCar] = useState(() => getCarByReg(reg));

  // Auto-advance status every few seconds (demo)
  useEffect(() => {
    if (!car) return;
    if (car.status === STATUS.FINAL) return;
    const t = setInterval(() => {
      setCar((c) => {
        if (!c || c.status === STATUS.FINAL) return c;
        const ns = nextStatus(c.status);
        const etaMin = Math.max(0, (c.etaMin ?? 20) - (ns === STATUS.FINAL ? (c.etaMin ?? 0) : 4));
        return { ...c, status: ns, etaMin };
      });
    }, 5000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reg]);

  // Randomize “technician” (demo)
  useEffect(() => {
    if (!car) return;
    if (car.status === STATUS.FINAL) return;
    const techs = ["Ravi K", "Neha P", "Aman T", "Divya M"];
    const t2 = setInterval(
      () => setCar((c) => (c ? { ...c, tech: techs[Math.floor(Math.random() * techs.length)] } : c)),
      4500
    );
    return () => clearInterval(t2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reg]);

  return [car, setCar];
}

/* ----------------------------- UI helpers ----------------------------- */
const LABEL = {
  [STATUS.PARKED]: "Parked",
  [STATUS.QR]: "QR Scanned",
  [STATUS.SERVICE]: "In Service",
  [STATUS.WASH]: "In Wash",
  [STATUS.PAYMENT]: "Payment Pending",
  [STATUS.FINAL]: "Ready for Pickup",
};

function Progress({ current }) {
  const idx = STATUS_FLOW.indexOf(current);
  const pct = Math.max(0, idx) / (STATUS_FLOW.length - 1);
  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <div className="h-2 bg-red-600 transition-all" style={{ width: `${pct * 100}%` }} />
      <div className="grid grid-cols-5 gap-2 p-3 text-xs text-gray-600">
        {[STATUS.PARKED, STATUS.SERVICE, STATUS.WASH, STATUS.PAYMENT, STATUS.FINAL].map((s) => (
          <div key={s} className={`flex items-center gap-2 ${STATUS_FLOW.indexOf(s) <= idx ? "text-red-700" : ""}`}>
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full ${
                STATUS_FLOW.indexOf(s) <= idx ? "bg-red-600" : "bg-gray-300"
              }`}
            />
            {LABEL[s]}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- 3D mini-map ----------------------------- */
function Pads() {
  const Pad = ({ name, pos, size }) => (
    <group position={pos}>
      <mesh receiveShadow>
        <boxGeometry args={[size[0], 0.2, size[1]]} />
        <meshStandardMaterial color="#16263f" />
      </mesh>
      <Text position={[0, 0.35, 0]} fontSize={0.5} color="#dfefff" anchorX="center" anchorY="middle">
        {name}
      </Text>
    </group>
  );
  return (
    <group>
      <Pad name="PARKED" pos={[-10, 0, -8]} size={[4, 2.4]} />
      <Pad name="SERVICE" pos={[-2, 0, -2]} size={[6, 3.4]} />
      <Pad name="CAR WASH" pos={[-2, 0, -6]} size={[5, 3]} />
      <Pad name="PAYMENT" pos={[4, 0, -10]} size={[5, 3.4]} />
      <Pad name="FINAL D" pos={[12, 0, -10]} size={[9, 6]} />
    </group>
  );
}

function RouteLine({ tintUntil }) {
  const pts = useMemo(
    () => [
      [-10, 0.03, -8],
      [-2, 0.03, -2],
      [-2, 0.03, -6],
      [4, 0.03, -10],
      [12, 0.03, -10],
    ],
    []
  );
  const idx = Math.max(0, STATUS_FLOW.indexOf(tintUntil));
  const activeTo = Math.min(pts.length - 1, Math.max(1, idx));
  return (
    <>
      <Line points={pts} color="#6ddcff" lineWidth={3} transparent opacity={0.25} />
      <Line points={pts.slice(0, activeTo + 1)} color="#bffcff" lineWidth={3} />
    </>
  );
}

function CarMarker({ status }) {
  const pos =
    {
      [STATUS.PARKED]: [-10, 0.25, -8],
      [STATUS.QR]: [-10, 0.25, -8],
      [STATUS.SERVICE]: [-2, 0.25, -2],
      [STATUS.WASH]: [-2, 0.25, -6],
      [STATUS.PAYMENT]: [4, 0.25, -10],
      [STATUS.FINAL]: [12, 0.25, -10],
    }[status] || [-10, 0.25, -8];

  return (
    <mesh position={pos} castShadow>
      <boxGeometry args={[1.4, 0.6, 2.2]} />
      <meshStandardMaterial color="#4aa2ff" />
    </mesh>
  );
}

/* ----------------------------- Page ----------------------------- */
export default function CarTrack() {
  const { reg } = useParams();
  const navigate = useNavigate();
  const [car] = useCarStream(reg);

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-xl mx-auto p-5 rounded-2xl border bg-white">
          <h2 className="text-lg font-semibold mb-1">Car not found</h2>
          <p className="text-gray-600 mb-3">
            Registration <b>{reg}</b> wasn’t found.
          </p>
          <Link to="/cars" className="inline-block px-3 py-2 rounded-lg border bg-white hover:bg-gray-50">
            ← Back to Car List
          </Link>
        </div>
      </div>
    );
  }

  const humanEta = car.etaMin ? `${car.etaMin} min` : "—";
  const notify = () => alert("We’ll notify you when your car is ready for pickup.");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Car Tracking</h1>
            <p className="text-gray-600">
              Reg: <b>{car.reg}</b> • Job Card: <b>{car.jobCard || "—"}</b>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/cars")}
              className="px-3 py-2 rounded-lg border bg-white hover:bg-gray-50"
            >
              ← Car List
            </button>
            <button
              onClick={() => navigate("/3d?reg=" + encodeURIComponent(car.reg))}
              className="px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
            >
              View in 3D
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="rounded-2xl border bg-white p-4">
          <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
            <div>
              <span className="text-gray-500">Slot:</span> <b>{car.slotId || "—"}</b>
            </div>
            <div>
              <span className="text-gray-500">Status:</span> <b className="text-red-700">{LABEL[car.status]}</b>
            </div>
            <div>
              <span className="text-gray-500">ETA:</span> <b>{humanEta}</b>
            </div>
            <div>
              <span className="text-gray-500">Technician:</span> <b>{car.tech || "—"}</b>
            </div>
          </div>
          <Progress current={car.status} />
        </div>

        {/* Details / Notify */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl border bg-white p-4">
            <div className="text-gray-500 text-sm">Service Details</div>
            <ul className="list-disc pl-5 mt-2 text-sm text-gray-700 space-y-1">
              <li>Oil change, Tyre check, Wash… (example)</li>
              <li>Journey: Parking → Service → Wash → Payment → Final Parking</li>
            </ul>
          </div>
          <div className="rounded-2xl border bg-white p-4">
            <div className="text-gray-500 text-sm">Updates</div>
            <div className="mt-2 text-sm text-gray-700">
              Current phase: <b>{LABEL[car.status]}</b>
              <div className="text-xs text-gray-500 mt-1">
                This demo auto-advances status every few seconds.
              </div>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-4">
            <div className="text-gray-500 text-sm">Notifications</div>
            <p className="mt-2 text-sm text-gray-700">
              Get an alert when your car reaches <b>Final Parking</b>.
            </p>
            <button
              className="mt-2 px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              onClick={notify}
            >
              Notify Me
            </button>
          </div>
        </div>

        {/* 3D mini-map */}
        <div className="rounded-2xl overflow-hidden border" style={{ height: 360 }}>
          <Canvas camera={{ position: [10, 9, 16], fov: 55 }} shadows>
            <color attach="background" args={["#0e1420"]} />
            <hemisphereLight intensity={0.7} groundColor="#0e1420" />
            <directionalLight position={[8, 12, 6]} intensity={1.2} castShadow />
            <Suspense fallback={null}>
              <gridHelper args={[90, 90, "#2a4162", "#2a4162"]} />
              <Plane args={[90, 90]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <meshStandardMaterial color="#122033" />
              </Plane>
              <Pads />
              <RouteLine tintUntil={car.status} />
              <CarMarker status={car.status} />
            </Suspense>
            <OrbitControls enablePan={false} enableRotate enableZoom />
          </Canvas>
        </div>

        <div className="text-xs text-gray-500">
          Demo stream only. Replace with live API/WebSocket for production tracking.
        </div>
      </div>
    </div>
  );
}