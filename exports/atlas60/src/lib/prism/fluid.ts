import { TAU, lookup, type Input, type Recipe } from "./recipe";
const { cos, sin, exp, min, max, sqrt } = Math;
export function river(canvas: HTMLCanvasElement, r: Recipe) {
  const ctx = canvas.getContext("2d", { alpha: false })!,
    ramp = lookup(r);
  const tile = document.createElement("canvas");
  const w = (tile.width = 152),
    h = (tile.height = 152),
    area = w * h;
  const brush = tile.getContext("2d")!,
    frame = new ImageData(w, h),
    pixels = new Uint32Array(frame.data.buffer);
  const [a, b, c, d, e, f, g] = r.traits;
  const divergence = new Float32Array(area);
  let pressure = divergence.slice(),
    scratch = divergence.slice();
  let vx = scratch.slice(),
    vy = scratch.slice(),
    dye = scratch.slice();
  let nx = vx.slice(),
    ny = vy.slice(),
    next = dye.slice();
  for (let i = 0; i < area; i++) {
    const x = (i % w) / w - 0.5,
      y = Math.floor(i / w) / h - 0.5;
    const q = sin(x * (12 + 13 * b) + sin(y * 8 + 3 * a) * 3) * cos(y * (9 + 8 * c) + x * 8);
    vx[i] = -y * 1.47 + q;
    vy[i] = x * 1.4 + cos(11 * x + y * 5);
    dye[i] = 0.26 + 0.21 * q + 0.06 * cos(30 * x + 8 * y);
  }
  function push(x: number, y: number, u: number, v: number, rad: number, strength: number) {
    const j0 = max(1, Math.floor(y - 2 * rad)),
      j1 = min(h - 1, y + 2 * rad);
    const i0 = max(1, Math.floor(x - 2 * rad)),
      i1 = min(w - 1, x + 2 * rad);
    for (let j = j0; j < j1; j++)
      for (let i = i0; i < i1; i++) {
        const dx = i - x,
          dy = j - y,
          k = j * w + i,
          q = exp(-(dx * dx + dy * dy) / (rad * rad));
        vx[k] += q * (u - dy * 0.046);
        vy[k] += q * (v + dx * 0.046);
        dye[k] = min(1, dye[k] + q * 0.38 * strength);
      }
  }
  function project() {
    for (let j = 1; j < h - 1; j++)
      for (let i = 1; i < w - 1; i++) {
        const k = j * w + i;
        divergence[k] = 0.5 * (vx[k + 1] - vx[k - 1] + vy[k + w] - vy[k - w]);
      }
    for (let n = 0; n < 6; n++) {
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const k = y * w + x;
          scratch[k] =
            0.25 *
            (pressure[k - 1] + pressure[k + 1] + pressure[k - w] + pressure[k + w] - divergence[k]);
        }
      const old = pressure;
      pressure = scratch;
      scratch = old;
    }
    for (let j = 1; j < h - 1; j++)
      for (let i = 1; i < w - 1; i++) {
        const k = j * w + i;
        vx[k] -= 0.5 * (pressure[k + 1] - pressure[k - 1]);
        vy[k] -= 0.5 * (pressure[k + w] - pressure[k - w]);
      }
  }
  function update(t: number, p: number, x: number, y: number) {
    for (let j = 0; j < r.sources.length; j++) {
      const [ox, oy, m, n, b] = r.sources[j];
      const q = (TAU * j) / r.sources.length + t,
        vel = 0.55 + 0.63 * m,
        angle = q + p * 3;
      let u = ox,
        v = oy;
      switch (r.form) {
        case 0:
          v = 0.5 + 0.2 * cos(q);
          break;
        case 1:
          u = 0.5 + 0.24 * sin(q);
          v = 0.72;
          break;
        case 2:
          u = 0.25 + 0.5 * ox;
          v = 0.28;
          break;
        case 3:
          u = 0.46 + 0.11 * cos(q);
          v = 0.65;
          break;
        case 4:
          u = 0.3 + 0.5 * oy;
          v = 0.7 - 0.4 * ox;
          break;
        case 5:
          u = 0.5 + 0.31 * cos(q);
          v = 0.5 + 0.31 * sin(q);
          break;
        case 6:
          u = 0.5 + 0.33 * sin(2 * q);
          v = 0.5 + 0.24 * sin(q);
          break;
        case 7:
          u = 0.5 + 0.3 * cos(q);
          v = 0.61 + 0.14 * sin(q);
          break;
        case 8:
          u = 0.5 + 0.32 * cos(q);
          v = 0.5 + 0.075 * sin(q * 3);
          break;
        case 9:
          u = 0.24 + 0.5 * ox;
          v = 0.23 + 0.51 * oy;
          break;
      }
      let dx = cos(angle),
        dy = sin(angle);
      if (r.mode === 0) {
        dx = -sin(q);
        dy = cos(q);
      }
      if (r.mode === 1) {
        dx = cos(t * 2 + n);
        dy = 0.4 * sin(q);
      }
      if (r.mode === 2) dy = -1.23;
      if (r.mode === 3) dx = j % 2 ? 1 : -1;
      if (r.mode === 4) {
        dy = 0.5;
        dx = cos(v * 8 + t);
      }
      push(u * w, v * h, dx * vel, dy * vel, 2.5 + 4.5 * b, 0.5 + 0.5 * n);
    }
    push(w * x, h * y, cos(t + p * 6), sin(t + p * 6), 5 + 4 * a, 0.87);
    project();
    for (let j = 1; j < h - 1; j++)
      for (let i = 1; i < w - 1; i++) {
        const k = j * w + i;
        const u = max(0, min(w - 1.005, i - 0.71 * vx[k])),
          v = max(0, min(h - 1.005, j - 0.71 * vy[k]));
        const s = (u | 0) + w * (v | 0),
          x = u % 1,
          y = v % 1;
        const interpolate = (field: Float32Array) =>
          (field[s] * (1 - x) + field[s + 1] * x) * (1 - y) +
          (field[s + w] * (1 - x) + field[s + w + 1] * x) * y;
        nx[k] = 0.978 * interpolate(vx);
        ny[k] = 0.978 * interpolate(vy);
        next[k] = 0.985 * interpolate(dye);
      }
    [vx, nx] = [nx, vx];
    [vy, ny] = [ny, vy];
    [dye, next] = [next, dye];
  }
  let initial = true;
  return {
    draw({ t, p, x, y }: Input) {
      const ratio = canvas.width / canvas.height;
      const scale = 0.91 - 0.17 * p;
      const u = scale * min(1, ratio),
        v = scale * min(1, 1 / ratio);
      for (let i = 0; i < (initial ? 9 : 1); i++)
        update(t, p, 0.5 + (x - 0.5) * u, 0.5 + (y - 0.5) * v);
      initial = false;
      const cs = cos(t + 3 * d),
        sn = sin(t + 3 * d);
      for (let j = 1; j < h - 1; j++)
        for (let i = 1; i < w - 1; i++) {
          const k = j * w + i;
          const slope = (dye[k - 1] - dye[k + 1]) * cs + (dye[k - w] - dye[k + w]) * sn;
          const speed = sqrt(vx[k] ** 2 + vy[k] ** 2);
          const l =
            0.12 +
            0.56 * dye[k] +
            0.15 * sin(18 * dye[k] + t + e * 5) +
            0.13 * speed +
            0.17 * slope +
            0.17 * cos(t + 3 * p + 4 * g + f * i * 0.05);
          pixels[k] = ramp[max(0, min(255, (l * 255) | 0))];
        }
      brush.putImageData(frame, 0, 0);
      ctx.drawImage(
        tile,
        w * (1 - u) * 0.5,
        h * (1 - v) * 0.5,
        w * u,
        h * v,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    },
  };
}
