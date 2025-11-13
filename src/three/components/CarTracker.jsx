// src/three/components/CarTracker.jsx
import * as THREE from "three";
import { loadCarModel } from "../loaders/loadCarModel.js";
import { makeCurveForRoute } from "../utils/pathHelpers.js";

export default function CarTracker(scene, route, opts = {}) {
  const curve = makeCurveForRoute(route);
  const speed = opts.speed ?? 1;
  const facingFixDeg = opts.facingFixDeg ?? 0;
  const scale = opts.scale ?? 0.6;
  const modelUrl = opts.modelUrl ?? "/RedCar.glb";

  const carGroup = new THREE.Group();
  scene.add(carGroup);

  // Load GLB (async)
  loadCarModel(modelUrl).then((gltf) => {
    const model = gltf.scene || gltf.scenes?.[0];
    model.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    model.scale.setScalar(scale);
    // If the car faces -Z, fix by 180deg around Y
    model.rotation.y = THREE.MathUtils.degToRad(facingFixDeg);
    carGroup.add(model);
  });

  const lastPos = new THREE.Vector3();

  const update = (t) => {
    const u = ((t * speed) % 1 + 1) % 1; // 0..1
    const pos = curve.getPointAt(u);
    const tan = curve.getTangentAt(u);
    carGroup.position.set(pos.x, pos.y + 0.02, pos.z);
    lastPos.copy(pos);
    const lookTarget = pos.clone().add(tan);
    carGroup.lookAt(lookTarget);
  };

  return {
    update,
    getPosition: () => lastPos.clone(),
  };
}