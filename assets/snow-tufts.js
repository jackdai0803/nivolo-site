// The face is tilted relative to the rig. These are the two independently fitted
// corners from Classic's B study. Use the same art coordinates in every pose.
const left = 'M-307 -63 C-278 -93 -282 -115 -279 -130 C-276 -148 -265 -148 -247 -136 C-243 -133 -240 -134 -241 -140 C-243 -163 -234 -175 -218 -164 C-194 -146 -187 -137 -151 -132 L-183 -105 Z'
const right = 'M256 -74 C234 -100 236 -115 232 -128 C227 -146 219 -147 205 -138 C200 -135 199 -137 199 -142 C199 -162 190 -173 177 -165 C157 -151 149 -143 118 -137 L155 -106 Z'
const corners = 'M-370 -230H-81V-103H-161Q-254 -103 -266 -39H-370Z M300 -230H84V-103H161Q254 -103 266 -39H300Z'

export function snowTufts(key, look, options = {}) {
  // Low headwear leaves only the outside feather visible.
  const crown = ['anubis','apollo','champion','hades','horus','kraken','medusa','poseidon','zeus']
  const low = ['astronaut','dragon-king','monkey-king','phoenix','pirate-captain','sunsplash','maplewood']
  const cap = ['hearthside','sproutling','sleepy']
  const close = low.includes(look) || cap.includes(look)
  const fit = close ? 'translate(0 -51) scale(.86 .60)'
    : crown.includes(look) ? 'translate(0 -30) scale(.94 .72)' : ''
  const hideRight = [...cap, 'champion','sunsplash','maplewood'].includes(look)
  const { fill='#fdfdfd' } = options
  const clip = key + '-corners'
  const paths = left + (hideRight ? '' : right)
  return `<defs><clipPath id="${clip}"><path d="${corners}"/></clipPath></defs>
    <g data-snow-tufts="${look}" transform="translate(644 557.5) rotate(-16.7)" clip-path="url(#${clip})">
      <path fill="${fill}" transform="${fit}" d="${paths}"/>
    </g>`
}

export const palettes = {
  camellia: {
    coat: ['#71102a', '#ae2823', '#f97b43'],
    rim: '#ffbd83',
    camellia: ['#ffd2a6', '#ff553b', '#a50f29'],
    'camellia-inner': ['#ffecae', '#ff8658', '#f23922'],
    leaf: ['#7bc99e', '#118162', '#063431']
  },
  'tree-peony': {
    coat: ['#301759', '#601461', '#c73287'],
    rim: '#edacf9',
    petal: ['#ffb9e7', '#f42391', '#820657']
  },
  magnolia: {
    coat: ['#4e397c', '#9077c1', '#e9d7ff'],
    rim: '#f5e8ff',
    petal: ['#fffefd', '#fff2e4', '#bc96c5']
  },
  'spider-lily': {
    coat: ['#131938', '#202568', '#493693'],
    rim: '#9bb7ff',
    petal: ['#ffafa4', '#ff263b', '#c10a3d']
  }
}

function paint(svg, uid, name, colours) {
  const gradient = svg.querySelector('#' + uid + '-' + name)
  for (const [i, stop] of [...gradient.children].entries()) stop.setAttribute('stop-color', colours[i])
}

function lightEdge(svg, uid, colour) {
  // Light the outside contour only, before the rig separates the flippers.
  const art = svg.querySelector('#' + uid + '-art')
  const wrap = document.createElementNS(svg.namespaceURI, 'g')
  wrap.id = art.id
  art.removeAttribute('id')
  art.replaceWith(wrap)
  wrap.append(art)
  wrap.setAttribute('filter', `url(#${uid}-light)`)
  svg.querySelector('defs').insertAdjacentHTML('beforeend', `
    <filter id="${uid}-light" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="21" result="soft"/>
      <feComposite in="SourceAlpha" in2="soft" operator="out" result="edge"/>
      <feFlood flood-color="${colour}" result="light"/>
      <feComposite in="light" in2="edge" operator="in" result="rim"/>
      <feComposite in="rim" in2="SourceGraphic" operator="atop"/>
    </filter>`)
}

export function styleFlower(svg, uid, id, icon=false) {
  const { coat, rim, ...petals } = palettes[id]
  if (icon) {
    paint(svg, uid, 'color', coat)
    // Keep the black pupil protection inside the whites at the inner corners.
    for (const eye of svg.querySelectorAll('mask ellipse')) {
      eye.setAttribute('rx', 31)
      eye.setAttribute('ry', 35)
    }
  } else {
    paint(svg, uid, 'coat-gradient', coat)
    lightEdge(svg, uid, rim)
  }
  for (const [name, colours] of Object.entries(petals)) paint(svg, uid, name, colours)

  if (id === 'camellia') {
    // Fan the evergreen leaves out from the smaller coral rosette.
    if (icon) {
      const spray = svg.lastElementChild
      spray.children[0].setAttribute('transform', 'translate(214 77) rotate(-54) scale(.98)')
      spray.children[1].setAttribute('transform', 'translate(227 76) rotate(22) scale(1.09)')
      spray.children[2].setAttribute('transform', 'translate(224 65) rotate(5) scale(.31)')
    } else {
      const spray = svg.querySelector('[data-flower-fit]')
      spray.children[0].setAttribute('transform', 'translate(-21 7) rotate(-63) scale(1.1)')
      spray.children[1].setAttribute('transform', 'translate(22 3) rotate(36) scale(.99)')
      spray.children[3].setAttribute('transform', 'rotate(8) scale(.92)')
    }
  }
  if (id === 'tree-peony' && !icon) {
    svg.querySelector('[data-flower-fit]').setAttribute('transform', 'translate(822 289) rotate(-12) scale(1.48)')
  }
  if (id === 'spider-lily') {
    // Keep the red reflection low, clear of the blue flippers.
    const gradient = svg.querySelector('#' + uid + (icon ? '-color' : '-coat-gradient'))
    gradient.lastElementChild.setAttribute('offset', '.79')
    gradient.insertAdjacentHTML('beforeend', '<stop offset="1" stop-color="#ed3d55"/>')
    for (const curve of svg.querySelectorAll('[stroke="#ce3b54"]')) {
      curve.setAttribute('stroke', '#ff6571')
      curve.setAttribute('stroke-width', icon ? '4.6' : '3.6')
    }
  }
}
