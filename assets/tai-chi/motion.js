// Pick once for each visit. Every Tai Chi rig reads the same coat.
export let taiChiInk = Number(Math.random() < 0.5);
export function chooseTaiChiCoat() {
  taiChiInk = Number(Math.random() < 0.5);
}

export function taiChiForeheadDot(fill) {
  return `<circle cx="576" cy="360" r="33" fill="${fill}"/>`;
}
