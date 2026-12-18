// Work in the 256 pt icon's eye line. The tilt and scale below put the same
// frames on Classic's (489,604) and (799,511) pupils in the 1254 pt coat.
const faceFit = 'translate(644 557.5) rotate(-16.7) scale(2.67) translate(-128 -120)'
const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`

function pencil(body) {
  // Pass the cedar tip under the upper-left hinge.
  return `<g transform="${body?'translate(-2 109) rotate(22) scale(1.12)':'translate(12 110) rotate(21)'}">
    <g data-pencil="">
      <path fill="#0c2e72" opacity=".28" d="M-9 -75 Q-9 -80 -3 -80 H3 Q10 -80 10 -74 L10 -4 1 19 -9 -4Z" transform="translate(-2 3)"/>
      <rect x="-9" y="-82" width="18" height="23" rx="5" fill="#ff8178"/>
      <path d="M-9 -62 H9 V-5 L0 16 -9 -5Z" fill="#ec9018"/>
      <path d="M-9 -62 H3 V-4 H-9Z" fill="#ffce3f"/>
      ${line('M-5 -55 V-13','#fff199',2.5)}
      <path d="M-9 -5 Q-6 -10 -3 -5 Q0 -10 3 -5 Q6 -10 9 -5 L0 16Z" fill="#ffdfaa"/>
      <path d="M-3.6 8 Q0 6 3.6 8 L0 16Z" fill="#213459"/>
      <rect x="-9.7" y="-70" width="19.4" height="10" rx="2" fill="#9dd6f7"/>
      ${line('M-8 -68 H8','#f4ffff',3)}
      ${line('M-5 -77 H0','#ffc4b9',2.7)}
    </g>
  </g>`
}

// The pencil sits *under* the hinge, so it can rock as Nivo nods.
export function focusedArt({body = false, id = 'focused', part = 'both'} = {}) {
  const arms = body ? 'M-13 102 Q-3 110 21 110 M234 110 L242 117' : 'M0 101 L21 110 M235 110 L256 101'
  const bridge = 'M110 113 Q128 98 146 113'
  const frames = `
    <defs>
      <linearGradient id="${id}-metal" x1="0" y1="70" x2="0" y2="169" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffde70"/>
        <stop offset=".48" stop-color="#ffad29"/>
        <stop offset="1" stop-color="#f68d25"/>
      </linearGradient>
      <g id="${id}-lens" fill="none">
        <circle cx="65" cy="118" r="45.5"/><circle cx="191" cy="118" r="45.5"/>
      </g>
    </defs>
    ${line(arms, '#ad5419', 9)}${line(arms, '#ed9630', 6)}
    ${line(bridge, '#ad5419', 10)}${line(bridge, '#ffc146', 6)}
    <use href="#${id}-lens" y="2.4" stroke="#16336a" stroke-opacity=".14" stroke-width="11.5"/>
    <use href="#${id}-lens" stroke="#ad5419" stroke-width="10.5"/>
    <use href="#${id}-lens" y="-.7" stroke="url(#${id}-metal)" stroke-width="7.5"/>
    ${line('M25 98 Q37 73 65 72 M151 98 Q163 73 191 72','#ffe59a',3.2)}`
  return `<g data-fit="pencil" transform="${body?faceFit:''}" stroke-linecap="round" stroke-linejoin="round">
    ${part==='frames' ? '' : pencil(body)}
    ${part==='pencil' ? '' : frames}
  </g>`
}
// The same blue fades used in design/focused-looks/review.css. Express
// them in the output's aspect ratio so the splash matches the icon.
export function focusedSky(night, width, height) {
  const angle = (night ? 15 : 7) * Math.PI / 180
  const dx = Math.sin(angle), dy = Math.cos(angle)
  const radius = (width * dx + height * dy) / 2
  const x = width / 2 - dx * radius, y = height / 2 - dy * radius
  const stops = night ? [[0,'#08173d'], [.63,'#05296d'], [1,'#0845ae']] : [[.01,'#002572'], [.57,'#0149be'], [.98,'#006bf6']]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${width-x}" y2="${height-y}">
      ${stops.map(([offset,c])=>`<stop offset="${offset}" stop-color="${c}"/>`).join('')}
    </linearGradient>
    <rect width="100%" height="100%" fill="url(#sky)"/>
    ${night ? `<radialGradient id="glow" cx="0" cy="0" r="1" gradientTransform="translate(.23 .07) scale(1.089 1.315)">
      <stop stop-color="#284a96"/><stop offset=".49" stop-color="#284a96" stop-opacity="0"/>
    </radialGradient><rect width="100%" height="100%" fill="url(#glow)"/>` : ''}
  </svg>`
}

// One clock for the native motion samples and the live website rig.
export function focusedGesture(time) {
  const ease = (a, b) => {
    const x = Math.max(0, Math.min(1, (time - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  const beat = (a, b, c, d) => ease(a, b) - ease(c, d);
  const study = beat(380, 880, 1660, 2210);
  const nod = beat(1880, 2120, 2170, 2490);
  const lift = beat(2220, 2470, 2490, 2940);
  const rock = 3 * beat(485, 800, 820, 1080) - 4 * beat(2000, 2170, 2180, 2350)
    + 3 * beat(2300, 2470, 2490, 2760);
  return {
    x: 14 * study, y: 11 * study + 23 * nod - 21 * lift,
    rotate: 12 * study + 5 * nod - 4 * lift,
    left: 12 * lift, right: -11 * lift, pencil: rock,
  };
}
