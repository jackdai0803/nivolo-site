import { applyNivoRim } from './nivo-rim.js?v=nivo-rim-20261209';
import { applyPreparedNivoCoat } from './prepared-nivo-coat.js?v=porcelain-motion-20261124';

const porcelainCoat = new URL('./porcelain-coat.webp?v=feather-flick-20261129', import.meta.url).href;

export function withLightweightIdle(rig, host, appearance) {
  const svg = host.querySelector('svg');
  if (appearance === 'porcelain') applyPreparedNivoCoat(svg, porcelainCoat);
  // Spider Lily already has the silver edge from its Midnight flower artwork.
  if (appearance === 'spider-lily') return rig;
  if (appearance !== 'deepsea') {
    applyNivoRim(svg, appearance);
    return rig;
  }
  // Keep one rig and its halo visible. Move the host visually without
  // changing the artwork when Nivo starts or finishes a reaction.
  const { x, y, width, height } = svg.viewBox.baseVal;
  const layer = document.createElement('span');
  Object.assign(layer.style, {
    display: 'block', width: '100%', height: '100%', willChange: 'transform',
    transformOrigin: `${(635 - x) / width * 100}% ${(650 - y) / height * 100}%`,
  });
  svg.before(layer);
  layer.append(svg);
  Object.assign(svg.style, { display: 'block', width: '100%', height: '100%', overflow: 'visible' });
  return {
    render(pose) {
      const { x, y, rotate, sx, sy } = pose;
      layer.style.transform = `translate3d(${x / width * 100}%, ${y / height * 100}%, 0) rotate(${rotate}deg) scale(${sx}, ${sy})`;
      rig.render({ ...pose, x: 0, y: 0, rotate: 0, sx: 1, sy: 1 });
    },
  };
}
