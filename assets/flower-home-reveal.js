const ease = amount => {
  const t = Math.max(0, Math.min(1, amount));
  return t * t * (3 - 2 * t);
};

export function withFlowerReveal(rig, host) {
  const svg = host.querySelector('svg');
  const motion = svg.querySelector('[data-part="motion"]');
  const flipper = motion.querySelector('[data-part="right-flipper"]');
  let reveal;
  return { render(pose, ...args) {
    rig.render(pose, ...args);
    const time = pose.flowerRevealTime;
    if (time == null || time < 240 || time >= 2240) {
      reveal?.setAttribute('visibility', 'hidden');
      return;
    }
    if (!reveal) {
      const original = motion.querySelector('[data-flower-fit]');
      const sprig = original.cloneNode(true);
      sprig.removeAttribute('data-flower-fit');
      sprig.removeAttribute('transform');
      flipper.before(sprig);
      const box = sprig.getBBox();
      const scale = Math.min(245 / box.height, 240 / box.width);
      const stem = document.createElementNS(svg.namespaceURI, 'path');
      stem.setAttribute('d', 'M0 0Q8 -45 25 -91');
      stem.setAttribute('fill', 'none');
      stem.setAttribute('stroke', '#617e55');
      stem.setAttribute('stroke-width', '9');
      stem.setAttribute('stroke-linecap', 'round');
      reveal = document.createElementNS(svg.namespaceURI, 'g');
      reveal.setAttribute('pointer-events', 'none');
      reveal.dataset.flowerReveal = '';
      sprig.before(reveal);
      reveal.append(stem, sprig);
      sprig.setAttribute('transform', `translate(31 -104) scale(${scale}) translate(${-(box.x + box.width / 2)} ${-(box.y + box.height * .68)})`);
    }
    const reach = ease((time - 330) / 730);
    const tuck = ease((time - 1700) / 540);
    const show = reach * (1 - tuck);
    // The visible stem meets the existing flipper. The body covers the bloom
    // while it is tucked behind the back at either end of the movement.
    const rotation = pose.right * Math.PI / 180;
    const handX = 965 + 86 * Math.cos(rotation) - 62 * Math.sin(rotation);
    const handY = 785 + 86 * Math.sin(rotation) + 62 * Math.cos(rotation) + (pose.rightY || 0);
    const x = 818 + (handX - 818) * show;
    const y = 814 + (handY - 814) * show;
    reveal.setAttribute('visibility', 'visible');
    reveal.setAttribute('transform', `translate(${x} ${y}) rotate(${-28 + 40 * show})`);
  } };
}
