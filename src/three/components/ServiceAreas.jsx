// src/three/components/ServiceAreas.jsx
import React from "react";

export default function ServiceAreas() {
  return (
    <group>
      {/* SLOT row (top). Put the SLOT anchor on whichever top pad you want */}
      <mesh position={[ -6, 0, -8 ]} receiveShadow>
        <boxGeometry args={[3, 0.2, 1.8]} />
        <meshStandardMaterial color="#0f1b2b" />
      </mesh>
      {/* anchor for parked slot */}
      <mesh name="WAYPOINT_SLOT" position={[ -6, 0.25, -8 ]} visible={false} />

      {/* SERVICE */}
      <mesh position={[ 0, 0, -2 ]} receiveShadow>
        <boxGeometry args={[5, 0.25, 3]} />
        <meshStandardMaterial color="#142233" />
      </mesh>
      <mesh name="WAYPOINT_SERVICE" position={[ 0, 0.25, -2 ]} visible={false} />

      {/* WASH */}
      <mesh position={[ 0, 0, -6 ]} receiveShadow>
        <boxGeometry args={[4, 0.25, 2.6]} />
        <meshStandardMaterial color="#142233" />
      </mesh>
      <mesh name="WAYPOINT_WASH" position={[ 0, 0.25, -6 ]} visible={false} />

      {/* PAYMENT */}
      <mesh position={[ 4, 0, -10 ]} receiveShadow>
        <boxGeometry args={[4, 0.25, 3]} />
        <meshStandardMaterial color="#142233" />
      </mesh>
      <mesh name="WAYPOINT_PAYMENT" position={[ 4, 0.25, -10 ]} visible={false} />

      {/* FINAL PARKING */}
      <mesh position={[ 10, 0, -10 ]} receiveShadow>
        <boxGeometry args={[8, 0.25, 6]} />
        <meshStandardMaterial color="#142233" />
      </mesh>
      <mesh name="WAYPOINT_FINAL" position={[ 10, 0.25, -10 ]} visible={false} />
    </group>
  );
}