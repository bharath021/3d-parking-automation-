// src/three/components/CarModel.jsx
import React, { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

/**
 * Loads /RedCar.glb from the public/ folder and renders it.
 * - Tweak "scale" or "rotation" below if your model looks too big/small.
 */
export default function CarModel({ castShadow = true, receiveShadow = false, ...props }) {
  // If your file is public/RedCar.glb, the correct runtime URL is "/RedCar.glb"
  const { scene } = useGLTF("/RedCar.glb");

  // Optional: ensure shadows are enabled on all meshes in the model
  useMemo(() => {
    scene.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = castShadow;
        o.receiveShadow = receiveShadow;
      }
    });
  }, [scene, castShadow, receiveShadow]);

  return (
    <primitive
      object={scene}
      // Adjust these two to fit your pads
      scale={0.6}               // ↓ try 0.4..1.2 depending on your GLB size
      rotation={[0, Math.PI, 0]} // face “forward”
      {...props}
    />
  );
}

useGLTF.preload("/RedCar.glb");