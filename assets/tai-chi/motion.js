// Pick once for each visit. Every Tai Chi rig reads the same coat.
export let taiChiInk = Number(Math.random() < 0.5);
export function chooseTaiChiCoat() {
  taiChiInk = Number(Math.random() < 0.5);
}

export function taiChiForeheadDot(fill) {
  return `<circle cx="576" cy="360" r="33" fill="${fill}"/>`;
}

export function taiChiHomeMotion(ms) {
  const p = Math.max(0, Math.min(1, (ms - 900) / 1150));
  const turn = p * p * (3 - 2 * p);
  return { ink: taiChiInk, rotation: 360 * turn, lift: -0.045 * Math.sin(Math.PI * turn) };
}
