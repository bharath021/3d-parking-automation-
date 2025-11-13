// src/three/utils/pathHelpers.js
import * as THREE from "three";

/**
 * Anchors for the main flow of the parking system
 * Entry → Service → Wash → Payment → Exit
 */
export const STAGES = {
  ENTRY:   new THREE.Vector3(-16, 0, 0),
  SERVICE: new THREE.Vector3(-5, 0, 0),
  WASH:    new THREE.Vector3(0, 0, -2.6),
  PAYMENT: new THREE.Vector3(4.5, 0, 0),
  CENTRAL: new THREE.Vector3(0, 0, 0),
  EXIT:    new THREE.Vector3(16, 0, 0),
};

/**
 * Utility: make a crisp text label as a sprite in 3D space.
 */
export function makeLabelSprite(text, sx = 2.2, sy = 0.55) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;

  const ctx = canvas.getContext("2d");
  ctx.font = "28px sans-serif";
  ctx.fillStyle = "#e6edf3";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;

  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(sx, sy, 1);

  return sprite;
}

/**
 * Utility: safely find a slot by its ID.
 */
export function getSlotById(allSlots, id) {
  return allSlots.find((s) => s.id === id);
}

/**
 * Build the complete route waypoints from:
 * Entry → Central → Service → Wash → Payment → targetSlot → Exit
 */
export function buildFullRoute(targetSlot) {
  if (!targetSlot) return [];

  return [
    STAGES.ENTRY.clone(),
    new THREE.Vector3(-10, 0, 0),
    STAGES.CENTRAL.clone(),
    STAGES.SERVICE.clone(),
    STAGES.WASH.clone(),
    STAGES.PAYMENT.clone(),
    new THREE.Vector3(8, 0, 0), // forward after payment
    // Approach and park in slot
    new THREE.Vector3(targetSlot.x - 1.2, 0, targetSlot.z),
    new THREE.Vector3(targetSlot.x, 0, targetSlot.z),
    // Return to central then exit
    new THREE.Vector3(10, 0, 0),
    STAGES.EXIT.clone(),
  ];
}

/**
 * Convert waypoints to a smooth Catmull-Rom curve
 * (for animating cars along the path)
 */
export function makeCurveForRoute(waypoints) {
  if (!waypoints?.length) return null;
  const points = waypoints.map((v) => new THREE.Vector3(v.x, v.y, v.z));
  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.12);
}