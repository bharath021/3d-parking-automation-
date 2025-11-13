// src/three/components/ParkingLayout.jsx
import * as THREE from "three";
import { STAGES, makeLabelSprite } from "../utils/pathHelpers.js";

const PAD_COLOR = 0x213248;   // pads color
const SLOT_COLOR = 0x172433;  // slots color
const ROAD_COLOR = 0x0f1a27;

function tile({ x, y = 0, z, w = 3, d = 2, h = 0.12, color = 0x233044 }) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 1 })
  );
  mesh.position.set(x, y + h / 2, z);
  mesh.receiveShadow = true;
  return mesh;
}

export default function ParkingLayout(scene, { slots, stages }) {
  // Large base (shadow catcher feel)
  const base = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 60),
    new THREE.MeshStandardMaterial({ color: 0x0b121c })
  );
  base.rotation.x = -Math.PI / 2;
  base.position.y = 0.0005;
  base.receiveShadow = true;
  scene.add(base);

  // Roads (entry → central → exit)
  const entryRoad = tile({ x: STAGES.Entry.x - 10, z: STAGES.Entry.z, w: 20, d: 4, color: ROAD_COLOR });
  const centralRoad = tile({ x: 0, z: 0, w: 34, d: 4, color: ROAD_COLOR });
  const exitRoad  = tile({ x: STAGES.Exit.x + 10, z: STAGES.Exit.z, w: 20, d: 4, color: ROAD_COLOR });
  scene.add(entryRoad, centralRoad, exitRoad);

  // Service path spur
  const spur = tile({ x: STAGES.B.x, z: STAGES.B.z + 3.2, w: 3, d: 6.4, color: ROAD_COLOR });
  scene.add(spur);

  // Pads: A(service) B(wash) C(payment)
  const svc = tile({ x: STAGES.A.x, z: STAGES.A.z, w: 6, d: 5, color: PAD_COLOR });
  const wash = tile({ x: STAGES.B.x, z: STAGES.B.z, w: 4, d: 3, color: PAD_COLOR });
  const pay = tile({ x: STAGES.C.x, z: STAGES.C.z, w: 4, d: 3, color: PAD_COLOR });
  scene.add(svc, wash, pay);

  // Labels on pads
  const L1 = makeLabelSprite("SERVICE");
  L1.position.set(svc.position.x, 0.5, svc.position.z);
  const L2 = makeLabelSprite("CAR WASH");
  L2.position.set(wash.position.x, 0.5, wash.position.z);
  const L3 = makeLabelSprite("PAYMENT");
  L3.position.set(pay.position.x, 0.5, pay.position.z);
  scene.add(L1, L2, L3);

  // Slot tiles with labels (C1.. etc.)
  slots.forEach((s) => {
    const t = tile({ x: s.x, z: s.z, w: 2.4, d: 1.6, color: SLOT_COLOR });
    scene.add(t);
    const lab = makeLabelSprite(s.id, 1.6, 0.42);
    lab.position.set(s.x, 0.45, s.z);
    scene.add(lab);
  });

  // Entry/Exit labels
  const entryLabel = makeLabelSprite("ENTRY");
  entryLabel.position.set(STAGES.Entry.x - 10, 0.5, STAGES.Entry.z);
  const exitLabel = makeLabelSprite("EXIT");
  exitLabel.position.set(STAGES.Exit.x + 10, 0.5, STAGES.Exit.z);
  scene.add(entryLabel, exitLabel);
}