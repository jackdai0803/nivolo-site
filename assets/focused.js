// Native Focused wears the pencil behind the hinge. Both flippers stay in
// Classic's rig so the launch paddle can still move with the right flipper.
import { focusedArt, focusedGesture } from './focused-art.js?v=focused-pencil-20261217';
import { blinkAt } from './nivo-rig.js?v=feather-flick-20261129';

export function makeFocusedSkin(host, uid, createRig, midnight) {
  const coat = midnight ? './midnight-materials/focused-coat.webp' : './focused-coat.webp';
  const rig = createRig(host, new URL(coat + '?v=original-face-20261218', import.meta.url).href, uid, 'Nivo');
  const svg = host.querySelector('svg');
  svg.dataset.seriesSkin = 'focused';
  svg.querySelector('[data-part="motion"]').insertAdjacentHTML('beforeend', focusedArt({ body: true, id: uid }));
  const pencil = svg.querySelector('[data-pencil]');

  return { render(pose) {
    const active = pose.skinMotion && !pose.skinReacting && !pose.peek && !pose.happy;
    const time = active ? (pose.skinTimeMs || 0) % 4800 : 0;
    const gesture = focusedGesture(time);
    pencil.setAttribute('transform', `rotate(${gesture.pencil})`);
    rig.render({
      ...pose, steadyTail: true,
      x: pose.x + gesture.x,
      y: pose.y + gesture.y,
      rotate: pose.rotate + gesture.rotate,
      left: pose.left + gesture.left,
      right: pose.right + gesture.right,
      blink: Math.max(pose.blink, blinkAt(time - 1920)),
    });
  } };
}
