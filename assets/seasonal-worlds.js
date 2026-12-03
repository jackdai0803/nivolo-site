// Positions are sampled on the 180 × 390 painted Home canvas.
export const seasonalScenes = {
  hearthside: {
    snow: [82, 39],
    day: { smoke: [112, 55], roofSnow: [129, 68] },
    night: { lights: [[121, 77, 2.2]], stars: [72, 22] },
  },
  sproutling: {
    day: { petals: [31, 28, '#edbac3'], butterfly: [157, 97], mist: [77, 89, 23] },
    night: { fireflies: [144, 103], stars: [104, 29], mist: [76, 90, 23] },
  },
  sunsplash: {
    day: { birds: [64, 47, 133, 41], waves: [154, 93, 40], mist: [106, 80, 18] },
    night: { stars: [112, 23], waves: [151, 92, 38], mist: [114, 81, 19] },
  },
  maplewood: {
    petals: [61, 34, '#d68b59'],
    day: { beam: [115, 37, 11, 51], motes: [86, 88] },
    night: { lights: [[147, 81, 2.4]], moonGlow: [112, 39] },
  },
};

export function mountSeasonalWorldDetails(scene, { element, placed, loop, softGlow }) {
  if (scene.roofSnow) {
    const puff = element(placed(...scene.roofSnow), 'ellipse', { rx: 4, ry: 1.8, fill: '#fff7e9' });
    loop(puff, 'roof-snow', [{ opacity: 0 }, { opacity: 0, offset: .73 },
      { opacity: .77, transform: 'translate(3px,3px)', offset: .8 },
      { opacity: 0, transform: 'translate(10px,13px) scale(1.7,1)' }], 9400, .3);
  }
  if (scene.grass) {
    const blades = element(placed(...scene.grass), 'path', { d: 'M0 0q-2-6-5-8m7 8q0-5 4-8m-2 9q3-5 8-6', stroke: '#77944c', 'stroke-width': .6, fill: 'none' });
    loop(blades, 'grass', [{ transform: 'skewX(0deg)' }, { transform: 'skewX(20deg)' }, { transform: 'skewX(0deg)' }], 2800, .46);
  }
  if (scene.fabric) {
    const edge = element(placed(...scene.fabric), 'path', { d: 'M-14 1q10 2 19-1t17 0', stroke: '#f7dfbf', 'stroke-width': .65, opacity: 0, fill: 'none' });
    loop(edge, 'umbrella', [{ opacity: .12 }, { opacity: .52, transform: 'translateY(2px)' }, { opacity: .12 }], 4600, .15);
  }
  if (scene.moonGlow) {
    const glow = element(placed(...scene.moonGlow), 'circle', { r: 12, fill: softGlow('harvest-moon', '#fff4c4') });
    loop(glow, 'moon-halo', [{ opacity: .08 }, { opacity: .25 }, { opacity: .08 }], 6500, .32);
  }
}
