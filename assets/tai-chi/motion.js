// Let the coat change finish before the turn lifts off.
export function taiChiHomeMotion(ms) {
  const ease = (start, end) => {
    const p = Math.max(0, Math.min(1, (ms - start) / (end - start)));
    return p * p * (3 - 2 * p);
  };
  const turn = ease(900, 2050);
  return { ink: ease(180, 800), rotation: 360 * turn, lift: -0.045 * Math.sin(Math.PI * turn) };
}
