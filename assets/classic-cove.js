// Classic Cove's moving subjects share the painting's 852 × 1846 coordinate system.
// Only the upper 774 rows need repainting. The native widget and Reduce Motion use the complete still.
const crops = {
  "shine": [0, 776, 131, 84],
  "smoke": [133, 776, 58, 72],
  "flag": [193, 776, 50, 23],
  "tern1": [245, 776, 112, 62],
  "tern2": [359, 776, 78, 34],
  "tern3": [439, 776, 72, 34],
  "floe": [513, 776, 108, 51]
};
let loading;
function loadArt() {
  return loading ||= (async () => {
    const image = new Image();
    image.src = new URL('./cove/day.webp', import.meta.url).href;
    await image.decode();
    const slice = ([x, y, w, h]) => {
      const tile = document.createElement('canvas');
      tile.width = w;
      tile.height = h;
      tile.getContext('2d').drawImage(image, x, y, w, h, 0, 0, w, h);
      return tile;
    };
    return Object.fromEntries(Object.entries({
      plate: [0, 0, 852, 774],
      ...crops
    }).map(([key, rect]) => [key, slice(rect)]));
  })().catch(error => {
    loading = undefined;
    throw error;
  });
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
    c.drawImage(images.floe, -54, -24);
    c.restore();
  }
  function draw(t) {
    const phase = t / period * TAU;
    c.drawImage(images.plate, 0, 0);
    driftingIce(t);
    fishJump(t);
    snowSlip(t);
    const s = images.shine;
    for (let y = 0; y < s.height; y += 2) {
      const k = y / s.height,
        dx = 5 * sin(Math.PI * k) * sin(phase * 4 + k * 11),
        dy = 1.5 * sin(Math.PI * k) * sin(phase * 4 + k * 13),
        dy2 = 1.5 * sin(Math.PI * (y + 2) / s.height) * sin(phase * 4 + (y + 2) / s.height * 13);
      let base = 34,
        split = 62,
        h = 2 + dy2 - dy + .22;
      c.drawImage(s, 0, y, split, 2, base, 656 + y + dy, split + dx + .2, h);
      c.drawImage(s, split, y, s.width - split, 2, base + split + dx, 656 + y + dy, s.width - split - dx, h);
    }
    const sm = images.smoke;
    for (let y = 0; y < sm.height; y += 2) {
      const k = 1 - y / (sm.height - 1);
      let dx = k * (6 * sin(phase * 4 + k * 4) + 3 * sin(phase * 2 - k * 3));
      c.drawImage(sm, 0, y, sm.width, 2, 49 + dx, 486 + y, sm.width, 2);
    }
    const f = images.flag;
    for (let x = 0; x < f.width; x += 2) {
      const k = x / (f.width - 1);
      let d = k * (3.2 * sin(phase * 10 - k * 5) + 1.2 * sin(phase * 5 - k * 3));
      c.drawImage(f, x, 0, 2, f.height, 757 + x, 245 + d, 2, f.height);
    }
    const flock = t / period * 1210;
    [[70, 98, .64], [134, 174, .67], [198, 153, .67]].forEach(([x, y, anchor], i) => {
      const b = images['tern' + (i + 1)],
        xx = (x + flock + 220) % 1210 - 220;
      let fly = y + 5 * sin(phase * 2 + i * .35) + 3 * sin(phase * 3 + i * .6);
      const beat = (.30 + .70 * Math.pow(.5 + .5 * sin(phase * 3 + i * .37), 3)) * sin(phase * 14 + i * .52);
      for (let j = 0; j < b.width; j += 2) {
        let k = j / b.width - anchor;
        const d = k < 0 ? beat * 15 * Math.pow(-k / anchor, 1.5) : -beat * 6 * Math.pow(k / (1 - anchor), 1.2);
        c.drawImage(b, j, 0, 2, b.height, xx + j, fly + d, 2, b.height);
      }
    });
  }
  function tick(now) {
    if (!playing || dead || !images) return;
    if (!last || now - last >= 1000 / 24) {
      if (last) elapsed = (elapsed + Math.min(now - last, 120) / 1000) % period;
      last = now;
      draw(elapsed);
    }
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
