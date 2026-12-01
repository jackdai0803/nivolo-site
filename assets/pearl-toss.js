// Move the single fitted shell from flipper to flipper in the torso's space.
// Read the rig's local transform list, so the catch follows the actual wrist.
function grip(flipper, x, y) {
  let matrix = new DOMMatrix();
  for (const item of flipper.transform.baseVal) matrix = matrix.multiply(item.matrix);
  return {
    x: matrix.a * x + matrix.c * y + matrix.e,
    y: matrix.b * x + matrix.d * y + matrix.f,
    angle: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
  };
}

export function withPearlToss(rig, host) {
  const shell = host.querySelector('[data-accessory="pearl-seashell"]');
  const socket = shell.parentNode;
  const seated = shell.getAttribute('transform');
  const motion = host.querySelector('[data-part="motion"]');
  const left = motion.querySelector('[data-part="left-flipper"]');
  const right = motion.querySelector('[data-part="right-flipper"]');
  const eyes = [...motion.querySelectorAll('[data-part="left-eye"] use, [data-part="right-eye"] use')];
  let playing = false;
  return { render(pose, ...args) {
    const t = pose.shellTime;
    const active = t >= 480 && t <= 4000;
    if (!active) {
      if (playing) {
        socket.append(shell);
        shell.setAttribute('transform', seated);
        for (const eye of eyes) eye.removeAttribute('transform');
        playing = false;
      }
      rig.render(pose, ...args);
      return;
    }
    const attention = Math.min(1, (t - 480) / 200, (4000 - t) / 330);
    rig.render({ ...pose, blink: pose.blink * (1 - attention) }, ...args);
    if (!playing) { motion.append(shell); playing = true; }
    const a = grip(right, 1060, 815);
    const b = grip(left, 213, 842);
    const returning = t >= 2630;
    const progress = Math.max(0, Math.min(1, returning ? (t - 2630) / 1040 : (t - 680) / 1120));
    const arc = 4 * progress * (1 - progress);
    const across = returning ? 1 - progress : progress;
    const x = a.x + (b.x - a.x) * across;
    const y = a.y + (b.y - a.y) * across - (returning ? 575 : 655) * arc;
    const angle = (a.angle + 12) * (1 - across) + (b.angle - 12) * across + (returning ? 21 : -24) * arc;
    shell.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`);
    for (const eye of eyes) eye.setAttribute('transform', `translate(${(1 - across * 2) * 13 * attention} ${(5 - arc * 20) * attention})`);
  } };
}
