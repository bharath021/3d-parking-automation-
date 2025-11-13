// src/data/carHelpers.js
import cars from "./cars";

// add live tracking info without touching the original array shape
export const STATUS = {
  PARKED:  "parked",
  QR:      "qr",
  SERVICE: "service",
  WASH:    "wash",
  PAYMENT: "payment",
  FINAL:   "final",
};

export const STATUS_FLOW = [
  STATUS.PARKED,
  STATUS.QR,
  STATUS.SERVICE,
  STATUS.WASH,
  STATUS.PAYMENT,
  STATUS.FINAL,
];

export function nextStatus(current) {
  const i = STATUS_FLOW.indexOf(current);
  return STATUS_FLOW[Math.min(i + 1, STATUS_FLOW.length - 1)];
}

// Combine base cars with runtime tracking fields (eta, tech, etc.)
export function getTrackedCars() {
  // You can later hydrate from API. For now, some demo mapping:
  const demo = [
    STATUS.PARKED, STATUS.SERVICE, STATUS.WASH, STATUS.PAYMENT, STATUS.FINAL,
    STATUS.PARKED, STATUS.WASH, STATUS.SERVICE, STATUS.PAYMENT, STATUS.FINAL, STATUS.PARKED,
  ];
  const techs = ["Ravi K", "Neha P", "Aman T", "Divya M"];

  return cars.map((c, idx) => ({
    ...c,
    tracking: demo[idx % demo.length],
    etaMin: [25, 18, 12, 6, 0][idx % 5],
    tech: techs[idx % techs.length],
  }));
}

export function getCarByReg(reg) {
  // return the tracked version
  return getTrackedCars().find(c => c.reg === reg);
}

export function getCarsByPhase(phase) {
  return getTrackedCars().filter(c => c.tracking === phase);
}