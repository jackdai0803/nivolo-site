// The pose sheet contains just the small moving cutouts, in original painting pixels.
// The export script uses this same layout. Transparent padding allows each cutout to bend.
export const covePoses = {};
let nextRow = 0;
for (const [key, x, y, w, h, pad, count] of [
  ['shine', 0, 776, 131, 84, 3, 64], ['smoke', 133, 776, 58, 72, 10, 80],
  ['flag', 193, 776, 50, 23, 5, 64], ['tern1', 245, 776, 112, 62, 16, 33],
  ['tern2', 359, 776, 78, 34, 16, 33], ['tern3', 439, 776, 72, 34, 16, 33],
]) {
  const width = w + 2 * pad, height = h + 2 * pad, columns = Math.floor(1024 / width);
  covePoses[key] = { x, y, w, h, pad, count, width, height, columns, top: nextRow };
  nextRow += Math.ceil(count / columns) * height;
}
let loading;
function loadArt() {
  return loading ||= Promise.all([
    new URL('./cove/day.webp', import.meta.url).href,
    new URL('./cove/poses.webp', import.meta.url).href,
  ].map(async url => {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  })).catch(error => { loading = undefined; throw error; });
}
export function mountClassicCove(svg) {
  const box = document.createElement('div');
  box.dataset.paintedDetail = 'cove';
  box.style.cssText = svg.style.cssText;
  svg.before(box);
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = Math.round(774 * 640 / 852);
  canvas.style.cssText = 'display:block;width:100%;height:41.9285%;position:absolute;inset:0 auto auto 0';
  box.append(canvas);
  const c = canvas.getContext('2d');
  c.scale(canvas.width / 852, canvas.height / 774);
  const TAU = 2 * Math.PI,
    period = 16,
    sin = Math.sin;
  let images,
    playing = false,
    dead = false,
    raf = 0,
    elapsed = 0,
    last = 0,
    pending = false;
  function ellipse(x, y, rx, ry, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.fill();
  }
  function shape(path, color) {
    c.fillStyle = color;
    c.fill(new Path2D(path));
  }
  function wake(x, y, u, r) {
    if (u <= 0 || u >= 1) return;
    c.save();
    c.strokeStyle = 'rgba(248,253,246,' + .82 * (1 - u) + ')';
    c.lineWidth = 2.5 * (1 - .55 * u);
    c.beginPath();
    c.ellipse(x, y, r * (.13 + u), 2 + u * 5, 0, .12, 2.98);
    c.stroke();
    c.beginPath();
    c.ellipse(x, y, r * (.13 + u), 2 + u * 5, 0, 3.34, 5.85);
    c.stroke();
    c.restore();
  }
  function waterDrops(x, y, time) {
    for (let j = 0; j < 6; j++) {
      let u = time / (.32 + .055 * (j % 3));
      if (u < 0 || u > 1) continue;
      let dx = (j % 2 ? 1 : -1) * (6 + 8 * (j % 3)) * u,
        dy = -(10 + 5 * (j % 3)) * 4 * u * (1 - u);
      c.save();
      c.translate(x + dx, y + dy);
      c.rotate((j % 2 ? 1 : -1) * .5);
      c.globalAlpha = 1 - u * .7;
      ellipse(0, 0, 1.5, 2.7, '#f7fcfa');
      c.restore();
    }
  }
  function fishJump(t) {
    const start = 2.3,
      dur = 1.16,
      x0 = 616,
      x1 = 715,
      y = 726,
      h = 58,
      u = (t - start) / dur;
    wake(x0, y, (t - start + .54) / .68, 15);
    wake(x0, y, (t - start) / 1.35, 30);
    waterDrops(x0, y, t - start);
    wake(x1, y, (t - start - dur) / 1.35, 38);
    waterDrops(x1, y, t - start - dur);
    if (u < -.08 || u > 1.08) return;
    const x = x0 + (x1 - x0) * u,
      cy = y - 4 * h * u * (1 - u);
    let tilt = Math.atan2(-4 * h * (1 - 2 * u), x1 - x0);
    c.save();
    c.beginPath();
    c.rect(560, 600, 220, 126);
    c.clip();
    c.translate(x, cy);
    c.rotate(tilt);
    c.save();
    c.translate(-15, 0);
    c.rotate(.19 * sin(u * TAU * 2));
    shape('M2 0 Q-4 -3 -12 -8 Q-11 -3 -9 0 Q-12 4 -12 7 Q-5 6 2 0Z', '#317e92');
    c.restore();
    shape('M-9 -4 Q-6 -11 -2 -10 L1 -6Z', '#478a9d');
    shape('M-17 0 Q-8 -8 4 -7 Q13 -7 19 -1 Q19 2 12 5 Q-2 10 -17 0Z', '#387d90');
    shape('M-15 1 Q0 4 17 0 Q15 6 4 7 Q-5 8 -15 1Z', '#f3b891');
    shape('M-3 2 Q2 4 6 3 Q2 9 -3 7Z', '#d39273');
    ellipse(13, -2, 1.4, 1.4, '#163b52');
    c.restore();
  }
  function snowSlip(t) {
    const start = 9.05;
    for (let j = 0; j < 11; j++) {
      const delay = [0, .09, .16, .24, .28, .3, .38, .48, .51, .61, .68][j],
        age = t - start - delay;
      const sx = 753 + (j % 5 - 2) * 2.2,
        sy = 529 - Math.abs(j % 5 - 2) * 2,
        land = 584 + j % 3 * 1.8,
        flight = .55 + .045 * (j % 4),
        drift = (j % 2 ? -1 : 1) * (3 + 1.5 * j);
      if (age < 0 || age > flight + .44) continue;
      const q = Math.min(1, age / flight),
        after = Math.max(0, age - flight) / .44;
      let x = sx + drift * q + drift * .35 * after,
        y = sy + (land - sy) * q * q - 4 * sin(Math.PI * after);
      c.save();
      c.globalAlpha = (1 - after) * Math.min(1, age / .07);
      c.translate(x, y);
      c.rotate(j * .73 + q * (j % 2 ? 1 : -1));
      c.scale(1 - after * .55, 1 - after * .55);
      const r = [3.8, 2.1, 2.6, 4.6, 1.7, 2.8][j % 6];
      c.scale(r, r);
      shape('M-1 -.2 Q-.8 -1 .1 -.84 Q1.1 -.6 1 .23 Q.56 .94 -.33 .76 Q-1 .51 -1 -.2Z', j % 3 ? '#eaf6f8' : '#c6e9f5');
      c.restore();
    }
  }
  function driftingIce(t) {
    const p = TAU * t / period;
    const x = 572 + 25 * sin(p - .45) + 7 * sin(2 * p + .6),
      y = 700 + 2.4 * sin(2 * p - .2);
    c.save();
    c.translate(x, y);
    c.rotate(.038 * sin(2 * p + .6));
    c.drawImage(images[0], 513, 776, 108, 51, -54, -24, 108, 51);
    c.restore();
  }
  function pose(key, frame, x, y) {
    const { width, height, columns, top, pad, count } = covePoses[key];
    const index = Math.round(frame) % count;
    c.drawImage(images[1], (index % columns) * width, top + Math.floor(index / columns) * height,
      width, height, x - pad, y - pad, width, height);
  }
  function draw(t) {
    const phase = t / period * TAU;
    c.clearRect(0, 0, 852, 774);
    driftingIce(t);
    fishJump(t);
    snowSlip(t);
    pose('shine', t / 4 * covePoses.shine.count, 34, 656);
    pose('smoke', t / 8 * covePoses.smoke.count, 49, 486);
    pose('flag', t / (period / 5) * covePoses.flag.count, 757, 245);
    const flock = t / period * 1210;
    [[70, 98], [134, 174], [198, 153]].forEach(([x, y], i) => {
      const key = 'tern' + (i + 1);
      const xx = (x + flock + 220) % 1210 - 220;
      const fly = y + 5 * sin(phase * 2 + i * .35) + 3 * sin(phase * 3 + i * .6);
      const beat = (.30 + .70 * Math.pow(.5 + .5 * sin(phase * 3 + i * .37), 3)) * sin(phase * 14 + i * .52);
      pose(key, (beat + 1) * .5 * (covePoses[key].count - 1), xx, fly);
    });
  }
  function tick(now) {
    if (!playing || dead || !images) return;
    if (last) elapsed = (elapsed + Math.min(now - last, 120) / 1000) % period;
    last = now;
    draw(elapsed);
    raf = requestAnimationFrame(tick);
  }
  function start() {
    if (!dead && playing && images && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  }
  return {
    setPlaying(on) {
      playing = on;
      if (!on) {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        return;
      }
      if (!images && !pending) {
        pending = true;
        loadArt().then(value => {
          if (!dead) {
            images = value;
            // Only the clean plate occupies the top of day.webp. Leave it painted
            // beneath the transparent canvas while the moving pieces update.
            canvas.style.background = `url("${images[0].src}") left top / 100% auto no-repeat`;
            start();
          }
        }).catch(() => {}).finally(() => {
          pending = false;
        });
      }
      start();
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      box.remove();
    }
  };
}
