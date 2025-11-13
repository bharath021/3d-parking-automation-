// src/three/components/WorkflowPath.jsx
import React, { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";

export default function WorkflowPath({ visible = true }) {
  const { scene } = useThree();
  const get = (n, f) => scene.getObjectByName(n)?.position ?? f;

  const pts = useMemo(() => {
    const P = (n, f) => {
      const p = get(n, f);
      return [p.x, 0.03, p.z];
    };
    return [
      P("WAYPOINT_SLOT",    { x: -6, z: -8 }),
      P("WAYPOINT_SERVICE", { x:  0, z: -2 }),
      P("WAYPOINT_WASH",    { x:  0, z: -6 }),
      P("WAYPOINT_PAYMENT", { x:  4, z: -10 }),
      P("WAYPOINT_FINAL",   { x: 10, z: -10 }),
    ];
  }, [scene]);

  return (
    <group visible={visible}>
      <Line
        points={pts}
        color="#b7f9ff"
        lineWidth={3}
        transparent
        opacity={0.9}
      />
    </group>
  );
}