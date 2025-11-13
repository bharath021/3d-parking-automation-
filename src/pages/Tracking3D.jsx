// src/pages/Tracking3D.jsx
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line, Plane, Text, useGLTF } from "@react-three/drei";
import { useNavigate } from "react-router-dom";

/* ----------------------- helpers ----------------------- */
const lerp = (a, b, k) => a + (b - a) * k;

function useAnchor(name, fallback = [0, 0.25, 0]) {
  const { scene } = useThree();
  const p = scene.getObjectByName(name)?.position;
  return p ? [p.x, p.y, p.z] : fallback;
}

/* ----------------- pads + anchors + labels ---------------- */
function LabeledPad({ name, pos, size, color = "#1d3863" }) {
  return (
    <group position={pos}>
      <mesh receiveShadow>
        <boxGeometry args={[size[0], 0.25, size[1]]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Text
        position={[0, 0.42, 0]}
        fontSize={0.7}
        color="#dfefff"
        anchorX="center"
        anchorY="middle"
        outlineColor="#0a1626"
        outlineWidth={0.03}
      >
        {name}
      </Text>
    </group>
  );
}

function PadsAndAnchors() {
  return (
    <group>
      {/* PARKED SLOT */}
      <LabeledPad name="PARKED" pos={[-10, 0, -8]} size={[4, 2.4]} color="#173154" />
      <mesh name="WAYPOINT_SLOT" position={[-10, 0.25, -8]} visible={false} />

      {/* SERVICE */}
      <LabeledPad name="SERVICE" pos={[-2, 0, -2]} size={[6, 3.4]} />
      <mesh name="WAYPOINT_SERVICE" position={[-2, 0.25, -2]} visible={false} />

      {/* CAR WASH */}
      <LabeledPad name="CAR WASH" pos={[-2, 0, -6]} size={[5, 3]} />
      <mesh name="WAYPOINT_WASH" position={[-2, 0.25, -6]} visible={false} />

      {/* PAYMENT */}
      <LabeledPad name="PAYMENT" pos={[4, 0, -10]} size={[5, 3.4]} />
      <mesh name="WAYPOINT_PAYMENT" position={[4, 0.25, -10]} visible={false} />

      {/* FINAL PARKING */}
      <LabeledPad name="FINAL PARKING D" pos={[12, 0, -10]} size={[9, 6]} />
      <mesh name="WAYPOINT_FINAL" position={[12, 0.25, -10]} visible={false} />
    </group>
  );
}

/* ----------------------- route line ----------------------- */
function RouteLine() {
  const { scene } = useThree();
  const get = (n, def) => scene.getObjectByName(n)?.position ?? def;

  const points = useMemo(() => {
    const P = (n, def) => {
      const p = get(n, def);
      return [p.x, 0.03, p.z];
    };
    return [
      P("WAYPOINT_SLOT", { x: -10, z: -8 }),
      P("WAYPOINT_SERVICE", { x: -2, z: -2 }),
      P("WAYPOINT_WASH", { x: -2, z: -6 }),
      P("WAYPOINT_PAYMENT", { x: 4, z: -10 }),
      P("WAYPOINT_FINAL", { x: 12, z: -10 }),
    ];
  }, [scene]);

  return <Line points={points} color="#bffcff" lineWidth={3} transparent opacity={0.95} />;
}

/* ----------------------- car model ------------------------ */
function GLTFCar(props) {
  // File must be in public/RedCar.glb
  const { scene } = useGLTF("/RedCar.glb");
  // enable shadows on meshes
  useMemo(() => {
    scene.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = false;
      }
    });
  }, [scene]);
  return (
    <primitive
      object={scene}
      scale={0.6}            // tweak if too big/small
      rotation={[0, Math.PI, 0]}
      {...props}
    />
  );
}
useGLTF.preload("/RedCar.glb");

/* -------------------------- car -------------------------- */
function Car({ phase }) {
  const [sx, sy, sz] = useAnchor("WAYPOINT_SLOT", [-10, 0.25, -8]);
  const [svx, svy, svz] = useAnchor("WAYPOINT_SERVICE", [-2, 0.25, -2]);
  const [wx, wy, wz] = useAnchor("WAYPOINT_WASH", [-2, 0.25, -6]);
  const [px, py, pz] = useAnchor("WAYPOINT_PAYMENT", [4, 0.25, -10]);
  const [fx, fy, fz] = useAnchor("WAYPOINT_FINAL", [12, 0.25, -10]);

  const target = useMemo(() => {
    if (phase <= 1) return [sx, sy, sz];      // 0 parked, 1 QR dwell
    if (phase === 2) return [svx, svy, svz];  // service
    if (phase === 3) return [wx, wy, wz];     // wash
    if (phase === 4) return [px, py, pz];     // payment
    return [fx, fy, fz];                      // 5 final
  }, [phase, sx, sy, sz, svx, svy, svz, wx, wy, wz, px, py, pz, fx, fy, fz]);

  const ref = useRef();
  const { camera } = useThree();

  useFrame((_, dt) => {
    if (!ref.current) return;

    // move towards target
    const k = Math.min(1, dt * 2.6);
    ref.current.position.x = lerp(ref.current.position.x, target[0], k);
    ref.current.position.y = lerp(ref.current.position.y, target[1], k);
    ref.current.position.z = lerp(ref.current.position.z, target[2], k);

    // face direction of travel
    const dx = target[0] - ref.current.position.x;
    const dz = target[2] - ref.current.position.z;
    const yaw = Math.atan2(dx, dz);
    ref.current.rotation.y = lerp(ref.current.rotation.y, yaw, Math.min(1, dt * 4));

    // follow camera (behind + above)
    const camTarget = [
      ref.current.position.x + 8,
      ref.current.position.y + 6.5,
      ref.current.position.z + 10,
    ];
    camera.position.x = lerp(camera.position.x, camTarget[0], 0.08);
    camera.position.y = lerp(camera.position.y, camTarget[1], 0.08);
    camera.position.z = lerp(camera.position.z, camTarget[2], 0.08);
    camera.lookAt(ref.current.position);
  });

  return (
    <group ref={ref} position={[sx, sy, sz]}>
      {/* Real car model (fallback box if GLB missing) */}
      <Suspense
        fallback={
          <group>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.8, 0.7, 3.4]} />
              <meshStandardMaterial color="#4aa2ff" metalness={0.15} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.46, -0.6]}>
              <boxGeometry args={[1.3, 0.26, 1.7]} />
              <meshStandardMaterial color="#8ec5ff" roughness={0.25} metalness={0.2} />
            </mesh>
          </group>
        }
      >
        <GLTFCar position={[0, 0.05, 0]} />
      </Suspense>
    </group>
  );
}

/* -------------------------- page ------------------------- */
export default function Tracking3D() {
  const navigate = useNavigate();

  // 0 Parked, 1 QR, 2 Service, 3 Wash, 4 Payment, 5 Final (then loops)
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true); // auto-play
  const timer = useRef(null);

  const T = useMemo(
    () => ({
      dwell: 900,        // slot QR dwell
      toServ: 1400,
      toWash: 1200,
      toPay: 1300,
      toFinal: 1500,
      pauseAtFinal: 1600,
    }),
    []
  );

  useEffect(() => {
    if (!playing) return;
    if (timer.current) clearTimeout(timer.current);

    const schedule = (ms, nextPhase) =>
      (timer.current = setTimeout(() => setPhase(nextPhase), ms));

    if (phase === 0) schedule(T.dwell, 1);
    else if (phase === 1) schedule(T.toServ, 2);
    else if (phase === 2) schedule(T.toWash, 3);
    else if (phase === 3) schedule(T.toPay, 4);
    else if (phase === 4) schedule(T.toFinal, 5);
    else if (phase === 5) schedule(T.pauseAtFinal, 0); // loop

    return () => timer.current && clearTimeout(timer.current);
  }, [playing, phase, T]);

  const reset = () => {
    setPlaying(false);
    setPhase(0);
    setTimeout(() => setPlaying(true), 50);
  };

  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "#0e1420" }}>
        <Canvas camera={{ position: [10, 8, 16], fov: 55 }} shadows>
          <color attach="background" args={["#0e1420"]} />
          <hemisphereLight intensity={0.65} groundColor="#0e1420" />
          <directionalLight position={[8, 12, 6]} intensity={1.4} castShadow />

          <Suspense fallback={null}>
            {/* floor */}
            <gridHelper args={[90, 90, "#2a4162", "#2a4162"]} />
            <Plane args={[90, 90]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <meshStandardMaterial color="#122033" />
            </Plane>

            <PadsAndAnchors />
            <RouteLine />
            <Car phase={phase} />
          </Suspense>

          {/* keep orbit for manual look-around */}
          <OrbitControls enablePan={false} enableRotate={true} enableZoom={true} />
        </Canvas>
      </div>

      {/* HUD */}
      <div className="absolute left-4 top-4 z-20 space-y-3 p-4 rounded-xl border border-cyan-500 bg-[#0f172a]/90 text-white shadow-lg pointer-events-auto">
        <div className="font-semibold text-cyan-300 text-lg">Robotic Parking — Auto Workflow</div>
        <div className="text-sm opacity-85">
          Parked → <b>QR</b> → <b>Service</b> → <b>Wash</b> → <b>Payment</b> → <b>Final</b> (loops)
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPlaying((v) => !v)}
            className="px-3 py-1.5 rounded bg-cyan-600 hover:bg-cyan-700 transition"
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            onClick={reset}
            className="px-3 py-1.5 rounded bg-zinc-700 hover:bg-zinc-800 transition"
          >
            Reset
          </button>
          <button
            onClick={() => navigate("/parkingLayoutNew")}
            className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 transition"
          >
            Open 2D
          </button>
        </div>
        <div className="text-xs opacity-75">
          Phase: {phase} {["(Parked)", "(QR)", "(Service)", "(Wash)", "(Payment)", "(Final)"][phase]}
        </div>
      </div>

      {/* small toast when reaching final */}
      {phase === 5 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 bg-[#0f172a]/95 border border-emerald-400 text-emerald-200 px-4 py-2 rounded-lg shadow-lg">
          🚗 Service completed. Please grab your car.
        </div>
      )}
    </>
  );
}