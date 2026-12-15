import type { Draw } from "../spec";
import { World, type V, sin, cos, PI, tau, abs, max, circle, add, rand } from "./world";
import { sky, landscape, finish } from "./setting";

// Perform in a local frame so the body can actually cross the scene and turn around itself.
function perform(
  m: World,
  origin: V,
  scale: number,
  heading: number,
  bank: number,
  offset: number,
) {
  const { p, action: a, t0, act, u } = m;
  const t = t0 + offset;
  const ca = cos(heading),
    sa = sin(heading),
    cp = cos(bank),
    sp = sin(bank);
  const V = (x: number, y: number, z: number): V => {
    const dx = ca * x - sa * z,
      dz = sa * x + ca * z;
    return [
      origin[0] + scale * (cp * dx - sp * y),
      origin[1] + scale * (sp * dx + cp * y),
      origin[2] + scale * dz,
    ];
  };
  const { spokes: k, petals: n, shape: f } = p;
  const at = (q: number, r: number, y: number) => V(r * cos(q), y, r * sin(q));
  const open = [0.14, 0.29, 0.64, 0.25, 0.29, 0.81][act] * (0.62 + 0.38 * sin(u * PI)) + 0.43 * a;
  const flash = (pos: V, r: number) => {
    m.dot(pos, r * 3.3 * scale, 5, 0.13, 0.021);
    m.dot(pos, r * 1.46 * scale, 5, 0.41, 0.013);
    m.dot(pos, r * scale, 6, 1, -0.008);
  };
  switch (p.kind) {
    case 0: {
      const flutter = 1 + 0.27 * f[4];
      const wing = (v: number, u: number) => {
        const x = u * (1.33 - 0.47 * v + 0.22 * f[2]);
        const y =
          0.26 * sin(PI * v) +
          (0.31 + 0.22 * a) * abs(u) ** 1.68 * sin(flutter * t - v * 2.11 + abs(u) * 1.4) +
          0.11 * sin(v * 7 + u + t);
        return V(x, y, (0.5 - v) * 1.48 - abs(x) * (0.27 + 0.18 * f[6]));
      };
      for (const sign of [-1, 1]) {
        for (let i = 0; i < n; i++) {
          const b = (sign * i) / n,
            e = (sign * (i + 1)) / n;
          for (let j = 0; j < 5; j++) {
            const d = j / 5,
              g = (j + 1) / 5;
            m.face(
              [wing(d, b), wing(d, e), wing(g, e), wing(g, b)],
              (i + j) % k === 0 ? 5 : j === 0 ? 2 : i % 2 ? 4 : 6,
              0.08,
            );
            if (j === 0) m.line(wing(0, b), wing(0, e), 6, 0.018, 1, -0.013);
          }
        }
        flash(wing(0, sign), 0.042);
        for (let j = 0; j < 16; j++) {
          const tip = (q: number) =>
            V(
              sign * 0.13 + sin(t - q * 6) * 0.15,
              -0.08 + q * q * 0.18 * cos(t - q * 7),
              -0.73 - q * 1.4,
            );
          m.line(tip(j / 16), tip((j + 1) / 16), 5, 0.022 * scale * (1 - j / 17));
        }
      }
      flash(wing(0, 0), 0.079);
      break;
    }
    case 1: {
      const rows = 13;
      const curve = (s: number, i: number) => {
        const r =
          0.19 +
          (0.44 + 0.23 * f[4]) * sin(s * PI) ** 0.66 +
          0.138 * sin(s * tau * (1 + k * 0.16) + t) * sin(s * PI);
        const angle = (i * tau) / (2 * n) + s * (0.5 + f[3]) + t * 0.33;
        return at(angle, max(0.04, r * (i % 2 ? 0.86 : 1)), (s - 0.5) * (1.85 + 0.34 * f[0]));
      };
      for (let j = 0; j < rows; j++) {
        const u = j / rows,
          v = (j + 1 - 0.42 * open) / rows;
        for (let i = 0; i < 2 * n; i++) {
          const x = curve(u, i),
            y = curve(v, i),
            z = curve(v, i + 1),
            w = curve(u, i + 1);
          m.face([x, y, z, w], j % k === 1 ? 5 : i % 4 === 1 ? 4 : 6, -0.11);
          if (j % 3 === 0) m.line(x, w, 2, 0.009 * scale, 0.89);
        }
      }
      flash(V(0, 1.045, 0), 0.088);
      break;
    }
    case 2: {
      for (let j = 0; j < k; j++) {
        const elev = t * 0.47 + (j * PI) / k,
          az = j * 1.87 + t * 0.16;
        const R = 1.09 - (j * 0.38) / k;
        const band = (q: number, s: number) => {
          const r = R + s * 0.053;
          return V(
            cos(az) * r * cos(q) - sin(az) * sin(q) * r * sin(elev),
            r * sin(q) * cos(elev) + (j - (k - 1) / 2) * open * 0.16,
            sin(az) * r * cos(q) + cos(az) * sin(q) * r * sin(elev),
          );
        };
        const N = 28;
        for (let i = 0; i < N; i++) {
          const u = (i * tau) / N,
            v = ((i + 1) * tau) / N;
          const x = band(u, 1),
            y = band(v, 1);
          m.face([x, y, band(v, -1), band(u, -1)], j % 3 === 0 ? 5 : j % 2 ? 6 : 4, 0.12);
          m.line(x, y, 2, 0.014 * scale, 0.8);
          if (i % 7 === 0) flash(band(u + t * 0.63, 0.1), 0.044);
        }
      }
      flash(V(0, 0, 0), 0.159);
      break;
    }
    case 3: {
      const N = n * 3;
      for (let j = 0; j < N; j++) {
        const q = (j + 0.5) / N;
        const ang = j * 2.39996 + t * 0.26;
        const span = 0.57 + f[2] * 0.49;
        const r = 0.116 + 0.71 * q,
          tilt = 1.3 * 0.8 * (1 - q) - 0.36 * q + 0.46 * sin(t + q * 3) + open * 0.48;
        const petal = (s: number, b: number) =>
          at(
            ang + b * 0.31 * (1 + 0.55 * q),
            0.19 * r + s * r * span + open * 0.25,
            sin(tilt) * s + 0.1 * (1 - q) + abs(b) * 0.079 + 0.3 * (1 - q) - 0.28,
          );
        const ink = j % k === 0 ? 6 : j < N * 0.64 ? 5 : 4;
        for (const side of [-1, 1]) {
          m.face(
            [petal(0, 0), petal(0.62, side), petal(1.15, 0), petal(0.61, 0)],
            ink,
            side * 0.15,
          );
        }
        m.line(petal(0.12, 0), petal(0.61, 0), 6, 0.009 * scale);
        if (j % 3 === 0) flash(petal(1.15, 0), 0.021);
      }
      flash(V(0, 0.27, 0), 0.112);
      break;
    }
    case 4: {
      const N = n;
      for (let i = 0; i < N; i++) {
        const ang = (i * tau) / N;
        const cage = (u: number, q: number) => {
          const rad = 0.28 + sin(u * PI) * (0.37 + 0.3 * open + 0.088 * cos(2 * t + 2 * ang));
          return at(q + 0.53 * sin(u * PI) * sin(t + 0.75), rad, (u - 0.5) * 1.88);
        };
        for (let j = 0; j < 7; j++) {
          const q = j / 7,
            z = (j + 1) / 7,
            d = ang + (tau / N) * (0.68 - 0.49 * open);
          const y = cage(q, ang),
            w = cage(z, ang);
          m.line(y, w, 2, 0.038 * scale);
          m.face([y, w, cage(z, d), cage(q, d)], i % 3 ? 4 : 5, 0.17, 0.77);
          if (j === 0 || j === 6) m.line(y, cage(q, ang + tau / N), 6, 0.047 * scale);
        }
        flash(cage(0.5, ang), 0.03);
      }
      flash(V(0, 0.186 * cos(t), 0), 0.231 + 0.06 * cos(t));
      for (let j = 0; j < 9; j++) {
        const ang = j * 2.4 + t * 0.26;
        m.line(V(0, -0.73, 0), at(ang, 0.18, -1.18 - 0.16 * sin(t + j)), 5, 0.022);
      }
      break;
    }
    case 5: {
      const num = n * 2 + 5;
      for (let i = 0; i < num; i++) {
        const q = (i * tau) / num + t * 0.62,
          d = 0.74 + (0.13 + 0.24 * a) * cos(q * k - t),
          phi = sin(3 * q - t);
        const fish = (l: number, b: number, y: number) =>
          at(q + l * 0.22, d + b * 0.13, 0.28 * sin(k * q + t) + open * phi * 0.43 + y * 0.14);
        const head = fish(0.85, 0, 0),
          tail = fish(-0.77, 0, 0);
        for (const side of [-1, 1]) {
          m.face(
            [head, fish(0, side, 0), tail, fish(0.13, 0, 0.98)],
            i % 4 === 0 ? 5 : 6,
            0.22 * side,
          );
          m.face([head, fish(0, side, 0), tail, fish(0.13, 0, -0.98)], i % 3 === 0 ? 5 : 4, -0.15);
        }
        m.face([tail, fish(-1.28, 0, 0.65), fish(-1.28, 0, -0.65)], 2);
        flash(head, 0.026);
      }
      break;
    }
    case 6: {
      const steps = n * 2 + 5;
      for (const strand of [0, 1]) {
        for (let j = 0; j < steps; j++) {
          const s = (j + 0.5) / steps;
          const angle = s * tau * (1.3 + 0.34 * f[1] - 0.34 * open) + strand * PI + t * 0.36;
          const radius = 0.57 + 0.19 * cos(s * tau + t) + strand * 0.063;
          const rail = (q: number, o: number, y: number) =>
            at(angle + q * 0.158, radius + o * 0.21, (s - 0.5) * 1.97 + y);
          const b = rail(-1, 1, 0),
            c = rail(1, 1, 0);
          m.face([b, c, rail(1, -1, 0), rail(-1, -1, 0)], strand ? 6 : 5, 0.09);
          m.face([b, c, rail(1, 1, -0.038), rail(-1, 1, -0.038)], strand ? 3 : 2);
          if (j % 2 === 0) {
            m.line(b, rail(-1, 1, 0.139), 2, 0.012 * scale);
            flash(rail(-1, 1, 0.139), 0.027);
          }
          if (!strand && j % 3 === 0)
            m.line(
              rail(0, -1, 0),
              at(angle + PI, radius - 0.21, (s - 0.5) * 1.97),
              4,
              0.027 * scale,
            );
        }
      }
      break;
    }
    case 7: {
      for (let i = 0; i < k; i++) {
        const W = t + (i * tau) / k;
        const knot = (u: number) => {
          const a = 5.3 * u + W,
            r = 0.25 + 0.54 * sin(PI * u) + 0.33 * open;
          return V(cos(a) * r, -0.84 + u * 1.69 + 0.24 * cos(a * 1.6), r * sin(a));
        };
        for (let j = 0; j < 24; j++) {
          const u = (j + 0.1) / 24,
            v = (j + 1.1) / 24;
          const q = knot(u);
          m.line(q, knot(v), i % 2 ? 4 : 3, 0.018 * scale);
          const r = (0.033 + 0.053 * ((sin(u * 9 - t * 1.12) + 1) * 0.5)) * scale;
          m.dot(q, r, i % 3 ? 5 : 6);
          m.dot(add(q, [-r * 0.26, r * 0.33, 0]), r * 0.32, 6, 0.83, -0.012);
        }
        flash(knot(1), 0.074);
      }
      break;
    }
    case 8: {
      const N = n + 1;
      const crystal = (q: number, s: number, j: number) => {
        const phase = t + (tau * j) / N;
        const h = (1 - abs(s)) ** 0.66;
        return at(
          q + s * 0.31,
          (0.94 * h + 0.21 * open) * (0.91 + 0.188 * sin(phase * 2)),
          s * 1.08 + sin(phase) * 0.12 * open,
        );
      };
      for (let i = 0; i < N; i++) {
        const q = (i * tau) / N,
          b = q + tau / N;
        for (let j = 0; j < 5; j++) {
          const y = j * 0.4 - 1,
            z = y + 0.4,
            e = q + (j % 2 ? 0.17 : 0),
            x = b + (j % 2 ? 0.17 : 0);
          const r = q + (j % 2 ? 0 : 0.17),
            o = b + (j % 2 ? 0 : 0.17);
          const v = crystal(e, y, i),
            w = crystal(x, y, i),
            d = crystal(r, z, i),
            c = crystal(o, z, i);
          m.face([v, d, w], i % 3 ? 4 : 5, 0.09, 0.92);
          m.face([d, c, w], j % k === 1 ? 5 : 6, -0.09, 0.83);
          m.line(v, d, 6, 0.011 * scale, 0.79);
        }
      }
      flash(V(0, 0.2 * cos(t), 0), 0.143);
      break;
    }
    case 9: {
      const N = n * 3;
      const lyre = (s: number, b: number) => {
        const q = (s - 0.5) * (2.25 + 0.61 * open);
        const d = sin(s * PI * 3 + t) * 0.26;
        return V(
          sin(q) * (0.46 + 0.62 * b),
          -0.85 + 1.42 * b + 0.3 * cos(q) + d * b,
          cos(q * 2 + t * 0.31) * 0.47 * (b - 0.42),
        );
      };
      for (let i = 0; i < N; i++) {
        const q = i / N,
          v = (i + 1) / N;
        const x = lyre(q, 0),
          y = lyre(q, 1);
        const mid = lyre(q, 0.5);
        mid[2] += (0.036 + 0.25 * a) * scale * sin(t * 4.1 + 13 * q);
        m.line(x, mid, i % k ? 6 : 5, 0.011 * scale);
        m.line(mid, y, i % k ? 6 : 5, 0.011 * scale);
        m.line(x, lyre(v, 0), 2, 0.068 * scale);
        m.line(y, lyre(v, 1), 5, 0.043 * scale);
        if (i % 2 === 0) flash(y, 0.033);
        if (i % k === 0) m.line(x, y, 2, 0.046 * scale);
      }
      m.line(lyre(1, 1), lyre(1, 0), 2, 0.056 * scale);
      break;
    }
  }
}

export const draw: Draw = (ctx, w, h, project, shot, u, x, y, action) => {
  ctx.save();
  const m = new World(ctx, w, h, project, shot, u, x, y, action);
  const { t0, act, p, base } = m;
  const rng = rand(p.seed + 84);
  const t = t0 + p.shape[3] * 0.68;
  const k = p.spokes;
  const pulse = 0.5 - 0.5 * cos(PI * u);
  const close = act === 1;
  const arc = act === 5;
  const width = close ? 0.54 : 1;
  const scale = [1.04, 1.23, 0.84, 0.69, 0.97, 0.8][act] * (0.91 + 0.12 * p.shape[9]);
  const turn = t0 * 0.24 * (0.71 + p.shape[5]) + p.shape[8] * 1.2;
  let heading = turn,
    tilt = 0.09 + 0.16 * sin(t),
    r = scale;
  const pt: V = [0.16 * sin(t), 0.17 + 0.136 * cos(t), 0.08 * sin(t * 0.93)];
  sky(m);
  landscape(m);
  // A different physical itinerary runs through each landscape and remains legible on a seek.
  switch (p.route) {
    case 0: {
      pt[1] += 0.44 * (pulse - 0.36);
      for (let i = 0; i < 16; i++) {
        const q = (tau * i) / 16;
        m.line(circle(q, 1.38, base), circle(q, 1.29, 2.8), 6, 0.013, 0.18);
        m.dot(circle(q, 1.36, base + ((3.48 * rng() + u * 2.8) % 3.48)), 0.027, 6);
      }
      break;
    }
    case 1: {
      pt[0] = 0.24 * cos(t);
      r *= 1 + 0.083 * sin(t * 2);
      for (let j = 0; j < 4; j++) {
        const y = (j * 0.25 + u * 0.91) % 1;
        for (let l = 0; l < 36; l++) {
          const q = (l * tau) / 36;
          const echo = (q: number) =>
            add(pt, circle(q, 1 + 1.4 * y, -0.62 * y + 0.2 * cos(q * k + t)));
          m.line(echo(q), echo(q + 0.105), j % 2 ? 6 : 5, 0.022, 0.7 * (1 - y));
        }
      }
      break;
    }
    case 2: {
      pt[0] = 0.54 * width * sin(t * 0.71);
      pt[2] = 0.33 * cos(t * 0.86);
      tilt = 0.285 * cos(t * 0.71);
      for (let i = 0; i < 41; i++) {
        const q = (rng() + u) % 1,
          y = 2.8 * rng() - 0.95,
          z = 2 * rng() - 1;
        m.line([(q - 0.5) * 5, y, z], [(q - 0.5) * 5 + 0.32, y + 0.016, z], 6, 0.011, 0.38);
      }
      break;
    }
    case 3: {
      pt[1] += 0.28 * cos(t);
      tilt = sin(t) * 0.35;
      for (let i = 0; i < 18; i++) {
        const x = i * 0.19 - 1.6,
          d = 0.18 * cos(t + x * 3.3);
        for (let j = 0; j < 6; j++) {
          const ripple = (z: number): V => [x, base + 0.16 + d + 0.06 * cos(z * 4 + t), z];
          m.line(
            ripple(j * 0.43 - 1),
            ripple((j + 1) * 0.43 - 1),
            i % 4 === 0 ? 5 : 6,
            0.014,
            0.61,
          );
        }
      }
      break;
    }
    case 4: {
      pt[0] = 0.54 * width * cos(t);
      pt[2] = 0.42 * sin(t);
      heading += t * 0.56;
      for (let i = 0; i < 72; i++) {
        const q = (tau * i) / 72;
        const orbit = (v: number): V => [1.48 * cos(v), 0.57 * sin(v) + 0.12, 1.17 * sin(v)];
        m.line(orbit(q), orbit(q + tau / 72), 6, 0.012, 0.57);
        if (i % 12 === 0) m.dot(orbit(q + t), 0.053, 5);
      }
      break;
    }
    case 5: {
      const flight = abs(cos(PI * u * 1.57));
      pt[1] = 0.72 * flight * flight - 0.07;
      tilt = 0.33 * sin(t);
      for (let i = 0; i < 60; i++) {
        const s = (u * 1.75 + rng() * 0.4 + 0.18) % 1;
        m.dot(circle(i * 2.39996, s * 1.88, base + 3.1 * s * (1 - s)), 0.026, 6);
      }
      break;
    }
    case 6: {
      const phase = sin(PI * u) ** 0.73;
      r *= 0.547;
      const offset: V = [0.99 * cos(t) * phase, 0.49 * sin(t) * phase, 0.94 * sin(t) * phase];
      perform(m, add(pt, [-offset[0], -offset[1], -offset[2]]), r, -heading, -tilt, PI);
      pt[0] += offset[0];
      pt[1] += offset[1];
      pt[2] += offset[2];
      break;
    }
    case 7: {
      pt[0] = 0.45 * cos(t) * width;
      pt[1] = 0.41 - 0.38 * sin(t) ** 2;
      tilt = 0.54 * cos(t);
      for (const sign of [-1, 1]) {
        const point: V = [1.58 * sign, -0.22, 0];
        const ink = sign === 1 ? 5 : 6;
        m.line([point[0], base, 0], point, 2, 0.021);
        m.dot(point, 0.12, ink);
        for (let i = 0; i < 16; i++) {
          const a = (tau * i) / 16;
          m.dot(add(point, [0, 0.25 * cos(a + t), 0.25 * sin(a + t)]), 0.015, ink, 0.86);
        }
      }
      break;
    }
    case 8: {
      tilt = -0.22 + 0.4 * pulse;
      heading += 0.56 * pulse;
      for (let i = 0; i < 64; i++) {
        const q = (i * tau) / 64;
        const halo = (q: number): V => [
          1.28 * cos(q),
          0.07 + 1.32 * sin(q),
          -0.16 + 0.35 * sin(2 * q + t),
        ];
        m.line(halo(q), halo(q + tau / 64), 6, 0.018, 0.84);
        if (i % 8 === 0) m.dot(halo(q + t * 0.71), 0.042, 5);
      }
      break;
    }
    case 9: {
      const f = 1 - pulse;
      pt[1] = 0.52 * f;
      pt[0] = 0.4 * f * cos(t);
      pt[2] = 0.53 * f * sin(t);
      heading += 1.37 * t;
      for (let j = 0; j < 69; j++) {
        const q = j / 69;
        m.dot(
          circle(t + q * tau * 2.32, 1.34 + 0.23 * sin(t), q * 2.38 - 1.07),
          0.012 + 0.021 * q,
          j % 3 ? 6 : 5,
        );
      }
    }
  }
  // The off-axis low angles of the first act give way to a plan view of the response.
  if (act === 2 || arc || p.contour === 3) {
    const N = arc ? 8 * k : 26;
    for (let i = 0; i < N; i++) {
      const q = (tau * i) / N;
      const radius = 1.26 + 0.34 * cos(2 * t + k * q);
      m.line(
        circle(q, radius, base + 0.16),
        circle(q, radius + 0.25 + 0.17 * sin(q * 7 + t), base + 0.16),
        i % k ? 6 : 5,
        0.023,
        0.78,
      );
      if (arc || act === 2) {
        const A = circle(q - t * 0.22, radius, base + 0.17);
        const B = add(A, [0, 0.24 + 0.27 * (1 + sin(t + q * k)), 0]);
        m.line(A, B, 3, 0.033);
        m.dot(B, 0.041, 6);
      }
    }
  }
  // At the final release, the landmark sends out a constellation of kinetic echoes.
  if (act === 3) {
    const N = 3 + (p.spokes % 3);
    const wobble = 0.16 * sin(t * 0.56) + 0.24;
    for (let j = 0; j < N; j++) {
      const q = (j * tau) / N + t * 0.53;
      const ghost = circle(q, 1.16 + 0.63 * pulse, 0.08 + 0.58 * sin(q * 2 + t));
      const alpha = 0.087 + 0.123 * pulse;
      perform(m, ghost, alpha, heading + q, tilt + wobble, q);
      m.line(ghost, pt, 6, 0.009, 0.43);
    }
  }
  if (act === 4) {
    // A second view through a moving helical lattice.
    const N = 40 + p.spokes * 3;
    for (let i = 0; i < N; i++) {
      const q = (i * tau) / N;
      const path = (q: number, h: number): V =>
        circle(q + t * 0.19, 1.81 + 0.13 * sin(4 * q + t + h), 0.27 * sin(q * k + t) + h);
      const b = path(q, -0.55);
      const v = path(q + t * 0.04, 0.84);
      if (i % 3 === 0) m.line(b, v, i % 2 ? 4 : 6, 0.016, 0.61);
      m.line(b, path(q + tau / N, -0.55), 5, 0.021, 0.71);
      m.dot(v, 0.021, 6);
    }
  }
  perform(m, pt, r, heading, tilt, 0);
  m.flush();
  finish(m);
  ctx.restore();
};
