import {
  World,
  rand,
  tau,
  cos,
  sin,
  PI,
  max,
  min,
  paint,
  blend,
  abs,
  circle,
  add,
  type V,
} from "./world";
export function sky(m: World) {
  const { w, h, ctx: c, horizon: line, p, unit: d, t0: t, colors: k } = m;
  const rng = rand(p.seed + 37);
  const stars = m.act === 2 || [5, 6, 10, 14, 18, 20, 21].includes(p.site) || p.route === 8;
  const sea = [0, 4, 6, 11, 19, 23].includes(p.site);
  const gy = max(line, h * 0.12);
  const g = c.createLinearGradient(0, 0, 0, gy);
  g.addColorStop(0, paint(k[0]));
  g.addColorStop(1, paint(k[1]));
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  if (stars) {
    c.fillStyle = paint(k[6]);
    for (let i = 0; i < 138; i++) {
      const x = ((rng() * 2 + w / d - m.yaw * 0.25) * d) % w,
        y = rng() * gy;
      const r = max(0.55, rng() ** 3 * d * 0.003);
      c.globalAlpha = 0.51 + 0.37 * sin(t + i * 7);
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  const side = p.shape[5] > 0.5 ? 1 : -1;
  const x = w * 0.5 + side * w * (0.186 + 0.15 * p.shape[8]) - m.yaw * d * 0.106;
  const y = line - d * (0.085 + 0.1 * p.shape[2]) + 0.038 * d * sin(t * 0.76);
  const r = d * (0.064 + 0.14 * p.shape[3]) * (p.route === 4 ? 1.65 : 1);
  m.sun = x;
  if (line > -0.2 * d) {
    const aura = c.createRadialGradient(x, y, r * 0.85, x, y, r * 2.7);
    aura.addColorStop(0, paint(k[6]) + "83");
    aura.addColorStop(1, paint(k[6]) + "00");
    c.fillStyle = aura;
    c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    if (p.site !== 6) {
      c.fillStyle = paint(k[6]);
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      c.fill();
      if (p.route === 4 || (stars && p.contour === 3)) {
        c.fillStyle = paint(k[0]);
        c.beginPath();
        c.arc(x + 0.85 * r * cos(t * 0.55), y - 0.073 * r, r * 0.923, 0, tau);
        c.fill();
      }
      if (p.contour === 3 || stars) {
        c.strokeStyle = paint(k[6]) + "aa";
        c.lineWidth = 1;
        for (let j = 1; j < 4; j++) {
          c.beginPath();
          c.arc(x, y, r * (1 + j * 0.15), 0, tau);
          c.stroke();
        }
      }
    }
    // Clouds move at an angular speed independent of the near field.
    c.fillStyle = paint(k[6]);
    for (let i = 0; i < 18; i++) {
      const dx = rng() * w,
        y0 = line - rng() * h * 0.58;
      c.globalAlpha = 0.07 + 0.19 * rng();
      c.beginPath();
      c.ellipse(
        dx + d * (0.101 * sin(t * 0.35 + i) - 0.18 * m.yaw),
        y0,
        (0.04 + rng() * 0.42) * d,
        d * (0.0015 + rng() ** 3 * 0.009),
        0,
        0,
        tau,
      );
      c.fill();
    }
    c.globalAlpha = 1;
    if (p.site !== 18 && p.site !== 5) {
      for (let j = 0; j < 4; j++) {
        const f = 3 + j * 1.8;
        const rough =
          (p.site === 16 || p.site === 10 ? 1.65 : p.site === 19 ? 0.32 : 0.87) *
          (0.7 + p.shape[6]);
        c.beginPath();
        c.moveTo(0, line + 1);
        const n = p.contour === 1 ? 47 : 128;
        for (let l = 0; l <= n; l++) {
          const q = (((l / n) * w) / d) * f + m.yaw * (0.64 + 0.24 * j) + p.seed * 0.33;
          const v = 0.053 * sin(q) + 0.028 * sin(2.3 * q) + 0.011 * cos(4.9 * q) + 0.008 * rng();
          c.lineTo((l / n) * w, line - rough * d * max(0, 0.121 - 0.027 * j + v));
        }
        c.lineTo(w, line + 1);
        c.closePath();
        c.fillStyle = paint(blend(k[1], k[2], 0.089 * (j + 1)));
        c.fill();
      }
    }
  }
  if (p.site === 18) {
    c.fillStyle = paint(k[6]);
    for (let j = 0; j < 120; j++) {
      c.globalAlpha = 0.23 + 0.67 * rng();
      c.fillRect(rng() * w, rng() * h, 1 + rng() * 2, 1);
    }
    c.globalAlpha = 1;
    return;
  }
  if (line < h) {
    const f = c.createLinearGradient(0, line, 0, h);
    f.addColorStop(0, paint(blend(k[1], k[3], 0.22)));
    f.addColorStop(0.56, paint(blend(k[3], k[2], 0.16)));
    f.addColorStop(1, paint(blend(k[3], k[2], 0.78)));
    c.fillStyle = f;
    c.fillRect(0, line, w, h - line);
    if (sea || p.site === 1) {
      const high = paint(p.site === 1 ? k[5] : k[6]);
      for (let i = 0; i < 220; i++) {
        const fy = rng() ** 1.7,
          dx = rng(),
          vx = w * dx,
          vy = line + fy * (h - line);
        const spec = abs(vx - x) < (r + 0.21 * d * fy) * rng();
        c.fillStyle = spec ? high : i % 2 ? paint(k[2]) : paint(k[4]);
        c.globalAlpha = (spec ? 0.64 : 0.14) * (0.65 + 0.35 * sin(t + 8 * i));
        c.fillRect(
          vx + d * 0.025 * sin(i + t),
          vy,
          d * (0.013 + 0.12 * rng() * fy),
          max(0.7, d * 0.004 * fy),
        );
      }
      c.globalAlpha = 1;
    }
    const origin = m.view([0, m.base, 0]);
    const foot = (((d * 0.34 * m.f) / m.camera) * 3.25) / d;
    c.save();
    c.translate(origin[0], origin[1]);
    c.scale(1, max(0.145, m.sp + 0.074));
    const gradient = c.createRadialGradient(0, 0, 0, 0, 0, foot);
    gradient.addColorStop(0, paint(k[2]) + "cf");
    gradient.addColorStop(1, paint(k[2]) + "00");
    c.fillStyle = gradient;
    c.fillRect(-foot, -foot, 2 * foot, 2 * foot);
    c.restore();
  }
}

export function finish(m: World) {
  const { ctx: c, w, h, unit: d, p, t0: t } = m;
  const vignette = c.createRadialGradient(
    w * 0.5,
    h * 0.44,
    d * 0.27,
    w * 0.5,
    h * 0.53,
    max(w, h) * 0.63,
  );
  vignette.addColorStop(0, "#160d2500");
  vignette.addColorStop(1, "#150a254e");
  c.fillStyle = vignette;
  c.fillRect(0, 0, w, h);
  const rng = rand(p.seed * 3);
  c.fillStyle = paint(m.colors[6]);
  for (let j = 0; j < 37; j++) {
    const vx = w * rng() + sin(t * 0.4 + j) * d * 0.082,
      vy = h * rng() + d * 0.097 * cos(j * 3 + t * 0.49);
    c.globalAlpha = 0.36 + 0.27 * cos(j + t);
    const width = d * (0.001 + rng() ** 3 * 0.004);
    if (p.contour === 2) c.fillRect(vx, vy, width * 3, width * 0.44);
    else {
      c.beginPath();
      c.arc(vx, vy, width, 0, tau);
      c.fill();
    }
  }
  c.globalAlpha = 1;
}

function flower(m: World, x: number, y: number, z: number, r: number, s: number) {
  const o: V = [x, y, z];
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8 + 0.1 * sin(s);
    const b = (t: number, q: number, h: number) => add(o, circle(a + t, r * q, h * r));
    m.face(
      [o, b(-0.45, 0.67, 0.17), b(0, 1, 0.5 + 0.38 * sin(s)), b(0.45, 0.67, 0.17)],
      i % 3 ? 5 : 6,
      0.15,
    );
  }
  m.dot([x, y + 0.04, z], r * 0.16, 6);
}
function branches(m: World, pt: V, r: number, a: number, b: number, depth: number, l: number) {
  const dx = r * cos(a) * sin(b),
    dy = r * sin(a),
    dz = r * cos(b) * cos(a);
  const tip: V = [pt[0] + dx, pt[1] + dy, pt[2] + dz];
  m.line(pt, tip, depth ? 3 : 5, depth ? r * 0.16 : r * 0.11);
  if (depth > 0) {
    branches(m, tip, r * 0.63, a + 0.56, b - 0.78, depth - 1, l);
    branches(m, tip, r * 0.73, a - 0.48, b + 0.44, depth - 1, l);
  } else m.dot(tip, r * 0.16 * (1 + 0.5 * sin(l + a)), 6);
}
export function landscape(m: World) {
  const { p, act, t0: t, base: y, action } = m;
  const rng = rand(p.seed * 7 + 3);
  const n = [
    17, 19, 13, 30, 15, 17, 16, 16, 15, 12, 30, 18, 21, 14, 19, 14, 19, 17, 23, 18, 21, 16, 18, 22,
    18,
  ][p.site];
  const storm = act === 5 || act === 2 ? 1 : act === 3 ? 0.27 : 0.49;
  const rise = act === 3 ? 1 - m.u * 0.71 : 1;
  const drive = storm + 0.6 * action;
  for (let i = 0; i < n; i++) {
    // An annulus keeps the performance space open. The front edge remains below the subject.
    const a = (i * tau) / n + rng() * 0.126;
    const r = 2.23 + rng() * 2.25;
    const fade = max(0, min(1, 0.89 - 0.78 * sin(a + m.yaw)));
    const phase = t + 2 * a;
    const wave = sin(phase);
    const x = r * cos(a),
      z = r * sin(a);
    const size = 0.23 + 0.36 * rng();
    const H = (0.55 + 1.75 * rng()) * (0.24 + 0.76 * fade) * rise;
    const b = y - 0.094,
      d = 0.245 + size * 0.42;
    // A contact penumbra grounds each architectural bay before the raised faces draw.
    if (![5, 6, 15, 18, 19, 20, 23].includes(p.site)) {
      const uv = m.view([x, b, z]);
      if (uv[2] > 0.66) {
        const penumbra = (1.6 * size * m.f) / uv[2];
        const c = m.ctx;
        const aa = m.colors[2];
        c.save();
        c.translate(uv[0], uv[1]);
        c.scale(1, 0.115 + m.sp * 0.83);
        const g = c.createRadialGradient(0, 0, 0, 0, 0, penumbra);
        g.addColorStop(0, paint(aa) + "af");
        g.addColorStop(1, paint(aa) + "00");
        c.fillStyle = g;
        c.fillRect(-penumbra, -penumbra, 2 * penumbra, 2 * penumbra);
        c.restore();
      }
    }
    const col = [3, 3, 4, 4, 2][i % 5];
    const base: V = [x, b, z],
      tip: V = [x, b + H, z];
    switch (p.site) {
      case 0:
      case 11: {
        const rad = size * (p.site === 11 ? 1.49 : 1.95);
        const shift = drive * 0.48 * wave;
        m.tower(
          x + shift,
          b - 0.12,
          z,
          rad,
          0.18 + H * 0.073,
          col,
          p.site === 11 ? 6 : 4,
          rad * 0.96,
          p.site === 11 ? a : 0.785,
        );
        if (p.site === 0)
          m.box(x + shift, b + 0.067 + H * 0.073, z, rad * 1.18, 0.008, rad * 1.18, 1);
        else if (i % 3 === 0) m.tower(x + shift, b + 0.1, z, rad * 0.5, H * 0.39, 4, 5, 0.018);
        break;
      }
      case 1:
      case 17: {
        const shift = 0.38 * drive * wave;
        const k = p.site === 1 ? 6 : 4;
        m.tower(x + shift, b, z, size * 1.22, H, 2, k);
        m.tower(x + shift, b + H, z, size * 1.2, 0.083, p.site === 1 ? 5 : 4, k);
        m.tower(x + shift, b + H + 0.083, z, size * 1.21, 0.16, col, k);
        if (i % 2 === 0) m.tower(x + shift, b + H + 0.24, z, size * 0.89, 0.16, 3, k);
        break;
      }
      case 2:
      case 14: {
        m.box(x, b, z, d, H, d, col);
        const end: V = [x, b + H, z];
        const span = 1.15 + 0.35 * sin(phase) * drive;
        if (p.site === 2) {
          m.box(x, b + H, z, 0.7, 0.085, 0.7, 4);
          m.box(
            x + 0.5 * span * cos(a),
            b + H + 0.037,
            z + 0.5 * span * sin(a),
            span,
            0.064,
            0.216,
            2,
            a,
          );
          m.line([x, b + H + 0.47, z], end, 2, 0.025);
          m.line(
            [x, b + H + 0.47, z],
            [x + cos(a) * span, b + H + 0.067, z + sin(a) * span],
            5,
            0.017,
          );
        } else {
          for (let j = 0; j < 4; j++)
            m.line(
              [x - d * 0.33, b + H * (0.31 + j * 0.17), z + d * 0.5],
              [x + d * 0.33, b + H * (0.31 + j * 0.17), z + d * 0.5],
              6,
              0.039,
              0.89,
            );
          const cable = (q: number): V => [x + q, b + H + q * (q - 1.4) * 0.64, z + 0.4 * q];
          for (let j = 0; j < 6; j++) m.line(cable(j / 4), cable((j + 1) / 4), 2, 0.014);
          m.dot(cable((m.u * 2 + i * 0.32) % 1.5), 0.046, 5);
        }
        break;
      }
      case 3: {
        const bend = (u: number): V => [
          x + drive * 0.49 * u * u * wave,
          b + H * 1.6 * u,
          z + 0.15 * u,
        ];
        for (let j = 0; j < 5; j++) {
          const start = bend(j / 5),
            end = bend((j + 1) / 5);
          m.line(start, end, 2, 0.06);
          m.dot(end, 0.039, 4);
          if (j > 1) {
            const dir = j % 2 ? 1 : -1;
            m.face(
              [
                end,
                add(end, [0.32 * dir, 0.047, 0]),
                add(end, [0.65 * dir, 0.19 * wave * drive, 0.13]),
                add(end, [0.18 * dir, -0.08, 0]),
              ],
              i % 2 ? 3 : 4,
            );
          }
        }
        break;
      }
      case 4:
      case 12: {
        const height = H * (1 + 0.19 * drive * wave);
        m.tower(x, b, z, 0.178, height, col, 7, 0.112);
        m.tower(x, b + height, z, 0.227, 0.093, 4, 7);
        m.tower(x, b, z, 0.26, 0.22, 3, 7);
        if (p.site === 4) {
          const arc = (v: number): V => [
            x + 0.49 + 0.49 * cos(v),
            b + height + 0.09 + 0.49 * sin(v),
            z,
          ];
          for (let j = 0; j < 10; j++)
            m.line(arc((j * PI) / 10), arc(((j + 1) * PI) / 10), 4, 0.138);
          m.tower(x + 0.98, b, z, 0.178, height, 4, 7, 0.112);
        } else if (i % 3 === 0) m.box(x, b + height + 0.094, z, 1.12, 0.163, 0.4, 4, a);
        break;
      }
      case 5:
      case 18: {
        const j = phase * 0.34;
        const core: V = [x + 0.64 * cos(j), b + H + 0.39 * wave, z + 0.64 * sin(j)];
        const rad = size * 0.68;
        m.dot(core, rad, col);
        m.dot(add(core, [-rad * 0.18, rad * 0.24, -0.028]), rad * 0.78, 4, 0.54, -0.3);
        if (p.site === 5) m.line(base, core, 3, 0.014);
        for (let l = 0; l < 17; l++) {
          const q = (l * tau) / 17 + j;
          m.dot(add(core, circle(q, size * 1.37, sin(q) * size * 0.45)), 0.017, 6);
        }
        break;
      }
      case 6: {
        branches(m, base, H * 0.43, 1.46 + wave * 0.19, a, 3, t);
        break;
      }
      case 7:
      case 8: {
        const run = (f: number, q: number): V => [
          x + f,
          b + H * (0.54 + 0.36 * cos(2.2 * f + a + t * 0.24) + 0.05 * q * drive * wave),
          z + 0.34 * q,
        ];
        for (let j = -4; j < 4; j++) {
          const q = j * 0.32,
            r = q + 0.32;
          m.face([run(q, 0), run(r, 0), run(r, 1), run(q, 1)], col, 0.26);
          m.face([[x + q, b, z + 0.34], run(q, 1), run(r, 1), [x + r, b, z + 0.34]], 3);
          m.line(run(q, 1), run(r, 1), 4, 0.025);
        }
        break;
      }

      case 9: {
        m.box(x, b, z, 0.122, H, 0.122, 2);
        const angle = a + 0.56 * sin(phase * 0.74);
        const boom = (d: number, l: number): V => [
          x + cos(angle) * d,
          b + H + l,
          z + sin(angle) * d,
        ];
        m.box(x + cos(angle) * 0.46, b + H, z + sin(angle) * 0.46, 1.73, 0.071, 0.125, 5, angle);
        m.line(boom(-0.31, 0.06), boom(0, 0.42), 3, 0.023);
        m.line(boom(0, 0.42), boom(1.28, 0.06), 3, 0.023);
        const hook = boom(1, -H * (0.31 + 0.16 * wave));
        m.line(boom(1, 0), hook, 2, 0.014);
        m.box(hook[0], hook[1] - 0.215, hook[2], 0.39, 0.22, 0.22, i % 2 ? 3 : 5, angle);
        break;
      }
      case 10:
      case 16: {
        m.tower(x, b, z, size * 0.81, H * 1.23, col, i % 2 ? 5 : 6, size * 0.46, a);
        m.tower(x, b + 1.23 * H, z, size * 0.46, H * 0.35, 4, 5, 0.001, a);
        if (p.site === 10) {
          m.line(
            [x, b + H * 0.2, z + size * 0.67],
            [x, b + 1.565 * H, z],
            6,
            0.016,
            0.5 + 0.46 * sin(phase),
          );
          if (i % 2) m.tower(x + 0.26, b, z, 0.24, H * 0.73, 5, 5, 0.01);
        } else branches(m, [x, b + 1.58 * H, z], 0.19, 1.3 + wave * 0.14, a, 1, t);
        break;
      }
      case 13: {
        const r = size * 1.12;
        m.tower(x, b, z, 0.066, H, 4, 6, 0.033);
        for (let j = 0; j < 3; j++) {
          const v = (2 + drive) * t + (j * tau) / 3 + 3 * a;
          const wing = (l: number, k: number): V => [
            x + r * (l * cos(v) - k * sin(v)),
            b + H + r * (l * sin(v) + k * cos(v)),
            z + 0.12,
          ];
          m.face(
            [wing(0, 0), wing(0.41, 0.16), wing(1, 0), wing(0.36, -0.072)],
            i % 4 ? 6 : 5,
            0.22,
          );
        }
        m.dot([x, b + H, z + 0.11], 0.057, 2);
        break;
      }
      case 15: {
        const base = b + H + sin(phase * 0.63) * 0.286 * drive;
        m.tower(x, base - 0.43, z, 0.06, 0.44, 2, 6, size, a);
        m.tower(x, base, z, size, 0.073, 4, 6, size, a);
        m.tower(x, base + 0.07, z, 0.046, 0.49, 2, 5);
        m.tower(x, base + 0.29, z, 0.276, 0.52, 3, 6, 0);
        break;
      }
      case 19: {
        const v = a * 0.25 + 0.43 * wave;
        const sail = (q: number, t: number, s: number): V => [
          x + cos(v) * q - s * sin(v) + 0.36 * wave,
          b + 0.17 + t * H,
          z + sin(v) * q + s * cos(v),
        ];
        m.line(sail(-0.36, 0, 0), sail(0.35, 0, 0), 2, 0.089);
        m.line(sail(0, 0, 0), sail(0, 0.86, 0), 2, 0.014);
        m.face(
          [sail(0.026, 0.81, 0), sail(0.04, 0.07, 0), sail(size, 0.07, 0.09)],
          i % 3 ? 6 : 5,
          0.17,
        );
        m.face(
          [sail(-0.026, 0.68, 0), sail(-0.037, 0.08, 0), sail(-size * 0.58, 0.08, 0.09)],
          4,
          0.16,
        );
        break;
      }
      case 20: {
        const glow = sin(t * 0.94 + i) > 0.4 ? 6 : 5;
        m.box(x, b, z, 0.3, H, 0.3, 2);
        m.tower(x, b + H, z, 0.47, 0.28, i % 2 ? 3 : 4, 5, 0.06, a);
        m.line(tip, [x + 0.36, b + H - 0.19, z], 2, 0.017);
        m.tower(x + 0.36, b + H - 0.36, z, 0.113, 0.18, glow, 6);
        m.dot([x + 0.36, b + H - 0.278, z], 0.236, 5, 0.14, -0.25);
        break;
      }
      case 21: {
        m.tower(x, b, z, 0.163, H, col, 5, 0.031);
        const tilt = 0.55 + 0.49 * wave;
        const point = (u: number, w: number): V => [
          x + size * w * cos(u),
          b + H + size * (0.42 * w - sin(u) * w * cos(tilt)),
          z + size * w * sin(u) * sin(tilt),
        ];
        for (let j = 0; j < 9; j++)
          m.face(
            [tip, point((j * tau) / 9, 1), point(((j + 1) * tau) / 9, 1)],
            j % 2 ? 4 : 3,
            0.11,
          );
        m.line(tip, [x, b + H + 0.27, z + 0.22], 5, 0.033);
        break;
      }
      case 22: {
        for (let j = 0; j < 3; j++) {
          const h = (j + 1) * 0.186 + drive * (wave + 1) * H * (0.17 + 0.21 * j);
          m.tower(x, b + h, z, size * (1 - j * 0.18), 0.21, col, 5, size * 0.6, a + wave * 0.3);
        }
        break;
      }
      case 23: {
        m.tower(x, b + 0.141, z, size, 0.026, 3, 9);
        flower(m, x, b + 0.18, z, size * 0.74, phase);
        break;
      }
      case 24: {
        m.box(x, b, z, size, H, size, 4);
        m.tower(x, b + H, z, size * 0.76, 0.285 + wave * 0.165 * drive, col, 4, 0.016, 0.785);
        for (let j = 0; j < 3; j++)
          m.box(x, b + 0.162 + j * H * 0.26, z + size * 0.505, size * 0.46, 0.065, 0.017, 2);
        break;
      }
    }
  }
}
