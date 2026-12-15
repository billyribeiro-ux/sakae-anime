import type { Score } from "./stage";
const { cos, sin, PI, abs } = Math;
function spectrum(s: Score) {
  const channels = s.color.map((hex) =>
    hex
      .slice(1)
      .match(/../g)!
      .map((q) => parseInt(q, 16)),
  );
  return Array.from({ length: 256 }, (_, i) => {
    const level = i / 64,
      q = Math.floor(level);
    return channels[q].map((a, j) => Math.round(a + (channels[q + 1][j] - a) * (level - q)));
  });
}
export function cloth(ctx: CanvasRenderingContext2D, s: Score) {
  const canvas = ctx.canvas;
  const w = 42,
    h = 31;
  const [a, b, c, d, e, f] = s.shape;
  const palette = spectrum(s).map((rgb) => "rgb(" + rgb.join(",") + ")");
  const nodes = Array.from({ length: w * h }, (_, i) => {
    const u = (i % w) / (w - 1),
      v = Math.floor(i / w) / (h - 1);
    const fixed = [
      v === 0,
      (v === 0 && u === 0) || (u === 1 && v === 1) || (v === 1 && u === 0),
      u === 0,
      v === 0 && abs(u - 0.5) > 0.42,
      (u === 0 || u === 1) && v === 0,
    ][s.style];
    const x = (u - 0.5) * (0.85 + 0.13 * a),
      y = (v - 0.5) * 0.72 + 0.11 * sin(PI * u) * (s.style === 4 ? 1 : 0);
    const z = 0.041 * sin((s.steps * u + v) * PI);
    return { x, y, z, u, v, fixed, px: x, py: y, pz: z, sx: 0, sy: 0 };
  });
  const links = [] as [number, number, number][];
  for (let i = 0; i < nodes.length; i++) {
    if (i % w) links.push([i, i - 1, 1.02 / (w - 1)]);
    if (i >= w) links.push([i, i - w, 0.79 / (h - 1)]);
    if (i >= w && i % w) links.push([i, i - w - 1, 0.036]);
    if (i >= w && i % w < w - 1) links.push([i, i - w + 1, 0.036]);
  }
  function solve(t: number, p: number, mx: number, my: number) {
    for (const v of nodes) {
      if (v.fixed) continue;
      const { x, y, z } = v;
      const puff = 0.5 + 0.4 * cos(y * 4 + t) + 0.33 * sin(t * 4 + x * 11);
      const pressure = 0.00011 / (0.04 + (x - mx + 0.5) ** 2 + (y - my + 0.5) ** 2);
      const aim =
        0.11 * sin(v.u * s.steps * PI - v.v * (4 + d * 3) - t * 3 + p * 7) +
        0.15 * (p - 0.5) +
        0.14 * cos(8 * v.v + t);
      v.x +=
        0.962 * (x - v.px) +
        0.00046 * (p - 0.35 + puff) +
        0.00026 * cos(t) +
        (v.u - 0.5 - x) * 0.003;
      v.y += 0.965 * (y - v.py) + 0.00035 + (0.72 * (v.v - 0.5) - y) * 0.003;
      v.z += 0.942 * (z - v.pz) + 0.009 * (aim - z) + pressure;
      v.px = x;
      v.py = y;
      v.pz = z;
    }
    for (let j = 0; j < 3; j++) {
      for (const [i, k, rest] of links) {
        const l = nodes[i],
          r = nodes[k],
          x = l.x - r.x,
          y = l.y - r.y,
          z = l.z - r.z;
        const m = 0.43 * (1 - rest / Math.max(0.001, Math.sqrt(x * x + y * y + z * z)));
        if (!l.fixed) {
          l.x -= x * m;
          l.y -= y * m;
          l.z -= z * m;
        }
        if (!r.fixed) {
          r.x += x * m;
          r.y += y * m;
          r.z += z * m;
        }
      }
    }
  }
  let was = -1;
  return {
    draw(t: number, p: number, mx: number, my: number) {
      if (was < 0) for (let j = 0; j < 16; j++) solve(t, p, mx, my);
      const steps =
        was < 0
          ? 1
          : Math.max(1, Math.min(3, Math.round((Math.abs(was - t) * s.duration * 60) / (2 * PI))));
      for (let j = 0; j < steps; j++) solve(t, p, mx, my);
      was = t;
      const scale = Math.min(canvas.width, canvas.height) * (0.91 + 0.18 * p);
      const yaw = (mx - 0.5) * 1.23 + (a - 0.45) + 0.76 * (p - 0.5);
      const pitch = (my - 0.5) * 1.14 - 0.27;
      ctx.save();
      ctx.translate(0.49 * canvas.width, 0.49 * canvas.height);
      ctx.rotate((e - 0.5) * 0.57 + 0.11 * sin(t));
      for (const v of nodes) {
        const depth = v.z * cos(yaw) + v.x * sin(yaw),
          size = scale / (1.11 - depth * 0.44);
        v.sx = size * (v.x * cos(yaw) - v.z * sin(yaw));
        v.sy = size * (v.y * cos(pitch) - depth * sin(pitch));
      }
      ctx.lineJoin = "round";
      for (let j = 0; j < h - 1; j++) {
        for (let i = 0; i < w - 1; i++) {
          const q = i + j * w,
            l = nodes[q],
            r = nodes[q + 1],
            u = nodes[q + w],
            v = nodes[q + w + 1];
          const lx = (r.z - l.z) * 39,
            ly = (u.z - l.z) * 36;
          const sheen = (0.6 * lx + 0.4 * ly + 0.67) / Math.sqrt(1 + lx * lx + ly * ly);
          const stripe =
            s.style === 4 ? (j % 5 === 0 ? 0.29 : 0) : 0.108 * cos(l.u * s.steps * PI + 6 * b);
          const light =
            0.23 +
            0.1 * l.v +
            0.36 * sheen +
            0.27 * Math.pow(Math.max(0, sheen), 14) +
            stripe +
            0.09 * sin(c * 14 * l.v + t);
          ctx.fillStyle = palette[Math.min(255, Math.max(3, Math.round(255 * light)))];
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(l.sx, l.sy);
          ctx.lineTo(r.sx, r.sy);
          ctx.lineTo(v.sx, v.sy);
          ctx.lineTo(u.sx, u.sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = s.color[4];
          ctx.globalAlpha = 0.12 + 0.13 * f;
          ctx.lineWidth = i % 7 === 0 ? 1.36 : 0.58;
          ctx.beginPath();
          ctx.moveTo(l.sx, l.sy);
          ctx.lineTo(u.sx, u.sy);
          ctx.lineTo(v.sx, v.sy);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
      ctx.restore();
    },
  };
}
export function waves(ctx: CanvasRenderingContext2D, s: Score) {
  const canvas = ctx.canvas,
    buffer = document.createElement("canvas");
  const w = (buffer.width = 238),
    h = (buffer.height = 222),
    inner = buffer.getContext("2d")!;
  const pixels = inner.createImageData(w, h);
  const palette = spectrum(s),
    [a, b, c, d, e] = s.shape;
  let current = new Float32Array(w * h),
    last = current.slice();
  let start = true;
  function update(t: number, p: number, x: number, y: number) {
    const k = 0.23 + 0.18 * a;
    for (let j = 1; j < h - 1; j++) {
      for (let i = 1; i < w - 1; i++) {
        const m = j * w + i,
          u = current[m];
        const damping = Math.min(1, Math.min(i, j, w - i, h - j) * 0.17);
        const laplace = current[m - 1] + current[m + 1] + current[m - w] + current[m + w] - 4 * u;
        last[m] = (u + (u - last[m]) * 0.983 + laplace * k) * damping;
      }
    }
    for (let j = 0; j <= s.sources.length; j++) {
      const [u, v, power] = s.sources[j] ?? [0.08 + 0.84 * x, 0.08 + 0.84 * y, 1.35];
      const phase = t * ((j % 3) + 3) + j * 4 + p * 9;
      const q = Math.round(w * (u + 0.046 * sin(phase))),
        r = Math.round(h * (v + 0.048 * cos(phase)));
      const i = r * w + q;
      last[i] = power * sin(phase * 3) * 1.8;
      if (s.style === 0) for (let z = -6; z < 6; z++) last[i + z] = last[i];
      if (s.style === 1) last[i + 7] = last[i - 7] = -last[i];
      if (s.style === 2) last[i + 5 * w] = last[i];
      if (s.style === 3 && sin(phase) > 0.3) last[i] *= 0.15;
      if (s.style === 4) for (let z = -6; z < 6; z++) last[i + w * z] = last[i];
    }
    const tmp = last;
    last = current;
    current = tmp;
  }
  return {
    draw(t: number, p: number, x: number, y: number) {
      const cycles = start ? 43 : 2;
      for (let i = 0; i < cycles; i++) update(t - (cycles - i) * 0.008, p, x, y);
      start = false;
      const cosA = cos(t + 6 * b + p * 4),
        sinA = sin(t + 6 * b + p * 4);
      for (let j = 1; j < h - 1; j++) {
        for (let i = 1; i < w - 1; i++) {
          const m = j * w + i;
          const u = i / w - 0.5,
            v = j / h - 0.5,
            depth = 1 - 2 * (u * u + v * v);
          const phase = 9 * (u * cosA + v * sinA) + t + p * 5;
          const slope =
            (current[m - 1] - current[m + 1]) * cosA + (current[m - w] - current[m + w]) * sinA;
          const x =
            0.5 +
            0.5 * cos(phase + current[m] * (1 + 4 * c) + slope * 6 + 1.8 * sin(5 * v + t + d * 4));
          const light =
            0.04 +
            0.3 * depth +
            0.26 * x +
            0.38 * x ** 12 +
            0.09 * sin(phase * 3 + e * 3) +
            slope * 0.21;
          const color = palette[Math.min(255, Math.max(0, Math.round(light * 255)))];
          pixels.data[4 * m] = color[0];
          pixels.data[4 * m + 1] = color[1];
          pixels.data[4 * m + 2] = color[2];
          pixels.data[4 * m + 3] = 255;
        }
      }
      inner.putImageData(pixels, 0, 0);
      const size = Math.max(canvas.width, canvas.height) * 1.04;
      ctx.drawImage(buffer, (canvas.width - size) / 2, (canvas.height - size) / 2, size, size);
    },
  };
}
