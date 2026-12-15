import { createNoise2D } from "simplex-noise";
export type Actor = { x: number; y: number; size: number; speed: number; arc: number };
export type Work = {
  id: string;
  mode: number;
  title: string;
  subject: string;
  seed: number;
  layout: number;
  phase: number;
  density: number;
  scale: number;
  pitch: number;
  colors: string[];
  actors: Actor[];
  media?: { src: string; artist: string };
  alternate?: { src: string };
  collection: string;
  tags: string[];
};
export type Ctx = CanvasRenderingContext2D;
export const { sin, cos, PI, floor, hypot, abs, min, max, sqrt } = Math;
export const tau = PI * 2;
export function rng(n: number) {
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
}
export function sheet(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext("2d", { willReadFrequently: true })!;
}
export function disc(c: Ctx, x: number, y: number, r: number, ink: string) {
  c.fillStyle = ink;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
export function field(s: Work, w: number, h: number) {
  const { colors: col, actors, mode: k, density: d, scale, layout: l } = s;
  const random = rng(s.seed),
    noise = createNoise2D(random);
  const u = min(w, h),
    cx = w * (0.44 + 0.07 * (l % 3)),
    cy = h * (0.42 + 0.07 * floor(l / 3));
  const nx = floor(((k === 0 ? 144 : 66) * w) / u),
    ny = floor((nx * h) / w),
    length = nx * ny;
  let a = new Float32Array(length).fill(1),
    b = new Float32Array(length),
    a1 = a.slice(),
    b1 = b.slice();
  if (k <= 1) {
    for (const actor of actors) {
      for (let j = 0; j < length; j++)
        if (hypot((j % nx) - actor.x * nx, floor(j / nx) - actor.y * ny) < actor.size * ny * 0.64)
          b[j] = k ? +(random() > 0.55) : 1;
    }
  }
  const print = sheet(nx, ny),
    pixels = print.createImageData(nx, ny),
    rgb = col.map((v) =>
      v
        .slice(1)
        .match(/../g)!
        .map((n) => parseInt(n, 16)),
    );
  let epoch = 0;
  function garden(c: Ctx, p: number, t: number, mx: number, my: number) {
    const feed = 0.026 + 0.012 * scale + 0.005 * p,
      kill = 0.056 + 0.00052 * d;
    for (let q = 0; q < (k ? 1 : epoch ? 4 : 64); q++) {
      for (let j = 0; j < length; j++) {
        const i = j % nx,
          X = i ? j - 1 : j + nx - 1,
          Y = i < nx - 1 ? j + 1 : j - nx + 1,
          A = (j + nx) % length,
          B = (j + length - nx) % length;
        const u = a[j],
          v = b[j],
          near = b[X] + b[Y] + b[A] + b[B],
          diag =
            b[(X + nx) % length] +
            b[(Y + nx) % length] +
            b[(X + length - nx) % length] +
            b[(Y + length - nx) % length];
        if (k) b1[j] = +(near + diag === 3 || (v > 0 && near + diag === 2));
        else {
          const ab = u * v * v;
          a1[j] = min(
            1,
            max(0, u + 0.2 * (a[X] + a[Y] + a[A] + a[B] - 4 * u) - ab + feed * (1 - u)),
          );
          b1[j] = min(
            1,
            max(0, v + 0.1 * (near - 4 * v) + 0.018 * (diag - 4 * v) + ab - (kill + feed) * v),
          );
        }
      }
      [a, a1] = [a1, a];
      [b, b1] = [b1, b];
    }
    epoch++;
    for (let z = 0; z < 7; z++)
      b[
        (floor((my + 0.035 * sin(t + z)) * ny) * nx +
          floor((mx + 0.028 * cos(t + z)) * nx) +
          2 * length) %
          length
      ] = 1;
    if (!k) {
      for (let j = 0; j < length; j++) {
        const v = min(3.99, max(0, b[j] * 10)),
          r = floor(v),
          f = v - r;
        for (let m = 0; m < 3; m++)
          pixels.data[j * 4 + m] = rgb[r][m] * (1 - f) + rgb[r + 1][m] * f;
        pixels.data[j * 4 + 3] = 255;
      }
      print.putImageData(pixels, 0, 0);
      c.drawImage(print.canvas, 0, 0, w, h);
    } else {
      const r = w / nx;
      for (let j = 0; j < length; j++) {
        const x = (j % nx) * r,
          y = floor(j / nx) * r;
        if (b[j]) disc(c, x, y, r * (0.43 + 0.1 * sin(t + x * 0.04)), col[((j + d) % 4) + 1]);
        else if (j % 4 === 0) disc(c, x, y, 0.65, col[3]);
      }
    }
  }
  const mask = sheet(280, 160);
  mask.fillStyle = "white";
  mask.font = "900 " + min(114, 440 / s.subject.length) + "px Beyond, sans-serif";
  mask.textAlign = "center";
  mask.textBaseline = "middle";
  mask.fillText(s.subject.toUpperCase(), 140, 82, 268);
  const alpha = mask.getImageData(0, 0, 280, 160).data;
  const points: number[][] = [];
  for (let i = 0; i < 44800; i++)
    if (alpha[4 * i + 3] > 90) points.push([i % 280, floor(i / 280), random(), random()]);
  return function draw(c: Ctx, t: number, p: number, mx: number, my: number, level: number) {
    c.fillStyle = col[0];
    c.fillRect(0, 0, w, h);
    if (k <= 1) {
      garden(c, p, t, mx, my);
      return;
    }
    if (k === 2) {
      const r = u / (4 + d * 0.43);
      c.lineWidth = r * (0.13 + 0.087 * scale);
      for (let j = -1; j < h / r + 1; j++)
        for (let i = -1; i < w / r + 1; i++) {
          const x = i * r,
            y = j * r,
            f = noise(i * 0.5, j * 0.5),
            dst = hypot(x / w - mx, y / h - my);
          c.save();
          c.translate(x + r / 2, y + r / 2);
          c.rotate(
            ((f > 0 ? 1 : 0) * PI) / 2 +
              (PI / 2) * (0.5 + 0.5 * Math.tanh(6 * sin(t * 0.62 + dst * 2.1 + f + p * 6))),
          );
          for (const sign of [-1, 1]) {
            c.beginPath();
            c.arc(
              (sign * r) / 2,
              (sign * r) / 2,
              r / 2,
              sign < 0 ? 0 : PI,
              sign < 0 ? PI / 2 : PI * 1.5,
            );
            c.strokeStyle = col[1 + (abs(i * j + sign + l) % 3)];
            c.stroke();
            disc(c, sign * r * 0.12, sign * r * 0.12, r * 0.037, col[4]);
          }
          c.restore();
        }
    } else if (k === 3) {
      const v = actors.map((o) => [
        (o.x + 0.16 * cos(t * o.speed + o.arc)) * nx,
        (o.y + 0.16 * sin(t * o.speed)) * ny,
        (o.size * ny * 0.56) ** 2,
      ]);
      v.push([mx * nx, my * ny, ny * ny * 0.009]);
      for (let j = 0; j < length; j++) {
        let sum = 0;
        for (const [x, y, r] of v) sum += r / (1 + ((j % nx) - x) ** 2 + (floor(j / nx) - y) ** 2);
        const band = sum < 0.65 ? 0 : 1 + (floor((sum + 0.12 * p) * scale * 3) % 4);
        for (let z = 0; z < 3; z++) pixels.data[j * 4 + z] = rgb[band][z];
        pixels.data[j * 4 + 3] = 255;
      }
      print.putImageData(pixels, 0, 0);
      c.drawImage(print.canvas, 0, 0, w, h);
    } else if (k === 4 || k === 5) {
      const horizon = h * (0.28 + 0.06 * floor(l / 3) + 0.14 * p);
      const sunX = w * (0.18 + (l % 3) * 0.3) + u * 0.09 * sin(t * 0.3);
      disc(c, sunX, horizon - u * 0.064, u * (0.085 + scale * 0.08), col[2]);
      for (let i = 0; i < 8; i++) {
        c.fillStyle = col[0];
        c.fillRect(0, horizon - i * u * 0.013, w, 1 + i * 0.34);
      }
      let prev: number[] = [];
      for (let line = 0; line < 82; line++) {
        const q = line / 81,
          z = q * q,
          pts = [];
        c.beginPath();
        for (let n = 0; n <= 140; n++) {
          const x = (n * w) / 140,
            xx = ((x / w - 0.5) * w) / h + (0.5 - mx) * 0.34;
          const a = noise((k === 5 ? (xx * 3) / (0.18 + q) : xx * 4) + s.phase, q * 5 - t * 0.33);
          const y =
            horizon +
            h * z * 0.84 +
            h *
              (k === 4
                ? 0.022 * a * scale + 0.014 * sin(xx * (12 + d) + q * 20 + t) * (0.38 + q)
                : -0.38 * (a * 0.52 + 0.52) * min(1, abs(xx) * 4) * scale +
                  0.024 * sin(q * 16 + t));
          pts.push(y);
          c.lineTo(x, y);
        }
        c.strokeStyle = col[line % 11 === 0 ? 2 : k === 5 ? 3 : 1];
        c.lineWidth = 0.55 + q * 1.5;
        c.stroke();
        c.lineTo(w, h * 1.4);
        c.lineTo(0, h * 1.4);
        c.fillStyle = col[0];
        c.fill();
        if (prev.length && k === 5) {
          c.beginPath();
          for (let n = 0; n < 141; n += 4) {
            c.moveTo((n * w) / 140, prev[n]);
            c.lineTo((n * w) / 140, pts[n]);
          }
          c.stroke();
        }
        prev = pts;
      }
    } else if (k === 6) {
      const z = max(9, floor(u / (29 + d))),
        letters = " .:-=+ilx#%&@";
      c.font = "bold " + z + "px monospace";
      for (let y = 0; y < h + z; y += z)
        for (let x = 0; x < w; x += z * 0.7) {
          const q =
            noise((x / u) * scale * 3 + 0.17 * t, (y / u) * 2) +
            0.32 * cos(24 * hypot(x / u - (mx * w) / u, y / u - (my * h) / u) - t * 3);
          const n = min(12, max(0, floor(6.7 + q * 6)));
          c.fillStyle = col[n > 10 ? 2 : n > 6 ? 1 : 3];
          c.fillText(letters[n], x, y);
        }
    } else if (k === 7) {
      const q = 0.5 - 0.5 * cos(p * tau + t * 0.43),
        radius = u * (0.2 + 0.11 * scale);
      for (const [i, j, r, f] of points) {
        const angle = r * tau + 0.22 * t + q * 1.3;
        const rad = radius * (0.8 + 0.4 * f + 0.28 * sin(angle * ((d % 7) + 2) + t));
        const x = (1 - q) * (w * 0.5 + ((i - 140) * w) / 314) + q * (cx + rad * cos(angle));
        const y = (1 - q) * (h * 0.5 + ((j - 80) * w) / 314) + q * (cy + rad * sin(angle));
        disc(c, x, y, max(0.65, w / 900), col[1 + floor(f * 3)]);
      }
    } else {
      const power = 0.6 + level * 0.6;
      for (let n = 0; n < 560; n++) {
        const a = (n * tau) / 560,
          base = 0.26 + 0.058 * sin(t * 0.72 + a * (3 + (l % 4))),
          r = u * (base + 0.065 * noise(cos(a) * 2 + sin(t), sin(a) * 2 + t * 0.23));
        const end =
          r +
          u *
            power *
            (0.03 + 0.105 * (0.5 + 0.5 * sin(a * d + t * 2)) * (0.5 + 0.5 * sin(a * 41 - t)));
        c.strokeStyle = col[n % 5 ? 1 : 2];
        c.lineWidth = u * 0.00165;
        c.beginPath();
        c.moveTo(cx + r * cos(a), cy + r * sin(a));
        c.lineTo(cx + end * cos(a), cy + end * sin(a));
        c.stroke();
        if (n % 3 === 0) disc(c, cx + 0.64 * r * cos(a), cy + 0.64 * r * sin(a), 1.6, col[3]);
      }
    }
  };
}
