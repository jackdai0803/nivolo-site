// Pick once for each visit. Every Tai Chi rig reads the same coat.
export let taiChiInk = Number(Math.random() < 0.5);
let selectedInk = null;
export const otherTaiChiCoat = ink => Number(ink < .5);

export function switchTaiChiCoat(visibleInk) {
  selectedInk = otherTaiChiCoat(selectedInk ?? visibleInk);
  return selectedInk;
}

export function chooseTaiChiCoat() {
  selectedInk = null;
  taiChiInk = Number(Math.random() < 0.5);
}

export function taiChiForeheadDot(fill) {
  return `<circle cx="576" cy="360" r="33" fill="${fill}"/>`;
}

const taiChiExchangeStart = 1380;
const taiChiExchangeDuration = 3450;
const taiChiExchangePeriod = taiChiExchangeDuration + 13000;
export const taiChiBlinkDelay = 900;
export const taiChiBlinkPeriod = 4600;
export const taiChiBlinkTime = elapsed => elapsed % taiChiBlinkPeriod - taiChiBlinkDelay;
const taiChiEase = progress => {
  const t = Math.max(0, Math.min(1, progress));
  return t * t * (3 - 2 * t);
};

export function taiChiExchangeAt(elapsed, startingInk = taiChiInk) {
  const time = Math.max(0, elapsed - taiChiExchangeStart);
  const turn = Math.floor(time / taiChiExchangePeriod);
  const progress = (time % taiChiExchangePeriod) / taiChiExchangeDuration;
  const fromInk = turn % 2 === 0 ? startingInk : 1 - startingInk;
  const exchange = taiChiEase((progress - .36) / .27);
  const opacity = .88 * taiChiEase(progress / .27) * (1 - taiChiEase((progress - .72) / .28));
  return {
    ink: fromInk + (1 - 2 * fromInk) * exchange,
    opacity,
    angle: (fromInk ? 1 : -1) * (26 - 180 * taiChiEase((progress - .09) / .71)),
    scale: .86 + .14 * taiChiEase(progress / .53),
  };
}

export function mountTaiChiEmblem(layer, centerX, centerY, radius) {
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('pointer-events', 'none');
  layer.dataset.taiChiEmblem = '';
  layer.innerHTML = `
    <circle r="98" fill="#f5ecda"/>
    <path d="M0-98A98 98 0 0 1 0 98A49 49 0 0 1 0 0A49 49 0 0 0 0-98Z" fill="#233239"/>
    <circle cy="-49" r="12" fill="#233239"/>
    <circle cy="49" r="12" fill="#f5ecda"/>
    <circle r="98" fill="none" stroke="#b3a379" stroke-width="2"/>
    <circle r="103" fill="none" stroke="#f6eed7" stroke-width="1" opacity=".65"/>`;
  return ({ opacity, angle, scale }) => {
    layer.setAttribute('opacity', opacity);
    if (opacity) layer.setAttribute('transform', `translate(${centerX} ${centerY}) rotate(${angle}) scale(${scale * radius / 98})`);
  };
}

export function withTaiChiCoat(rig, svg, uid, applyClassicCoat, getStartingInk = () => taiChiInk) {
  applyClassicCoat(svg, uid, ['#fffdf3', '#c8d2cf'], `${taiChiForeheadDot('#334144')}<g data-tai-chi-ink><rect width="1254" height="1254" fill="url(#${uid}-ink)"/>${taiChiForeheadDot('#f8f4e8')}</g>`);
  const gradient = svg.querySelector(`[id="${uid}-coat-gradient"]`).cloneNode(true);
  gradient.id = uid + '-ink';
  gradient.children[0].setAttribute('stop-color', '#30363a');
  gradient.children[1].setAttribute('stop-color', '#10191d');
  svg.querySelector('defs').append(gradient);
  const ink = svg.querySelector('[data-tai-chi-ink]');
  let drawEmblem;
  let lastInk;
  return { render(pose) {
    const startingInk = getStartingInk();
    const time = pose.taiChiTime;
    const exchange = taiChiExchangeAt(time ?? 0, startingInk);
    if (selectedInk !== null) exchange.ink = selectedInk;
    if (pose.hideTaiChiEmblem || selectedInk !== null) exchange.opacity = 0;
    if (!drawEmblem && exchange.opacity) {
      const layer = document.createElementNS(svg.namespaceURI, 'g');
      svg.querySelector('[data-part="motion"]').before(layer);
      drawEmblem = mountTaiChiEmblem(layer, 638, 570, 496);
    }
    drawEmblem?.(exchange);
    if (lastInk !== exchange.ink) {
      ink.setAttribute('opacity', exchange.ink);
      lastInk = exchange.ink;
    }
    rig.render(pose);
  } };
}
