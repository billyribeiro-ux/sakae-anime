import { TAU, rng, colors, type Recipe, type Input } from "./recipe";
const { cos, sin, abs, PI, sqrt, max, min, floor } = Math;
function surface(ctx: CanvasRenderingContext2D, r: Recipe, t: number) {
  const { width: w, height: h } = ctx.canvas,
    size = min(w, h);
  const l = ctx.createRadialGradient(
    w * (0.5 + 0.12 * sin(t)),
    0.46 * h,
    0,
    w * 0.5,
    h * 0.5,
    0.72 * size,
  );
  l.addColorStop(0, r.inks[1]);
  l.addColorStop(1, r.inks[0]);
  ctx.fillStyle = l;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(0.5 * w, 0.5 * h);
  ctx.scale(size, size);
}
function gaussian(rgb: number[]) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d")!,
    picture = ctx.createImageData(32, 32);
  for (let k = 0; k < 1024; k++) {
    const x = (k % 32) - 15.5,
      y = floor(k / 32) - 15.5;
    picture.data.set([...rgb, 255 * Math.exp(-(x * x + y * y) / 50)], 4 * k);
  }
  ctx.putImageData(picture, 0, 0);
  return canvas;
}
export function splats(canvas: HTMLCanvasElement, r: Recipe) {
  const ctx = canvas.getContext("2d", { alpha: false })!,
    rnd = rng(r.seed);
  const sprites = colors(r).map(gaussian);
  const [a, b, c, d, e, f] = r.traits,
    n = 3 + floor(7 * b);
  const points = Array.from({ length: 3200 }, () => {
    const q = TAU * rnd(),
      v = rnd(),
      u = PI * (v - 0.5),
      m = rnd(),
      s = rnd();
    let h = 0.38 * cos(u),
      y = 0.36 * sin(u),
      angle = q;
    switch (r.form) {
      case 0:
        h *= 0.72 + 0.16 * sin(u * n);
        angle += u * 3;
        break;
      case 1:
        h = 0.39 * v * (0.72 + 0.29 * cos(q * n));
        y = 0.14 * sin(q * n) * v + 0.09 * cos(5 * v);
        break;
      case 2:
        h *= 0.55 + 0.48 * m ** 3;
        y *= 0.52 + 0.63 * m ** 3;
        break;
      case 3:
        h *= 0.84 + 0.26 * sin(n * q + 2 * u);
        y = 0.36 * sin(u) + 0.05 * cos(q * 5);
        break;
      case 4:
        h *= 0.91 + 0.14 * cos(q * n) * cos(11 * u);
        y += 0.063 * sin(n * q + 12 * u);
        break;
      case 5:
        h = 0.11 + 0.29 * v;
        y = 0.14 * sin(q * 3) + 0.15 * v * cos(q * n);
        angle += v * 2;
        break;
      case 6:
        h = 0.24 + 0.13 * cos(3 * q + u * 6);
        angle = 5 * u;
        y += 0.086 * cos(q);
        break;
      case 7:
        h = 0.38 * sqrt(v);
        y = 0.42 * v - 0.21 + 0.15 * sin(n * q) * v;
        break;
      case 8:
        h = (0.13 + 0.18 * v) * (0.68 + 0.32 * cos(q * n + u * 4)) * cos(u);
        break;
      case 9:
        h = 0.06 + 0.3 * abs(sin(u)) ** 2;
        angle = (TAU * floor(q * n)) / floor(TAU * n) + u * 1.4;
        break;
    }
    h += 0.018 * (m - 0.5);
    y += (s - 0.5) * (0.01 + 0.048 * d);
    return { angle, h, y, y0: y, s, m, px: 0, py: 0, z: 0, ax: 0, ay: 0, ink: 0 };
  });
  return {
    draw({ t, p, x, y }: Input) {
      surface(ctx, r, t);
      const yaw = t + TAU * a + 2.48 * p + 0.94 * (x - 0.5),
        pitch = (y - 0.5) * 1.9 + 0.27 + 0.46 * sin(t + e * 4) + 0.37 * c;
      for (const o of points) {
        const q = o.angle + yaw;
        const radius = o.h * (1 + 0.1 * sin(3 * q + t + o.y0 * 8) + p * 0.18);
        const x = radius * cos(q),
          z = radius * sin(q);
        const bend = 0.051 * sin(o.angle * n + t + o.y0 * 9) * sin(PI * p);
        o.y = o.y0 + bend;
        o.z = z * cos(pitch) - o.y * sin(pitch);
        const inv = 0.99 / (1.09 - o.z * 0.73);
        o.px = inv * x;
        o.py = inv * (o.y * cos(pitch) + z * sin(pitch));
        o.ax = -sin(q);
        o.ay = cos(q) * sin(pitch);
        o.ink = min(
          4,
          max(
            1,
            floor(
              2.77 -
                0.91 * x +
                0.76 * o.z +
                0.75 * sin(q * (2 + r.mode) + o.y0 * 11 + f * 4) +
                o.s -
                0.63 * o.py,
            ),
          ),
        );
      }
      points.sort((a, b) => a.z - b.z);
      for (const o of points) {
        const radius = (0.014 + 0.018 * o.s) * (0.98 + 0.44 * o.z);
        ctx.save();
        ctx.translate(o.px, o.py);
        ctx.rotate(Math.atan2(o.ay, o.ax) + r.mode * 0.45);
        ctx.globalAlpha = 0.35 + 0.35 * o.m;
        const width = radius * (1.26 + 0.41 * r.mode);
        ctx.drawImage(sprites[o.ink], -width, -radius, 2 * width, 2 * radius);
        ctx.restore();
      }
      ctx.restore();
    },
  };
}
type Pair = [number, number];
function cell([x, y]: Pair, sites: Pair[]) {
  let points: Pair[] = [
    [-0.51, -0.41],
    [0.51, -0.41],
    [0.51, 0.41],
    [-0.51, 0.41],
  ];
  for (const [u, v] of sites) {
    const dx = u - x,
      dy = v - y,
      b = (u * u + v * v - x * x - y * y) / 2;
    const out: Pair[] = [];
    for (let i = 0; i < points.length; i++) {
      const [a, c] = points[i],
        [d, e] = points[(i + 1) % points.length];
      const l = dx * a + dy * c - b,
        r = dx * d + dy * e - b;
      if (l <= 0) out.push([a, c]);
      if (l <= 0 !== r <= 0) out.push([a + ((d - a) * l) / (l - r), c + ((e - c) * l) / (l - r)]);
    }
    points = out;
  }
  const path = new Path2D();
  points.forEach(([a, b], i) => (i ? path.lineTo(a - x, b - y) : path.moveTo(a - x, b - y)));
  path.closePath();
  return path;
}
export function fracture(canvas: HTMLCanvasElement, r: Recipe) {
  const ctx = canvas.getContext("2d", { alpha: false })!,
    rnd = rng(r.seed);
  const [a, b, c, d, e] = r.traits;
  const n = 65 + floor(a * 70);
  const sites: Pair[] = Array.from({ length: n }, (_, i) => {
    let x = rnd() - 0.5,
      y = 0.8 * (rnd() - 0.5);
    const q = (TAU * i) / n,
      rad = 0.4 * rnd();
    switch (r.form) {
      case 0:
        if (i % 2) y *= 0.18;
        break;
      case 1:
        x = Math.round(x * 11) / 11 + 0.02 * rnd();
        y = Math.round(y * 11) / 11 + 0.02 * rnd();
        break;
      case 2:
        if (i % 3) y = 0.24 * sin(x * 9) + 0.09 * y;
        break;
      case 3:
        if (i % 2) x *= 0.1;
        break;
      case 4:
        x *= abs(x) * 2;
        break;
      case 5:
        x = rad * cos(q);
        y = rad * sin(q);
        break;
      case 6:
        if (i % 3) {
          x = 0.27 * cos(q);
          y = 0.27 * sin(q);
        }
        break;
      case 7:
        y = Math.floor(y * 9) / 9 + 0.006 * rnd();
        break;
      case 8:
        if (i % 2) y = x * 0.38 + y * 0.27;
        break;
      case 9:
        if (i % 3) {
          x *= 0.43;
          y *= 0.52;
        }
        break;
    }
    return [x, y];
  });
  const chips = sites.map(([x, y]) => ({
    x,
    y,
    path: cell([x, y], sites),
    weight: rnd(),
    angle: rnd() * TAU,
  }));
  return {
    draw({ t, p, x, y }: Input) {
      surface(ctx, r, t);
      ctx.rotate((b - 0.5) * 0.54 + 0.14 * sin(t) + p * 0.33);
      ctx.scale(0.84, 0.84);
      for (const o of chips) {
        const dx = o.x - (x - 0.5) * 0.58,
          dy = o.y - (y - 0.5) * 0.58;
        const dist = sqrt(dx * dx + dy * dy);
        const wave = 0.5 + 0.5 * sin(2 * t + dist * 10 + 3 * p);
        const force = (0.12 + 0.71 * p + 0.52 * wave) * (0.45 + 0.5 * o.weight);
        const angle = force * (o.weight - 0.5) * 1.17;
        const shift = 0.18 * force * (0.9 - dist);
        const glint = 0.5 + 0.5 * cos(o.angle + t + 7 * o.x + o.y * 9 + p);
        const level = 0.5 + 0.5 * sin(9 * dist + 5 * c + 7 * o.y + 3 * t);
        ctx.save();
        ctx.translate(
          o.x + dx * force * 0.36 + shift * cos(o.angle),
          o.y + dy * force * 0.29 + shift * sin(o.angle),
        );
        ctx.rotate(angle);
        ctx.scale(1 - force * 0.1, cos(angle * (2 + r.mode * 0.14)));
        const glaze = ctx.createLinearGradient(-0.07, -0.08, 0.08, 0.08);
        glaze.addColorStop(0, r.inks[1 + floor(level * 3)]);
        glaze.addColorStop(1, r.inks[1 + floor(glint * 3.9)]);
        ctx.fillStyle = glaze;
        ctx.fill(o.path);
        ctx.strokeStyle = r.inks[4];
        ctx.lineWidth = 0.0019 + 0.003 * d;
        ctx.globalAlpha = 0.18 + 0.62 * glint;
        ctx.stroke(o.path);
        ctx.clip(o.path);
        for (let i = 0; i < 6; i++) {
          ctx.globalAlpha = 0.18;
          ctx.fillRect(-0.21, 0.037 * i - 0.09 + e * 0.02, 0.42, 0.001);
        }
        ctx.restore();
      }
      ctx.restore();
    },
  };
}
export function flock(canvas: HTMLCanvasElement, r: Recipe) {
  const ctx = canvas.getContext("2d", { alpha: false })!,
    rnd = rng(r.seed);
  const [a, b, c, d, e, f] = r.traits;
  const birds = Array.from({ length: 375 }, (_, i) => {
    const u = rnd(),
      v = rnd(),
      t = TAU * u,
      q = (TAU * i) / r.sources.length;
    const [ox, oy] = r.sources[i % r.sources.length];
    let x = (u - 0.5) * 0.94,
      y = (v - 0.5) * 0.72;
    switch (r.form) {
      case 0:
        y = 0.22 * sin(7 * x) + y * 0.29;
        break;
      case 1:
        y = 0.55 * abs(x) + y * 0.27 - 0.16;
        break;
      case 2:
        x = 0.42 * cos(t);
        y = (v - 0.5) * 0.12 + 0.32 * sin(2 * t);
        break;
      case 3:
        y *= 0.45 * cos(x * 3);
        break;
      case 4:
        x = 0.34 * cos(3 * t);
        y = 0.29 * sin(2 * t);
        break;
      case 5:
        x = (ox - 0.5) * 0.9 + x * 0.18;
        y = (oy - 0.5) * 0.83 + y * 0.18;
        break;
      case 6:
        y = (v - 0.5) * 0.14 + 0.29 * cos(4 * t);
        break;
      case 7:
        x *= 0.43;
        y = 0.25 * sin(4 * t) + y * 0.21;
        break;
      case 8:
        x = 0.35 * cos(t + q);
        y = 0.35 * sin(t + q);
        break;
      case 9:
        x = 0.42 * v * cos(t);
        y = 0.37 * v * sin(t);
        break;
    }
    return {
      x,
      y,
      vx: 0.006 * cos(q),
      vy: 0.006 * sin(q),
      size: rnd(),
      q: rnd() * TAU,
      ink: r.inks[1 + floor(rnd() * 4)],
    };
  });
  function update(t: number, p: number, mx: number, my: number) {
    const cells = new Map<number, typeof birds>();
    for (const o of birds) {
      const k = floor(o.x * 12) + 128 * floor(o.y * 12);
      const bucket = cells.get(k);
      if (bucket) bucket.push(o);
      else cells.set(k, [o]);
    }
    for (const o of birds) {
      const k = floor(o.x * 12) + 128 * floor(o.y * 12);
      let sx = 0,
        sy = 0,
        u = 0,
        v = 0,
        n = 0;
      for (let j = -1; j <= 1; j++)
        for (let i = -1; i <= 1; i++) {
          const list = cells.get(k + i + j * 128);
          if (!list) continue;
          for (const l of list) {
            const dx = l.x - o.x,
              dy = l.y - o.y,
              r2 = dx * dx + dy * dy;
            if (r2 > 0.0064 || l === o) continue;
            const pull = 0.018 - 0.000009 / (r2 + 0.000015);
            sx += dx * pull;
            sy += dy * pull;
            u += l.vx;
            v += l.vy;
            n++;
          }
        }
      const gx = (mx - 0.5) * 0.54 + 0.27 * cos(t * 2 + 3 * p + o.q * 0.27),
        gy = (my - 0.5) * 0.47 + 0.25 * sin(t * 3 + 3 * c + p * 5);
      const turn = (r.mode - 2) * 0.00047;
      if (n) {
        o.vx += (u / n - o.vx) * 0.12 + sx / n;
        o.vy += (v / n - o.vy) * 0.12 + sy / n;
      }
      o.vx += (gx - o.x) * 0.0008 - turn * o.y;
      o.vy += (gy - o.y) * 0.0008 + turn * o.x;
      const speed =
        (0.0026 + 0.0028 * a + 0.0016 * o.size) / max(0.0001, sqrt(o.vx ** 2 + o.vy ** 2));
      o.vx *= speed;
      o.vy *= speed;
    }
    for (const o of birds) {
      o.x += o.vx;
      o.y += o.vy;
    }
  }
  return {
    draw({ t, p, x, y }: Input) {
      update(t, p, x, y);
      surface(ctx, r, t);
      ctx.rotate(0.21 * sin(t + 4 * b) + p * 1.18 + 0.31 * (x - 0.5));
      ctx.translate(0, 0.16 * (y - 0.5));
      for (const o of birds) {
        const size = (0.005 + 0.013 * o.size) * (0.84 + 0.56 * d);
        const spread = (0.55 + 0.44 * sin(o.q + t * 26)) * (1.1 + e);
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(Math.atan2(o.vy, o.vx));
        ctx.scale(size, size);
        ctx.fillStyle = o.ink;
        ctx.fillRect(-2.4, -0.035, 2.47, 0.07);
        ctx.beginPath();
        ctx.moveTo(1, 0);
        ctx.quadraticCurveTo(0.11, -0.34, -0.62, -spread);
        ctx.lineTo(-0.3, -0.09);
        ctx.lineTo(-1 - f, 0);
        ctx.lineTo(-0.3, 0.09);
        ctx.lineTo(-0.62, spread);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = r.inks[4];
        ctx.fillRect(0.16, -0.11, 0.63, 0.22);
        ctx.restore();
      }
      ctx.restore();
    },
  };
}
