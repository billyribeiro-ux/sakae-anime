import type { Draw } from "../spec";
export { toggle, pulse, silence } from "./audio";
const { PI, cos, sin, min, max, exp, floor, abs } = Math;
const tau = 2 * PI;
type Color = CanvasGradient | string;
export const draw: Draw = (c, w, h, p, s, u, x, y, action, incoming) => {
  const { panel: k, notes, grains: n, sign, phase } = s;
  const [ink, dim, metal, pink, pearl, sky] = s.tint;
  const colors = [metal, pink, pearl, sky];
  const lead = incoming ?? p.scenes.at(p.scenes.indexOf(s) - 1)!.blend;
  const bar = ((u * (s.seconds + lead) - lead) * 16) / s.seconds;
  const beat = floor(bar),
    within = bar - beat,
    hit = exp(-within * 4);
  const dt = sign * u * tau + phase + (x - 0.5) * 0.84;
  const accent = (notes[(beat + 16) % 16] - p.root) / 18;
  const W = (w * 500) / min(w, h),
    H = (h * 500) / min(w, h);
  const d = 1 + action * 0.13;
  c.save();
  c.scale(w / (2 * W), h / (2 * H));
  c.translate(W, H);
  const grad = (X: number, Y: number, U: number, V: number, ...inks: string[]) => {
    const g = c.createLinearGradient(X, Y, U, V);
    inks.forEach((a, i) => g.addColorStop(i / (inks.length - 1), a));
    return g;
  };
  const glow = (a: number, b: number, r: number, col: string, bright = 0.48) => {
    const g = c.createRadialGradient(a, b, 0, a, b, r);
    g.addColorStop(0, col);
    g.addColorStop(0.4, col + "57");
    g.addColorStop(1, col + "00");
    c.save();
    c.globalAlpha *= bright;
    c.fillStyle = g;
    c.fillRect(a - r, b - r, 2 * r, 2 * r);
    c.restore();
  };
  const ellipse = (a: number, b: number, r: number, z = r, rot = 0) => {
    c.beginPath();
    c.ellipse(a, b, r, z, rot, 0, tau);
  };
  const orb = (color: Color, a: number, b: number, r: number, z = r, rot = 0) => {
    ellipse(a, b, r, z, rot);
    c.fillStyle = color;
    c.fill();
  };
  const pen = (col: Color, l: number) => {
    c.strokeStyle = col;
    c.lineWidth = l;
    c.stroke();
  };
  const ring = (col: Color, l: number, a: number, b: number, r: number, z = r, rot = 0) => {
    ellipse(a, b, r, z, rot);
    pen(col, l);
  };
  const box = (col: Color, a: number, b: number, width: number, height: number, r = 0) => {
    c.fillStyle = col;
    c.beginPath();
    c.roundRect(a, b, width, height, r);
    c.fill();
  };
  const line = (col: Color, l: number, a: number, b: number, f: number, g: number) => {
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(f, g);
    pen(col, l);
  };
  const rotate = (a: number, b: number, t: number) => {
    c.save();
    c.translate(a, b);
    c.rotate(t);
  };
  const each = (m: number, fn: (i: number, v: number) => void) => {
    for (let i = 0; i < m; i++) fn(i, i / m);
  };
  const trail = (a: number) => exp(-((bar - a + 32) % 16) * 0.83);
  const brass = (a: number, b: number, width: number) =>
    grad(a, b, a + width, b, dim, metal, pearl, metal, dim, ink, metal);
  const key = (i: number) => notes[i % 16] - p.root;
  const high = k === 3 || k === 10 || k === 14;
  const dark = high ? ink : pearl;
  const back = high ? pearl : ink;
  box(grad(-W, -H, W, H, back, high ? pearl : dim, back), -W, -H, W * 2, H * 2);
  if (!high) glow((x - 0.5) * W, (y - 0.5) * H, 786, colors[s.accent], 0.13 + 0.25 * action);
  each(106, (i, v) => {
    const a = 2 * W * cos(i * 335.146 + phase) * 0.51,
      b = H * sin(i * 124.409 + phase) * 1.08 + 26 * cos(v * 6 + dt);
    orb(dark + "65", a, b, 1.2 + 0.88 * sin(dt + i));
  });
  c.lineCap = "round";
  c.lineJoin = "round";
  c.translate(69 * (x - 0.5), 67 * (y - 0.5));
  c.scale(1 + 0.032 * action, 1 + 0.032 * action);
  const radius = 384 + 37 * (y - 0.5);
  switch (k) {
    case 0:
      each(26, (i, v) => {
        const angle = i * 0.45 + dt;
        ring(
          colors[i % 4],
          1.4 + (i % 3),
          75 * cos(angle * 0.6),
          42 * sin(angle),
          radius * (0.15 + 0.92 * v),
          radius * (0.13 + 0.48 * v),
          angle * 0.72,
        );
      });
      orb(metal, 0, 0, 51 + hit * 18);
      glow(0, 0, 237, pearl);
      break;
    case 1:
    case 4:
    case 18: {
      const gap = (W * 1.64) / 16;
      each(16, (i, v) => {
        const a = (v - 0.47) * W * 1.64,
          m = trail(i),
          len = (0.38 + key(i) / 32) * H;
        const top = -H * 0.66 + 0.084 * H * sin(8 * v + dt);
        rotate(a, top, k === 1 ? 0.056 * sin(dt + i) : 0);
        if (k === 1) {
          line(pearl + "ac", 1.8, 0, -H, 0, 0);
          orb(pearl, 0, -6, 5);
          box(
            grad(
              -gap * 0.3,
              0,
              gap * 0.3,
              0,
              sky + "66",
              pearl + "bc",
              metal + "18",
              sky + "45",
              pearl + "9c",
            ),
            -gap * 0.26,
            0,
            gap * 0.52,
            len * 1.5,
            13,
          );
          ring(pearl, 2, 0, len * 1.5 - 9, gap * 0.25, 6);
          orb(metal, 0, len * 1.5 - 9, gap * 0.14);
          glow(0, len * 1.5, 89, sky, m);
        } else if (k === 4) {
          const end = len * 1.35;
          box(brass(-gap * 0.43, 0, gap * 0.86), -gap * 0.43, H * 1.46 - end, gap * 0.86, end, 5);
          orb(ink, 0, H * 1.46 - end, gap * 0.43, gap * 0.119);
          ring(pearl, 2, 0, H * 1.46 - end, gap * 0.43, gap * 0.119);
          box(ink, -gap * 0.29, H * 1.29, gap * 0.58, 38, 3);
          glow(0, H * 1.46 - end, 106, metal, m);
        } else {
          const offset = sin(dt * 3 + i) * gap * 0.14 + gap * 0.19 * m;
          c.beginPath();
          c.moveTo(0, H * 1.37);
          c.quadraticCurveTo(-offset, H, offset, H * 1.23 - len);
          pen(grad(0, H * 1.37, 0, 0, ink, colors[i % 4], pearl), 6 + 3 * sin(dt + i));
          orb(colors[i % 4], offset, H * 1.23 - len, gap * 0.19, 47, offset * 0.012);
          glow(offset, H * 1.23 - len, 110, pearl, m);
        }
        c.restore();
      });
      break;
    }
    case 2:
    case 12:
      each(k === 2 ? 42 : 21, (i, v) => {
        c.beginPath();
        each(100, (j, z) => {
          const a = (z - 0.5) * W * 1.85;
          const b =
            (v - 0.5) * H * (k === 2 ? 0.64 : 1.38) +
            (k === 2
              ? 208 * sin(z * tau * 1.6 + dt + v * 3) * sin(PI * z) +
                55 * cos(dt * 2 + z * n + v * 7)
              : 186 * sin(z * 28 - dt * 3) * exp(-(((z - 0.5) * 6) ** 2)) * sin(v * 8 + dt));
          c.lineTo(a, b);
        });
        pen(
          grad(-W, 0, W, 0, ink, colors[i % 4], pearl, colors[(i + 1) % 4], ink),
          k === 2 ? 1.85 : 4,
        );
      });
      break;
    case 3:
      rotate(0, 0, -0.09 + 0.07 * cos(dt));
      each(16, (i, v) => {
        const gap = W * 0.108,
          a = (v - 0.5) * gap * 16,
          m = trail(i);
        const z = H * (0.56 + key(i) * 0.017) + sin(dt + i) * 29;
        box(m > 0.5 ? pink : ink, a, -z * 0.54, gap * 0.9, z, 6);
        box(metal, a + gap * 0.08, z * 0.46 - 29, gap * 0.73, 7);
        orb(pearl, a + gap * 0.45, -z * 0.39, 5);
        if (i % 7 !== 2 && i % 7 !== 6 && i !== 15)
          box(metal, a + gap * 0.72, -H * 0.52, gap * 0.44, H * 0.48, 5);
        orb(ink, a + gap * 0.45, H * 0.56 + 49 * sin(dt + i) - 122 * m, 9 + m * 12);
      });
      c.restore();
      break;
    case 5:
      each(142, (i, v) => {
        const t = v * 24 + dt * 0.34,
          r = 23 + v * 404;
        const a = cos(t) * r,
          b = sin(t) * r;
        const size = (12 + v * 103) * (0.87 + 0.14 * sin(dt + v * 8));
        orb(grad(a - size, b, a + size, b, ink, colors[i % 4], pearl), a, b, size, 6 + v * 21, t);
        ring(ink, 1.7, a, b, size, 6 + v * 21, t);
      });
      break;
    case 6:
      c.beginPath();
      each(16, (i, v) => {
        const a = (v - 0.47) * W * 1.67,
          b = H * (key(i) / 14 - 0.51) + 54 * sin(dt + i);
        c.lineTo(a, b);
      });
      pen(pearl + "ac", 2);
      each(16, (i, v) => {
        const a = (v - 0.47) * W * 1.67,
          b = H * (key(i) / 14 - 0.51) + 54 * sin(dt + i);
        const m = trail(i);
        line(pearl + "44", 1, a, b, a, H * 0.61);
        glow(a, b, 88 + 112 * m, colors[i % 4], 0.34 + m * 0.55);
        orb(pearl, a, b, 9 + 17 * m);
        ring(colors[i % 4], 2, a, b, 25 + 38 * m);
      });
      break;
    case 7:
      each(26, (i, v) => {
        const f = (v + u * 0.54) % 1;
        rotate(70 * sin(f * 5 + dt), 37 * cos(f * 7 + dt), v * 2 + dt * 0.31);
        const r = f * f * 780 + 28;
        c.beginPath();
        c.roundRect(-r, -r, r * 2, r * 2, r * 0.2);
        pen(colors[i % 4], 1 + 7 * f);
        c.restore();
      });
      break;
    case 8:
    case 10:
    case 13:
      each(n * 2, (i, v) => {
        rotate(0, 0, v * tau + dt * 0.27);
        const z = 1 + 0.11 * sin(dt * 2 + i * 0.91);
        if (k === 10) {
          box(brass(-25, 0, 50), -25, 78, 50, 312 * z, 22);
          orb(ink, 0, 386 * z, 24, 18);
          orb(pink, 0, 395 * z, 13);
        } else if (k === 8) {
          c.beginPath();
          c.moveTo(0, 30);
          c.bezierCurveTo(-128, 230, -61, 279, 0, 435 * z);
          c.bezierCurveTo(61, 279, 128, 230, 0, 30);
          c.fillStyle = grad(0, 0, 0, 420, ink, colors[i % 4], metal);
          c.fill();
          pen(ink, 4);
          orb(ink, 0, 312, 15, 35);
          orb(pearl, 0, 312, 8);
        } else {
          const r = 210 * z;
          orb(colors[i % 4] + "85", 0, r, r * 0.31, r, 0.28);
          ring(pearl + "a3", 1.4, 0, r, r * 0.31, r, 0.28);
        }
        c.restore();
      });
      orb(ink, 0, 0, 106);
      ring(metal, 6, 0, 0, 106);
      orb(pearl, 0, 0, 34 + 14 * hit);
      break;
    case 9:
      each(16, (i, v) => {
        const q = 0.74 * sin(dt * (1 + v * 0.49) + i * 0.12),
          r = H * (0.73 + v * 0.61),
          a = (v - 0.47) * W * 0.83;
        rotate(a, -H * 0.71, q);
        line(pearl, 1.8, 0, 0, 0, r);
        orb(brass(-27, r, 54), 0, r, 27);
        glow(0, r, 117, sky, trail(i));
        c.restore();
      });
      break;
    case 11:
      each(7, (i, v) => {
        const a = W * (v - 0.43) * 1.68,
          b = H * 0.36,
          r = W * 0.066,
          top = -H * (0.25 + key(i) * 0.026) + 18 * cos(i + dt);
        const z = 8 * sin(dt * 4 + i);
        c.beginPath();
        c.moveTo(a - r + z, top);
        c.lineTo(a - r, b - r);
        c.arc(a, b - r, r, PI, 0, true);
        c.lineTo(a + r - z, top);
        pen(brass(a - r, 0, r * 2), 18);
        line(metal, 16, a, b, a, b + 101);
        orb(sky, a, top + 29, r * 0.52);
        glow(a, top + 29, 139, sky, 0.17 + 0.7 * trail(i) + 0.54 * trail(7 + i));
      });
      break;
    case 14:
      each(54, (i, v) => {
        const a = (v - 0.5) * W * 1.64,
          b = H * (0.14 + 0.5 * (0.5 + 0.5 * sin(dt + v * n)) * sin(v * PI));
        rotate(a, 0, 0.17 * cos(dt + v * 12));
        box(i % 6 ? ink : pink, -5, -b, 10, b * 2);
        orb(pink, 0, -b - 28, 5 + 3 * sin(v * 18 + dt));
        c.restore();
      });
      break;
    case 15:
      c.rotate(dt * 0.4);
      each(16, (i, v) => {
        const r = 79 + 22 * i;
        ring(metal + "82", 1.7, 0, 0, r);
        each(6, (j, z) => {
          const angle = tau * z + key((i + j) % 16) * 0.068;
          orb(colors[(i + j) % 4], r * cos(angle), r * sin(angle), 6 + i * 0.37);
        });
        if ((v * 16) % 3 === 0) ring(pearl + "68", 3, 0, 0, r + 5);
      });
      orb(metal, 0, 0, 62);
      orb(ink, 0, 0, 31);
      c.rotate(-dt * 0.4);
      line(pearl, 5, 0, 0, 434, 0);
      break;
    case 16:
      each(112, (i, v) => {
        const a = (v - 0.5) * W * 2.05,
          b = (((((i * 7351.127) % 1) + u * (1 + (i % 4) * 0.5)) % 1) - 0.5) * H * 2.8;
        line(grad(a, b - 182, a, b, ink + "00", colors[i % 4]), (i % 4) + 1, a, b - 182, a, b);
        orb(pearl, a, b, 3 + (i % 6));
        if (i % 9 === 0) glow(a, b, 106, sky, 0.37);
      });
      break;
    case 17:
      each(16, (i, v) => {
        const ang = v * tau + dt * 0.42;
        const a = radius * cos(ang),
          b = 0.62 * radius * sin(ang),
          r = 36 + 26 * (1 + sin(ang)) * 0.5 + 12 * trail(i);
        const g = c.createRadialGradient(a - r * 0.46, b - r * 0.62, 1, a, b, r);
        g.addColorStop(0, pearl);
        g.addColorStop(0.4, colors[i % 4]);
        g.addColorStop(1, ink);
        orb(g, a, b, r);
        ring(metal, 2, a, b, r * 1.28, r * 0.31, ang);
      });
      break;
    default: {
      const a = 2 + floor(n / 4),
        b = 6 + s.accent;
      each(2500, (i) => {
        const xx = (((i * 97.14862) % 1) - 0.5) * 2,
          yy = (((i * 13.97733) % 1) - 0.5) * 2;
        const f =
          cos(a * xx * PI + dt * 0.54) * cos(b * yy * PI) -
          cos(b * xx * PI) * cos(a * yy * PI + dt * 0.36);
        const r = max(0.25, 3.8 - abs(f) * 3.2);
        orb(i % 2 ? sky : pearl, xx * W * 0.84 + 9 * sin(dt + i), yy * H * 0.82, r);
      });
    }
  }
  c.restore();
  // A narrow transport light follows the same sixteen steps as the sound engine.
  const step = min(w * 0.048, h * 0.052);
  c.fillStyle = dark;
  each(16, (i, v) => {
    const r = step * (0.052 + 0.083 * trail(i)) * d;
    orb(i === (beat + 16) % 16 ? pink : dark, w * 0.5 + (v - 0.469) * 16 * step, h * 0.951, r);
  });
  glow(w * 0.5 + (accent - 0.5) * w * 0.72, h * 0.95, step * 2, metal, action * 0.54);
};
