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
    // Moon Ink, sampled at equal heights from the approved OKLab curve.
    coat: [
      '#100f19', '#13121c', '#16141f', '#191722', '#1c1a26', '#201e29', '#23212d', '#272531',
      '#2b2935', '#2f2d3a', '#34313e', '#383543', '#3d3a48', '#423f4d', '#474452', '#4c4957',
      '#524e5d', '#575462', '#5d5968', '#635f6e', '#696574', '#6f6b7a', '#757180', '#7c7886',
      '#827e8c', '#898592', '#908b98', '#97929e', '#9e99a4', '#a5a0aa', '#aca7b1', '#b3aeb7',
      '#bab5bd'
    ],
    rim: '#e6d9ec',
    petal: ['#ffafa4', '#ff263b', '#c10a3d']
  }
}

export function coatStops(coat) {
  return coat.map((c,i) => `<stop offset="${i/(coat.length-1)}" stop-color="${c}"/>`).join('')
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
  const gradient = svg.querySelector('#' + uid + (icon ? '-color' : '-coat-gradient'))
  gradient.innerHTML = coatStops(coat)
  if (icon) {
    // Keep the black pupil protection inside the whites at the inner corners.
    for (const eye of svg.querySelectorAll('mask ellipse')) {
      eye.setAttribute('rx', 31)
      eye.setAttribute('ry', 35)
    }
  } else {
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
    for (const curve of svg.querySelectorAll('[stroke="#ce3b54"]')) {
      curve.setAttribute('stroke', '#ff6571')
      curve.setAttribute('stroke-width', icon ? '4.6' : '3.6')
    }
  }
}
