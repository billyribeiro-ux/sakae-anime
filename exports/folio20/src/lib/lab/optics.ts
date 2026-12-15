import {
  type Work,
  type Ctx,
  rng,
  sheet,
  cos,
  sin,
  tau,
  PI,
  min,
  max,
  floor,
  disc,
} from "./fields";
export function optics(
  s: Work,
  w: number,
  h: number,
  src: HTMLImageElement | HTMLVideoElement,
  back: HTMLImageElement,
) {
  const { mode: k, colors: col, layout: l, density: d, scale } = s;
  const u = min(w, h),
    random = rng(s.seed);
  const base = sheet(w, h),
    alt = sheet(w, h);
  function expose(c: Ctx, m: HTMLImageElement | HTMLVideoElement) {
    const iw = m instanceof HTMLImageElement ? m.naturalWidth : m.videoWidth,
      ih = m instanceof HTMLImageElement ? m.naturalHeight : m.videoHeight;
    if (!iw || !ih) return false;
    const z = max(w / iw, h / ih);
    c.drawImage(m, (w - iw * z) / 2, (h - ih * z) / 2, iw * z, ih * z);
    return true;
  }
  let still = false,
    other = false,
    sorted = false;
  const cells = Array.from({ length: 1700 }, random);
  const trail: number[][] = [];
  const lead = sheet(w, h);
  function pixelSort() {
    const data = base.getImageData(0, 0, w, h);
    const raw = new Uint32Array(data.data.buffer);
    const val = (v: number) =>
      (v & 255) * 0.24 + ((v >> 8) & 255) * 0.69 + ((v >> 16) & 255) * 0.07;
    for (let y = 0; y < h; y++) {
      const z = y * w,
        limit = 50 + 90 * random();
      let start = -1;
      for (let x = 0; x < w; x++) {
        if (val(raw[z + x]) > limit && x + 1 < w) {
          if (start < 0) start = x;
        } else if (start >= 0) {
          raw.subarray(z + start, z + x).sort((a, b) => val(a) - val(b));
          start = -1;
        }
      }
    }
    lead.putImageData(data, 0, 0);
  }
  return function draw(c: Ctx, t: number, p: number, mx: number, my: number) {
    if (!still || src instanceof HTMLVideoElement) still = expose(base, src);
    if (!other) other = expose(alt, back);
    const picture = still ? base.canvas : alt.canvas;
    const q = 0.5 + 0.5 * sin(t * 0.55 + p * 4 + s.phase),
      focus = 0.22 + 0.56 * (p * 0.65 + my * 0.35);
    c.fillStyle = col[0];
    c.fillRect(0, 0, w, h);
    if (!still && !other) return;
    c.drawImage(picture, 0, 0);
    if (k === 10) {
      c.globalCompositeOperation = "screen";
      for (let i = 0; i < 4; i++) {
        const x = w * (0.18 + 0.56 * q + i * 0.065),
          y = h * (0.3 + 0.4 * sin(t * 0.7 + i));
        const g = c.createRadialGradient(x, y, 0, x, y, (0.6 - i * 0.11) * w);
        g.addColorStop(0, ["#ff4714", "#ff9426", "#e72604", "#fffad6"][i]);
        g.addColorStop(0.5, "#e62c0f50");
        g.addColorStop(1, "#ea170000");
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
      }
      c.fillStyle = "#ffc594";
      c.fillRect(0, h * focus, w, 1.8);
      c.globalCompositeOperation = "source-over";
    } else if (k === 11 || k === 15) {
      if (k === 15 && still && !sorted) {
        const pix = base.getImageData(0, 0, w, h).data;
        for (let j = 3; j < pix.length; j += 4)
          pix[j] = Math.min(255, Math.max(0, (pix[j - 2] - 74) * 2.3));
        lead.putImageData(new ImageData(pix, w, h), 0, 0);
        sorted = true;
      }
      if (k === 15) {
        c.drawImage(
          lead.canvas,
          (mx - 0.5) * u * 0.13 + u * 0.065 * sin(t + p * 6),
          u * (0.025 * cos(t) + 0.1 * (my - 0.5)),
        );
      } else
        for (let y = 0; y < h; y += 3) {
          const dx = u * 0.04 * sin((y / u) * d + 2 * t) * cos((y / u) * 6 + t);
          c.drawImage(picture, 0, y, w, 3, dx, y, w, 3);
        }
    } else if (k === 12) {
      c.filter = "blur(" + max(4, u * 0.014) + "px)";
      c.drawImage(picture, 0, 0);
      c.filter = "none";
      c.save();
      c.translate(w * 0.5, h * (focus + 0.12 * sin(t)));
      c.rotate((l - 4) * 0.085);
      c.beginPath();
      c.rect(-w, -u * 0.128, 2 * w, u * 0.256);
      c.clip();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(picture, 0, 0);
      c.restore();
    } else if (k === 13) {
      if (!sorted && still) {
        pixelSort();
        sorted = true;
      }
      for (let y = 0; y < h; y += 6) {
        c.globalAlpha = 0.48 + 0.51 * sin(t * 2 + (y / h) * d);
        c.drawImage(lead.canvas, 0, y, w, 6, (q - 0.5) * w * 0.22, y, w, 6);
      }
      c.globalAlpha = 1;
    } else if (k === 14) {
      for (let i = 0; i < 54; i++) {
        const y = h * (0.5 + 0.48 * sin(i * 8.92 + t * 0.35)),
          b = 1 + u * 0.06 * cells[i];
        c.drawImage(picture, 0, y, w, b, w * 0.13 * sin(t * 2 + i * 25) * q, y, w, b);
      }
      c.globalCompositeOperation = "screen";
      c.globalAlpha = 0.26;
      c.drawImage(picture, u * 0.07 * sin(t), 0);
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    } else if (k === 16 || k === 17) {
      const z = Math.ceil(u / d);
      for (let x = 0; x < w; x += z)
        for (let y = 0; y < h; y += z) {
          const r =
            k === 16
              ? cells[((x / z) * 31 + y / z) % 1700]
              : (((x + y) / z) % 2) * 0.46 + (0.23 * x) / w;
          const f = max(0, min(1, (q * 0.28 + p * 0.9 + 0.1 - r) * 5)),
            size = f * z;
          if (size) c.drawImage(alt.canvas, x, y, size, size, x, y, size, size);
        }
    } else if (k === 18) {
      const n = ((l % 5) + 3) * 2,
        r = Math.hypot(w, h),
        theta = tau / n;
      c.save();
      c.translate(w / 2, h / 2);
      c.rotate(0.1 * t);
      for (let i = 0; i < n; i++) {
        c.save();
        c.rotate(theta * i);
        if (i % 2) c.scale(1, -1);
        c.beginPath();
        c.moveTo(0, 0);
        c.arc(0, 0, r, -theta / 2 - 0.001, theta / 2 + 0.001);
        c.clip();
        c.rotate(0.3 * t + mx * 2);
        c.drawImage(picture, -r * 0.9, -r * 0.9, r * 1.8, r * 1.8);
        c.restore();
      }
      c.restore();
    } else if (k === 19) {
      const b = 1 + floor((1 - p) ** 3 * (8 + q * d) * scale);
      lead.drawImage(picture, 0, 0, w / b, h / b);
      c.imageSmoothingEnabled = false;
      c.drawImage(lead.canvas, 0, 0, floor(w / b), floor(h / b), 0, 0, w, h);
    } else if (k === 20) {
      const fold = w * (1 - 0.95 * p - 0.04 * q);
      c.drawImage(alt.canvas, 0, 0);
      c.drawImage(picture, 0, 0, fold, h, 0, 0, fold, h);
      const page = w * 0.24 * sin(PI * (p * 0.9 + 0.05 * q));
      c.save();
      c.translate(fold, 0);
      c.scale(-1, 1);
      c.drawImage(picture, 0, 0, page, h, 0, 0, page, h);
      const gradient = c.createLinearGradient(0, 0, page, 0);
      gradient.addColorStop(0, "#0007");
      gradient.addColorStop(0.24, "#fff6");
      gradient.addColorStop(1, "#e0d7c183");
      c.fillStyle = gradient;
      c.fillRect(0, 0, page, h);
      c.restore();
    } else if (k === 21) {
      c.fillStyle = col[0];
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 3; i++) {
        c.save();
        c.translate(w * (0.205 + i * 0.295), h * 0.5 + u * 0.12 * sin(i + t));
        c.rotate((i - 1) * (0.12 + p * 0.22));
        c.beginPath();
        c.roundRect(-w * 0.135, -u * 0.32, w * 0.27, u * 0.64, [u * 0.13]);
        c.clip();
        c.drawImage(picture, -w * (0.25 + 0.21 * i + 0.12 * sin(t + p * 4)), -h * 0.5);
        c.restore();
      }
    } else if (k === 22) {
      c.fillStyle = col[0];
      c.fillRect(0, 0, w, h);
      trail.unshift([mx * w + u * 0.23 * cos(t), my * h + u * 0.21 * sin(t * 1.7)]);
      trail.length = min(30, trail.length);
      for (let i = trail.length - 1; i >= 0; i -= 2) {
        c.save();
        c.translate(...(trail[i] as [number, number]));
        c.rotate(i * 0.061 + sin(t) * 0.19);
        const b = u * 0.48 * (1 - i * 0.016);
        c.fillStyle = col[1];
        c.fillRect(-b * 0.54, -b * 0.39, b * 1.08, b * 0.84);
        c.drawImage(picture, -b * 0.5, -b * 0.35, b, b * 0.7);
        c.restore();
      }
    }
  };
}
export function lettering(s: Work, w: number, h: number) {
  const { colors: col, layout: l, density: d } = s;
  let last = 0,
    vel = 0;
  return (c: Ctx, t: number, p: number, mx: number, my: number) => {
    const q = s.mode === 23;
    vel = 0.78 * vel + 0.22 * (p - last) * 45;
    last = p;
    c.fillStyle = col[0];
    c.fillRect(0, 0, w, h);
    c.textAlign = "center";
    c.textBaseline = "middle";
    const n = 3 + (l % 4) * 2,
      z = h / n,
      word = s.subject.toUpperCase();
    c.font = (l % 2 ? "italic " : "") + z * 1.26 + "px " + (q ? "Beyond" : "Fair") + ",serif";
    const width = c.measureText(word).width;
    for (let j = -1; j < n + 1; j++) {
      c.save();
      c.translate(w * (0.5 + 0.13 * sin(t * 0.82 + p * 7 + j * 0.63)), z * (j + 0.53));
      c.transform(
        (w * 0.83) / width,
        0,
        q ? min(0.75, max(-0.75, vel)) + 0.14 * cos(t + j) : 0,
        0.91,
        0,
        0,
      );
      for (let i = q ? 0 : 2; i >= 0; i--) {
        c.fillStyle = col[i + 1];
        c.fillText(word, i * width * 0.049 * sin(t + my), i * z * 0.06 * cos(t));
      }
      c.restore();
    }
    if (!q) {
      const x = w * ((t * 0.2 + p + mx) % 1);
      c.globalCompositeOperation = "difference";
      c.fillStyle = "#fff";
      c.fillRect(x, 0, (w * 2) / d, h);
      c.globalCompositeOperation = "source-over";
    }
    disc(c, w * mx, h * my, min(w, h) * 0.023, col[2]);
  };
}
