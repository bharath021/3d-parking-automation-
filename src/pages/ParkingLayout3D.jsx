/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from "react";
import Scene3D from "../three/components/Scene3D.jsx";
import ParkingLayout from "../three/components/ParkingLayout.jsx";
import CarTracker from "../three/components/CarTracker.jsx";
import {
  buildFullRoute,
  STAGES,
  getSlotById,
} from "../three/utils/pathHelpers.js";
import slots from "../three/data/slots.json";

export default function Tracking3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1) Setup scene, camera, lights
    const sceneApi = Scene3D(containerRef.current, {
      bg: 0x060a12, // darker blueprint background
      grid: true,
      ambient: 0x88aacc,
    });

    // 2) Build parking lot layout
    ParkingLayout(sceneApi.scene, { slots, stages: STAGES });

    // 3) Target slot: fallback if C11 doesn’t exist
    const targetSlot = getSlotById(slots, "C11") ?? slots[0];

    // 4) Full route (Entry → Service → Wash → Payment → Parking → Exit)
    const route = buildFullRoute(targetSlot);

    // 5) Add car model that follows the route
    const { update: updateCar } = CarTracker(sceneApi.scene, route, {
      modelUrl: "/RedCar.glb",
      facingFixDeg: 180,
      scale: 0.65,
    });

    // 6) Hook into render loop
    sceneApi.onTick((elapsed) => {
      const u = (elapsed * 0.04) % 1; // 0..1 looping smoothly
      updateCar(u);
    });

    // cleanup
    return () => sceneApi.dispose();
  }, []);

  return (
    <div className="h-[calc(100vh-0px)] w-full relative">
      {/* Canvas host */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* HUD Overlay */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl 
                      border border-cyan-400/30 bg-[#0d1628]/60 text-cyan-100 
                      tracking-widest shadow-md">
        3D TRACKING — ENTRY → SERVICE → WASH → PAYMENT → PARKING SLOT C11 → EXIT
      </div>
    </div>
  );
}