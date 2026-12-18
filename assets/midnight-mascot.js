import { palettes, styleFlower, snowTufts } from './snow-tufts.js?v=snow-tufts-20261217';
import { paints } from './midnight-paints.js';
import { materialKey } from './midnight-material-key.js';

export function hasPublishedLook(look) {
  return look.id === 'classic' || Object.hasOwn(paints, look.id);
}

export function applyMidnightMascot(layer, look) {
  const svg = layer.querySelector('svg');
  const body = svg?.querySelector('[data-part="body"]');
  // The eye assembly and accessories stay in front as the whole torso moves.
  if (body) {
    const key = svg.querySelector('[id$="-body-mask"]').id.slice(0, -10);
    body.insertAdjacentHTML('beforeend', snowTufts(key, look));
    if (Object.hasOwn(palettes, look) && svg.querySelector('[data-flower-fit]')) {
      styleFlower(svg, key, look);
      return;
    }
  }
  const paint = paints[look];
  if (!paint) return;
  for (const element of layer.querySelectorAll('[fill], [stroke], [stop-color], [flood-color]')) {
    if (element.closest('mask, clipPath')) continue;
    for (const key of ['fill', 'stroke', 'stop-color', 'flood-color']) {
      const original = element.getAttribute(key)?.toLowerCase();
      const color = paint.colors[original];
      if (color) element.setAttribute(key, color);
    }
  }
  if (look === 'focused') {
    const notebook = layer.querySelector('[data-accessory="focus-notebook"]');
    const inks = ['#85471a', '#b65c16', '#d8964b', '#91501e', '#fff0c9'];
    notebook?.querySelectorAll('[data-back-cover] > rect, [data-back-cover] > path').forEach((path, index) => {
      if (inks[index]) path.setAttribute(path.hasAttribute('stroke') ? 'stroke' : 'fill', inks[index]);
    });
  }
  if (!Object.keys(paint.images).length) return;
  function replaceImage() {
    for (const image of layer.querySelectorAll('image[href]')) {
      if (image.closest('mask, clipPath')) continue;
      const file = paint.images[materialKey(image.getAttribute('href'))];
      if (file) {
        image.setAttribute('href', new URL('./midnight-materials/'+file, import.meta.url).href);
        return true;
      }
    }
    return false;
  }
  if (replaceImage()) return;
  // The rig decodes the painted coat asynchronously after mounting the SVG.
  const observer = new MutationObserver(() => {
    if (replaceImage()) observer.disconnect();
  });
  observer.observe(layer, { subtree:true, childList:true, attributes:true, attributeFilter:['href'] });
}
