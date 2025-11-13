import React from "react";
import { Text } from "@react-three/drei";

export default function ParkingSlot({ position=[0,0,0], label="F1-01" }) {
  return (
    <group position={position}>
      <mesh receiveShadow>
        <boxGeometry args={[3, 0.12, 3]} />
        <meshStandardMaterial color="#1b263b" />
      </mesh>
      <Text position={[0, 0.3, 0]} fontSize={0.25} color="#9edcff" anchorX="center" anchorY="middle">
        {label}
      </Text>
    </group>
  );
}