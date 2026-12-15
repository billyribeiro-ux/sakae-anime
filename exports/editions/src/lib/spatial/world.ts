import type { Shot, Work } from "../spec";
export type V = [number, number, number];
export const { sin, cos, PI, sqrt, abs, hypot, max, min } = Math;
export const tau = PI * 2;
export function rand(seed: number) {
  let n = seed | 0;
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) | 0), (n >>> 0) / 4294967296);
}
export function circle(a: number, r: number, y: number): V {
  return [cos(a) * r, y, sin(a) * r];
}
export function add(a: V, b: V): V {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
type Plane = {
  z: number;
  uv: V[];
  ink: number;
  light: number;
  alpha: number;
  width: number;
  depth: number;
};
export const blend = (a: number, b: number, k: number) => {
  const t = min(1, max(0, k));
  return (
    ((((a >> 16) * (1 - t) + (b >> 16) * t + 0.5) | 0) << 16) |
    (((((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t + 0.5) | 0) << 8) |
    (((a & 255) * (1 - t) + (b & 255) * t + 0.5) | 0)
  );
};
export const paint = (c: number) => "#" + (c | 0x1000000).toString(16).slice(1);
export class World {
  pool: Plane[] = [];
  colors: number[];
  unit: number;
  f: number;
  yaw: number;
  pitch: number;
  camera: number;
  target: number;
  ca: number;
  sa: number;
  cp: number;
  sp: number;
  t: number;
  t0: number;
  act: number;
  sun = 0;
  horizon = 0;
  base = -1.18;
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  p: Work;
  shot: Shot;
  u: number;
  X: number;
  Y: number;
  action: number;
  constructor(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: Work,
    shot: Shot,
    u: number,
    X: number,
    Y: number,
    action: number,
  ) {
    this.ctx = ctx;
    this.w = w;
    this.h = h;
    this.p = p;
    this.shot = shot;
    this.u = u;
    this.X = X;
    this.Y = Y;
    this.action = action;
    const { act, angle, pan, pace } = shot;
    this.act = act;
    const early = 0.5 - 0.5 * cos(u * PI);
    const t0 = (this.t0 = (u * pace + act * 0.137) * tau);
    this.t = t0 + p.shape[4] * tau;
    this.unit = min(w, h);
    this.f = this.unit * (1.42 + 0.2 * p.shape[2]);
    this.camera = [
      6.7 - 1.12 * early,
      4.05 + 0.36 * cos(u * PI),
      5.85 + 1.18 * pan * (early - 0.5),
      5.5 + 2.6 * early,
      7.25 - 2.2 * early,
      7.5 - 0.5 * sin(u * PI),
    ][act];
    this.yaw =
      angle * 0.7 + pan * (u - 0.5) * [0.65, 1.62, 1.1, 0.52, 0.8, 1.73][act] + (X - 0.5) * 1.8;
    this.pitch = max(
      -0.16,
      min(
        1.29,
        [
          0.07 + 0.31 * p.shape[0],
          0.16 + 0.26 * sin(PI * u),
          0.45 + 0.18 * pan,
          0.17 + 0.26 * (1 - early),
          -0.048 + 0.08 * sin(u * PI),
          1.09 + 0.07 * sin(t0),
        ][act] +
          (Y - 0.5) * 0.55,
      ),
    );
    this.target = [-0.21, 0.08, -0.32, -0.29, 0.09, -0.42][act];
    this.ca = cos(this.yaw);
    this.sa = sin(this.yaw);
    this.cp = cos(this.pitch);
    this.sp = sin(this.pitch);
    this.colors = p.colors.map((s) => parseInt(s.slice(1), 16));
    if (p.route === 8) {
      const dark = 0.15 + 0.72 * (1 - early);
      this.colors[0] = blend(this.colors[0], 0x091139, dark);
      this.colors[1] = blend(this.colors[1], 0x6f6596, dark);
      this.colors[3] = blend(this.colors[3], 0x252846, dark);
    }
    if (p.route === 5 || p.route === 0)
      this.colors[1] = blend(this.colors[1], this.colors[5], 0.22 * (1 - early));
    // Each act has a separate lighting design. Fade between two keys over the shot.
    const dusk = act === 2 ? 0.48 + 0.42 * early : act === 1 ? 0.21 : act === 5 ? 0.51 : 0;
    const tint = [
      0xe8bf78, 0x70468e, 0x82ded2, 0x308cc2, 0xfc8732, 0xdc4b44, 0x3485cc, 0x861776, 0x3f4891,
      0xcf7823,
    ][p.route];
    if (act === 4) {
      const c = this.colors;
      c[0] = blend(c[0], c[5], 0.47);
      c[1] = blend(c[1], c[6], 0.54);
    }
    if (act === 3) {
      const c = this.colors;
      c[0] = blend(c[0], tint, 0.24 + 0.29 * early);
      c[1] = blend(c[1], c[6], 0.22 + 0.39 * early);
      c[3] = blend(c[3], c[4], 0.32 * early);
    }
    this.colors[0] = blend(blend(this.colors[0], tint, p.shape[0] * 0.24), 0x091230, dusk);
    this.colors[1] = blend(this.colors[1], blend(tint, 0x241239, 0.7), dusk);
    this.colors[3] = blend(this.colors[3], 0x122445, dusk);
    this.horizon = 0.5 * h - (this.sp * this.f) / max(0.01, this.cp);
  }
  view(v: V): V {
    const y = v[1] - this.target,
      d = v[2] * this.ca + v[0] * this.sa;
    const z = this.camera - d * this.cp - y * this.sp;
    const k = this.f / max(0.32, z);
    return [
      this.w * 0.5 + (v[0] * this.ca - v[2] * this.sa) * k,
      this.h * 0.5 + (d * this.sp - y * this.cp) * k,
      z,
    ];
  }
  put(uv: V[], ink: number, light: number, alpha: number, width: number, depth: number) {
    let z = 0,
      l = 1e5,
      r = -1e5,
      t = 1e5,
      b = -1e5;
    for (const v of uv) {
      if (v[2] < 0.38) return;
      z += v[2];
      l = min(l, v[0]);
      r = max(r, v[0]);
      t = min(t, v[1]);
      b = max(b, v[1]);
    }
    const m = width < 0 ? -width : 2;
    if (l > this.w + m || r < -m || t > this.h + m || b < -m) return;
    this.pool.push({ z: z / uv.length + depth, uv, ink, light, alpha, width, depth });
  }
  face(pts: V[], ink: number, shade = 0, alpha = 1, depth = 0) {
    const [a, b, c] = pts;
    const x = b[0] - a[0],
      y = b[1] - a[1],
      z = b[2] - a[2];
    const i = c[0] - a[0],
      j = c[1] - a[1],
      k = c[2] - a[2];
    const nx = y * k - z * j,
      ny = z * i - x * k,
      nz = x * j - y * i;
    const d = hypot(nx, ny, nz) || 1;
    const l = (-nx * 0.56 + ny * 0.77 + nz * 0.3) / d;
    const hi = max(0, (-0.25 * nx + 0.54 * ny + 0.803 * nz) / d);
    this.put(
      pts.map((q) => this.view(q)),
      ink,
      shade + 0.31 * l + 0.5 * hi ** 16 - 0.09,
      alpha,
      0,
      depth,
    );
  }
  line(a: V, b: V, ink: number, width = 0.012, alpha = 1, depth = 0) {
    const v = this.view(a),
      u = this.view(b);
    this.put(
      [v, u],
      ink,
      0,
      alpha,
      max(0.42, (width * this.f * 2) / max(0.01, v[2] + u[2])),
      depth,
    );
  }
  dot(pt: V, r: number, ink: number, alpha = 1, depth = 0) {
    const v = this.view(pt);
    this.put([v], ink, 0, alpha, (-r * this.f) / max(0.2, v[2]), depth);
  }
  // Convex regular prism with a chamfered or tapering top; draw only the camera-facing walls.
  tower(
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    ink: number,
    n = 4,
    top = r,
    a = 0.785,
  ) {
    const pts: V[] = [];
    for (let j = 0; j < n; j++) {
      const q = (j * tau) / n + a,
        v = q + tau / n,
        c = (q + v) * 0.5;
      const u = cos(q),
        w = sin(q),
        s = cos(v),
        t = sin(v);
      const b: V = [x + u * top, y + h, z + w * top];
      if (top > 0.002) pts.push(b);
      if (
        (this.sa * this.cp * this.camera - x) * cos(c) +
          (this.ca * this.cp * this.camera - z) * sin(c) +
          ((this.camera * this.sp + this.target - y) * (r - top)) / h <
        r * cos(PI / n)
      )
        continue;
      const tri: V[] = [[x + u * r, y, z + w * r], b];
      if (top > 0.002) tri.push([x + s * top, y + h, z + t * top]);
      tri.push([x + s * r, y, z + t * r]);
      this.face(tri, ink);
    }
    if (pts.length && this.camera * this.sp + this.target > y + h)
      this.face(pts.reverse(), ink, 0.16);
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, ink: number, a = 0) {
    const c = cos(a),
      s = sin(a);
    const p = (i: number, j: number, k: number): V => [
      x + (i * w * c - k * d * s) * 0.5,
      y + h * j,
      z + (k * d * c + i * w * s) * 0.5,
    ];
    const dx = this.sa * this.cp * this.camera - x,
      dz = this.ca * this.cp * this.camera - z;
    const i = dx * c + dz * s > 0 ? 1 : -1,
      k = -dx * s + dz * c > 0 ? 1 : -1;
    this.face([p(i, 0, -i), p(i, 1, -i), p(i, 1, i), p(i, 0, i)], ink);
    this.face([p(k, 0, k), p(k, 1, k), p(-k, 1, k), p(-k, 0, k)], ink);
    if (this.camera * this.sp + this.target > y + h)
      this.face([p(-1, 1, -1), p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1)], ink, 0.13);
    else if (this.camera * this.sp + this.target < y)
      this.face([p(-1, 0, -1), p(1, 0, -1), p(1, 0, 1), p(-1, 0, 1)], ink, -0.14);
  }
  flush() {
    const { ctx, colors, p } = this,
      style = p.contour;
    this.pool.sort((a, b) => b.z - a.z);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    for (const { uv, z, ink, width, light, alpha } of this.pool) {
      const fog = min(0.92, max(0, z - this.camera - 1) * 0.089);
      const c = colors[ink],
        l = style === 1 ? Math.round(light * 4) / 4 : light;
      const col = paint(
        blend(l > 0 ? blend(c, colors[6], l) : blend(c, colors[2], -l * 1.72), colors[1], fog),
      );
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      if (width < 0) {
        ctx.arc(uv[0][0], uv[0][1], max(0.5, -width), 0, tau);
        ctx.fillStyle = col;
        ctx.fill();
      } else {
        ctx.moveTo(uv[0][0], uv[0][1]);
        for (let i = 1; i < uv.length; i++) ctx.lineTo(uv[i][0], uv[i][1]);
        if (width === 0) {
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
          ctx.strokeStyle = style === 1 ? paint(blend(colors[2], colors[1], fog)) : col;
          ctx.lineWidth = style === 1 ? max(0.48, 0.0012 * this.unit) : 0.57;
        } else {
          ctx.strokeStyle = col;
          ctx.lineWidth = width;
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
}
