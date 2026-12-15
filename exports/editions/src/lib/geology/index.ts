import type { Draw } from "../spec";

type Ink = string | CanvasGradient;
type XY = [number, number];
const { sin, cos, PI, abs, min, max, pow, exp } = Math;
const tau = PI * 2;
const mix = (a: string, b: string, s: number) =>
  "#" +
  [1, 3, 5]
    .map((i) => {
      const l = parseInt(a.slice(i, i + 2), 16),
        r = parseInt(b.slice(i, i + 2), 16);
      return Math.round(l + (r - l) * min(1, max(0, s)))
        .toString(16)
        .padStart(2, "0");
    })
    .join("");

export const draw: Draw = (c, w, h, p, shot, u, x, y, a) => {
  const W = (w * 1000) / h,
    C = W * 0.5,
    S = min(W, 1000),
    drift = p.current,
    F = p.facets,
    rel = p.relief;
  const roll = (shot.tilt * PI) / 180,
    k = shot.kind;
  let state = (shot.seed * 269921) >>> 0;
  const rnd = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const r = (lo: number, hi: number) => lo + (hi - lo) * rnd();
  const px = x - 0.5,
    py = y - 0.5;
  const phase = r(0, tau),
    turn = shot.side;
  const t = (u - 0.36) * turn * (0.78 + 0.068 * drift) + a * 0.23 + px * 0.21;
  const pulse = sin(phase + 4 * t),
    dx = px * S * 0.16,
    dy = py * 115;
  const A = (i: number) => (p.lens === i ? a : 0);
  const loom = A(0),
    lift = A(1),
    prism = A(2),
    shear = A(3),
    night = A(4);
  const shift = shot.light === 0 ? 0.2 : 0;
  const [base, low, mid, pale, ivory, flash] = p.colors;
  const ink = mix(base, "#000012", 0.16 + night * 0.71);
  const dark = mix(low, base, 0.59 * night);
  const rock = mix(mix(mid, flash, prism + shift), low, 0.59 * night);
  const mist = mix(mix(pale, ivory, shift), mid, 0.85 * night);
  const fire = mix(mix(flash, mid, prism), pale, 0.68 * night);
  const glow = mix(ivory, flash, 0.23 * night);
  const fill = (paint: Ink) => {
    c.fillStyle = paint;
    c.fill();
  };
  const line = (paint: Ink, width = 1) => {
    c.lineWidth = width;
    c.strokeStyle = paint;
    c.stroke();
  };
  const polygon = (points: XY[], paint: Ink, edge?: Ink, width = 1) => {
    c.beginPath();
    for (const [xx, yy] of points) c.lineTo(xx, yy);
    c.closePath();
    fill(paint);
    if (edge) line(edge, width);
  };
  const ellipse = (xx: number, yy: number, rx: number, ry: number, paint: Ink, angle = 0) => {
    c.beginPath();
    c.ellipse(xx, yy, rx, ry, angle, 0, tau);
    fill(paint);
  };
  const ramp = (g: CanvasGradient, cols: string[]) => {
    cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
    return g;
  };
  const grad = (x0: number, y0: number, x1: number, y1: number, ...colors: string[]) =>
    ramp(c.createLinearGradient(x0, y0, x1, y1), colors);
  const radial = (xx: number, yy: number, radius: number, ...colors: string[]) =>
    ramp(c.createRadialGradient(xx, yy, 0, xx, yy, radius), colors);
  const haze = (xx: number, yy: number, radius: number, col: string) => {
    ellipse(xx, yy, radius, radius, radial(xx, yy, radius, col + "99", col + "36", col + "00"));
  };
  const sky = (...colors: string[]) => {
    c.fillStyle = grad(0, 0, W * roll, 1000, ...colors);
    c.fillRect(-W, -1000, W * 3, 3000);
  };
  const spark = (xx: number, yy: number, s: number, col: string) => {
    polygon(
      [
        [xx, yy - s],
        [xx + s * 0.13, yy - s * 0.12],
        [xx + s * 0.8, yy],
        [xx + s * 0.13, yy + s * 0.12],
        [xx, yy + s],
        [xx - s * 0.13, yy + s * 0.12],
        [xx - s * 0.8, yy],
        [xx - s * 0.13, yy - s * 0.12],
      ],
      col,
    );
  };
  const dust = (n: number, weight = 1) => {
    for (let i = 0; i < n; i++) {
      const xx = r(-0.15, 1.15) * W + sin(i + t * 5) * S * 0.044;
      const yy = r(-180, 1180) - t * r(20, 170);
      const size = r(0.3, 2.1) * weight;
      if (i % 19 === 0) spark(xx, yy, size * (4 + 2 * sin(i + t * 9)), glow + "ba");
      else ellipse(xx, yy, size, size, i % 3 ? glow + "88" : fire + "9c");
    }
  };
  const folds = (q: number, b: number) =>
    sin(q + b) +
    0.29 * cos(2.7 * q + phase) +
    0.12 * sin(6.1 * q - b) +
    0.035 * sin(18 * q + 5 * b);
  const field = (q: number, b: number) => {
    const m = folds(q, b);
    if (rel === 0) return m;
    if (rel === 1) return abs(m) * 1.7 - 0.9;
    if (rel === 2) return Math.tanh(m * 2.8) * 0.88;
    if (rel === 3) return m * 0.72 + sin(5 * q) * 0.32;
    return m * 0.66 + cos(q * 0.42 - b) * 0.62;
  };
  const bed = (top: (xx: number) => number, paint: Ink, edge?: Ink) => {
    c.beginPath();
    for (let i = -20; i <= 160; i++) {
      const xx = (W * i) / 140;
      c.lineTo(xx, top(xx));
    }
    c.lineTo(W * 1.2, 1300);
    c.lineTo(-0.2 * W, 1300);
    c.closePath();
    fill(paint);
    if (edge) line(edge, 1.55);
  };
  c.save();
  c.scale(h / 1000, h / 1000);
  c.translate(C + dx * 0.43, 500 + dy * 0.45 - lift * 40);
  const z = 1.1 + 0.045 * sin(t * 3) + loom * 0.34 + lift * 0.09 + shear * 0.11;
  c.scale(z, z);
  c.transform(1, 0.025 * py, 0.095 * shear, 1, 0, 0);
  c.translate(-C, -500);
  c.lineJoin = "round";
  c.lineCap = "round";

  if (k === 0 || k === 5 || k === 6) {
    // Raking light traverses successive ridgelines. The inlet carries reflections in narrow ribbons.
    const dune = k === 6,
      volcano = k === 5;
    sky(
      ...(volcano
        ? [ink, dark, rock, fire]
        : shot.light < 2
          ? [dark, rock, mist, glow]
          : [rock, mist, glow, fire]),
    );
    const sunX = W * (0.48 + 0.53 * roll) + dx + S * 0.09 * t,
      sunY = r(180, 380) + dy * 0.55 + 85 * sin(t * 2);
    const radius = r(0.08, 0.235) * S;
    dust(99, 0.73);
    haze(sunX, sunY, 3 * radius, volcano ? fire : glow);
    ellipse(
      sunX,
      sunY,
      radius,
      radius,
      grad(0, sunY - radius, 0, sunY + radius, glow, volcano ? fire : mist),
    );
    if (shot.light === 1) {
      c.save();
      c.clip();
      ellipse(sunX + radius * 0.27, sunY - radius * 0.16, 0.96 * radius, 0.96 * radius, dark);
      c.restore();
    }
    for (let i = 0; i < 65; i++) {
      const xx = W * r(0, 1) + 100 * t,
        yy = r(100, 490);
      ellipse(xx, yy, r(32, 202), r(0.8, 5), glow + "1f", roll * 0.095);
    }
    const layers = 7 + rel;
    const apex = C + roll * 0.33 * W + dx + S * t * 0.11,
      rim = r(275, 419) + dy - lift * 60;
    for (let j = 0; j < layers; j++) {
      const f = j / (layers - 1),
        q = phase + j * 5,
        bottom = (dune ? 380 : 345) + f * (k === 0 ? 261 : 595) + dy * f;
      const ridge = (xx: number) => {
        const d = (xx - C) / W;
        const qx = (xx - t * (100 + f * 300) - dx * f) / S;
        const wave = dune
          ? sin(qx * 4 + q) + 0.34 * sin(8 * qx + q + u)
          : field(qx * (3 + 0.28 * F), q);
        return (
          bottom +
          roll * d * 154 +
          (dune ? 92 : 67) * wave -
          (k === 0 ? abs(d) * (154 + 280 * f) : 0)
        );
      };
      const tint = mix(volcano ? rock : mist, ink, f * 0.98);
      if (volcano && j === Math.floor(layers * 0.57)) {
        const peak = (xx: number) =>
          rim + (Math.max(0, abs(xx - apex) - 0.06 * S) * 735) / S + 11 * folds(xx * 0.07, phase);
        bed(peak, grad(apex, rim, apex, rim + 516, fire, dark, ink), fire);
        haze(apex, rim, 233, fire);
        for (let n = 0; n < 25; n++) {
          const offset = r(-0.064, 0.064) * S,
            slope = offset * 12;
          c.beginPath();
          for (let i = 0; i <= 30; i++) {
            const v = i / 30;
            c.lineTo(
              apex + offset + slope * v + 18 * v * sin(18 * v + n) + 8 * v * sin(73 * v),
              rim + v * 438,
            );
          }
          line(grad(0, rim, 0, rim + 417, glow, fire, fire + "00"), r(1, 6));
        }
        for (let n = 0; n < 200; n++) {
          const v = (r(0, 1) + u * 2) % 1,
            xx = apex + r(-0.42, 0.42) * S * v;
          const yy = rim - r(580, 1290) * v * (1 - v);
          ellipse(xx, yy, r(0.8, 3) * sin(PI * v), r(1, 6), n % 3 ? fire : glow);
        }
      }
      const top = dune ? mix(j % 3 ? mist : fire, rock, f * 0.73) : mix(tint, glow, 0.105);
      bed(
        ridge,
        grad(0, bottom - 100, W * 0.08, bottom + 95, top, tint, mix(tint, ink, 0.44)),
        dune ? glow + "b0" : mist + "44",
      );
      if (dune) {
        for (let n = 1; n <= 5; n++) {
          c.beginPath();
          for (let i = 0; i <= 80; i++) {
            const xx = (W * i) / 80;
            c.lineTo(xx, ridge(xx) + pow(n, 1.45) * (2 + sin(q + xx * 0.009 + t * 4)));
          }
          line(glow + "33", 1.2);
        }
      }
    }
    if (k === 0) {
      const horizon = 620 + dy;
      c.fillStyle = grad(0, horizon, 0, 1020, mist, rock, dark, ink);
      c.fillRect(-20, horizon, W + 40, 600);
      for (let i = 0; i < 423; i++) {
        const v = rnd(),
          yy = horizon + v * 430;
        const xx =
          (i % 3 ? W * rnd() : sunX + r(-1, 1) * radius * (0.16 + v)) + sin(yy + t * 12) * v * 22;
        ellipse(xx, yy, (0.11 + v) * r(6, 99), 0.7 + v * 2, i % 3 ? ink + "46" : glow + "a8");
      }
      for (const d of [-1, 1]) {
        const bank = (xx: number) =>
          horizon + 221 + ((xx - C) * d * 600) / W + 56 * folds(xx * 0.008 + t, phase + d);
        bed(bank, grad(0, 600, 0, 950, dark, ink), rock);
      }
    }
  }

  if (k === 1) {
    // A prism is constructed from a projected hexagonal girdle, six faces and a pyramidal termination.
    sky(ink, dark, rock, mist);
    haze(C, 390, S * 0.73, mist);
    dust(140);
    const cluster = 5 + F,
      baseX = C + roll * W * 0.3 + dx,
      baseY = 830 + dy;
    const prismCount = rel === 3 ? 4 : 6;
    for (let j = 0; j < cluster; j++) {
      const v = (j + 1) / cluster;
      const side = j % 2 ? 1 : -1;
      const angle = side * r(0.04, 1.38) * (1 - v) + roll * 0.33;
      const height =
        (0.17 + 0.48 * v) *
        min(1000, 540 + 0.49 * S) *
        (1 + 0.13 * sin(3 * t + j)) *
        (0.76 + 0.32 * u);
      const R = height * r(0.119, 0.23);
      c.save();
      c.translate(baseX + side * S * r(0.11, 0.63) * (1 - v), baseY + r(-77, 59) - v * lift * 87);
      c.rotate(angle + px * 0.21 + 0.08 * cos(j + t * 3));
      const shape: XY[] = [],
        cap: XY = [0, -height - R * 1.57];
      for (let i = 0; i <= prismCount; i++) {
        const q = (i * tau) / prismCount + phase + t * 0.8 + j;
        shape.push([R * cos(q), -height + sin(q) * R * 0.44]);
      }
      for (let i = 0; i < prismCount; i++) {
        const b = shape[i],
          d = shape[i + 1];
        if (b[0] < d[0]) continue;
        const lit = (b[0] + d[0]) / (2 * R),
          emit = lit < -0.45;
        const col = emit ? mist : lit < 0.1 ? rock : dark;
        polygon(
          [b, d, [d[0], 110], [b[0], 110]],
          grad(b[0], -height, d[0], 40, emit ? glow : col, lit < 0 ? rock : dark, ink),
          glow + "83",
          1.1,
        );
        polygon([b, cap, d], grad(0, cap[1], 0, b[1], glow, emit ? fire : col), glow + "a2");
        polygon([b, d, [(b[0] + d[0]) * 0.5, -height * 0.33]], glow + "1b");
        for (let n = 1; n < 6; n++) {
          const offset = height * 0.1 * (n + sin(t * 5 + i) * 0.8);
          c.beginPath();
          c.moveTo(b[0], b[1] + offset);
          c.lineTo(d[0], d[1] + offset - R * 0.36);
          line(glow + "49", 0.9);
        }
      }
      spark(...cap, 5 + 18 * pow(0.5 + 0.5 * cos(j + 8 * t), 4), glow);
      c.restore();
    }
    bed(
      (xx) => 794 + 64 * field(xx * 0.009 + t, phase) + dy,
      grad(0, 720, 0, 1000, dark, ink),
      fire + "95",
    );
    dust(103, 1.4);
  }

  if (k === 2 || k === 8) {
    // Offset contours follow a shared vector field. Anisotropic thickness creates sand bars, or molten lenses.
    const lava = k === 8;
    sky(...(lava ? [ink, dark, rock, fire] : [mist, rock, dark]));
    c.save();
    c.translate(C + dx, 500 + dy);
    c.rotate(roll + (lava ? 0 : PI / 2) + t * 0.18);
    const D = Math.hypot(W, 1000) * 0.64;
    const channels = lava ? 14 : 5 + rel;
    for (let j = 0; j < channels; j++) {
      const f = j / (channels - 1);
      const offset = lava ? (f - 0.5) * 2.1 * D : (f - 0.5) * S * 0.63;
      const river = (xx: number) => {
        const q = (xx / S) * 3.5 + t;
        return (
          offset +
          S *
            ((lava ? 0.071 : 0.165) * field(q, phase) +
              0.08 * sin(q * 1.8 + j * 2 + t) +
              0.034 * sin(q * 4 + phase + j))
        );
      };
      const thick = r(0.7, 1.46) * (lava ? 0.082 : 0.051) * S;
      const count = lava ? 4 : 8;
      const bedProfile = Array.from({ length: 145 }, (_, i) => {
        const xx = (D * (i - 72)) / 72;
        return {
          xx,
          yy: river(xx),
          width:
            thick *
            (1 +
              0.46 * cos(xx * 0.022 + j + t * 2) +
              0.27 * sin(xx * 0.047 + phase) +
              0.09 * sin(xx * 0.165)),
        };
      });
      for (let n = count; n >= 1; n--) {
        const pts: XY[] = [];
        for (const d of [1, -1])
          for (let i = -72; i <= 72; i++) {
            const { xx, yy, width } = bedProfile[i * d + 72];
            pts.push([xx, yy + d * width * pow(n / count, 1.56)]);
          }
        const col = lava
          ? [glow, fire, dark, ink]
          : [glow, mist, rock, dark, ink, fire, glow, rock];
        polygon(pts, col[n - 1], glow + "60", 1.21);
      }
      for (let i = 0; i < 60; i++) {
        const xx = (rnd() - 0.5 + t * 0.22) * D * 2;
        ellipse(
          xx,
          river(xx) + thick * r(-1.32, 1.32),
          r(0.8, 5),
          r(0.4, 2.5),
          i % 2 ? glow + "bd" : ink + "96",
        );
      }
    }
    c.restore();
    if (lava) haze(C + dx, 500 + dy, S * 0.52, fire);
  }

  if (k === 4 || k === 11) {
    // Nested, periodic contours. In the vault shot the aperture opens toward the horizon.
    const vault = k === 11;
    sky(ink, dark, rock);
    const xx = C + dx + roll * 0.36 * S,
      yy = 500 + dy + 68 * pulse;
    const rings = vault ? 19 : F * 3 + 21;
    const colors = vault ? [ink, dark, rock, mist] : [ink, dark, rock, mist, glow, rock, fire, ink];
    c.save();
    c.translate(xx, yy);
    c.rotate(roll + (vault ? 0.08 : 0.37) * t);
    const stretch = vault ? 1.26 : r(0.62, 1.4);
    for (let j = rings; j > 0; j--) {
      const f = j / rings,
        q = f * 3 + t;
      const radius = (vault ? 0.17 : 0.041) * S + f * 0.78 * max(S, 790) * (1 + 0.15 * t);
      const pts: XY[] = [];
      for (let i = 0; i < 152; i++) {
        const s = (tau * i) / 152;
        const bend =
          0.14 * sin(3 * s + phase + q) +
          0.088 * cos((rel + 2) * s - 0.8 * q) +
          0.05 * sin(F * s + phase) +
          0.022 * cos(19 * s - q) +
          0.009 * sin(65 * s);
        const R = radius * (1 + bend);
        pts.push([
          R * cos(s),
          R * stretch * sin(s) + (vault && sin(s) > 0 ? min(110, R * 0.46) : 0),
        ]);
      }
      const color = vault ? mix(ink, mist, 1 - f) : colors[j % 8];
      const paint = grad(
        -radius * 0.53,
        -radius,
        radius * 0.43,
        radius,
        vault ? mix(color, ink, 0.7) : color,
        mix(color, glow, j % 2 ? 0.23 : 0.05),
        mix(color, ink, 0.55),
      );
      polygon(pts, paint, j % 4 ? glow + "66" : fire, 1.54);
      if (j === 1) {
        c.save();
        c.clip();
        sky(...(vault ? [mist, glow, fire] : [ink, dark]));
        if (vault) {
          ellipse(0, -0.48 * radius, 0.22 * radius, 0.22 * radius, glow);
          for (let n = 0; n < 4; n++) {
            c.beginPath();
            for (let i = -60; i <= 60; i++)
              c.lineTo((radius * i) / 35, radius * (n * 0.24 + 0.17 * field(i * 0.077 + t, n)));
            c.lineTo(2 * radius, 3 * radius);
            c.lineTo(-2 * radius, 3 * radius);
            fill(mix(mist, ink, n / 3));
          }
        }
        c.restore();
      }
    }
    c.restore();
    dust(131);
  }

  if (k === 3 || k === 7) {
    // Chromatic inclusions use moving reflections on both the incident and transmitted sides.
    const globe = k === 3;
    sky(...(globe ? [ink, dark, ink] : [dark, rock, fire]));
    dust(205, 1.2);
    const balls = globe ? 1 : 22 + F;
    const rr = S * r(0.29, 0.411);
    for (let i = 1; i <= balls; i++) {
      const main = i === balls;
      const xx = main ? C + dx + roll * S * 0.18 : W * rnd() + S * 0.075 * cos(i + 4 * t);
      const yy = main ? 500 + dy + 53 * pulse : r(0, 1120) - t * r(120, 410);
      const R = main ? rr : r(0.015, 0.29) * rr * (1 + i / balls);
      const L = R * (0.42 * sin(t * 3 + phase) + px * 0.4);
      if (main) haze(xx, yy, R * 1.57, globe ? rock : fire);
      c.save();
      c.translate(xx, yy);
      c.rotate(roll + 0.21 * t);
      ellipse(0, 0, R, R, radial(L, -R * 0.55, R * 1.61, glow, mist, rock, dark, ink));
      c.clip();
      if (globe) {
        for (let j = 0; j < 36; j++) {
          const lat = j / 36;
          c.beginPath();
          for (let n = -54; n <= 54; n++) {
            const q = n / 47;
            const y0 = lat * 2 - 1.2 + 0.14 * field(q * 3 + t * 2, j * 0.38) + 0.14 * q * q;
            c.lineTo(q * R, R * y0);
          }
          c.lineTo(1.3 * R, 1.4 * R);
          c.lineTo(-1.3 * R, 1.4 * R);
          fill([mist, rock, dark, fire, rock, glow][j % 6] + (j % 5 ? "97" : "e6"));
        }
        ellipse(
          0,
          0,
          R,
          R,
          radial(-0.69 * R, -0.55 * R, R * 1.74, glow + "8f", ink + "00", ink + "a8", ink),
        );
        ellipse(0, 0, R, R, radial(0, 0, R, rock + "00", rock + "00", mist + "00", glow + "7e"));
      } else {
        ellipse(
          0,
          0,
          R,
          R,
          radial(L * 0.18, -0.18 * R, R * 1.23, ink + "00", ink + "33", ink + "af", fire),
        );
        ellipse(L, -0.71 * R, 0.28 * R, 0.084 * R, glow + "f6", L / R);
        ellipse(-L, 0.72 * R, 0.46 * R, 0.089 * R, fire + "bb", L / R);
        ellipse(-0.42 * R, -0.51 * R, 0.088 * R, 0.088 * R, glow);
        if (main) {
          for (let j = 0; j < 93; j++) {
            const q = phase + (tau * j) / 93;
            const b = R * r(0.12, 0.83);
            ellipse(
              b * cos(q),
              b * sin(q),
              R * r(0.003, 0.03),
              R * r(0.003, 0.03),
              j % 3 ? mist + "76" : glow + "c6",
              q,
            );
          }
        }
      }
      c.restore();
      c.beginPath();
      c.arc(xx, yy, R, 0, tau);
      line(glow + "9b", main ? 2 : 1);
      if (globe) {
        c.save();
        c.translate(xx, yy);
        c.rotate(roll - 0.28);
        const slant = 0.13 + 0.066 * cos(t * 3);
        for (let j = 0; j < 38; j++) {
          const b = R * r(1.18, 1.93);
          c.beginPath();
          const edge = Math.asin(Math.sqrt((1 - (R / b) ** 2) / (1 - slant * slant)));
          c.ellipse(0, 0, b, b * slant, 0, -edge, PI + edge);
          line(j % 4 ? mist + "68" : fire + "dd", r(0.5, 3.4));
        }
        const orb = t * 4 + phase;
        if (sin(orb) < 0) {
          c.beginPath();
          c.rect(-2 * R, -2 * R, 4 * R, 4 * R);
          c.moveTo(R, 0);
          c.arc(0, 0, R, 0, tau);
          c.clip("evenodd");
        }
        ellipse(1.65 * R * cos(orb), 1.65 * R * slant * sin(orb), R * 0.067, R * 0.067, glow);
        c.restore();
      }
    }
  }

  if (k === 9) {
    // Debris on nearby trajectories crosses the view fastest. Every fragment keeps its own tumble axis.
    sky(ink, dark, rock);
    haze(C - roll * W, 690, 590, fire);
    dust(195, 1.1);
    for (let i = 0; i < 45; i++) {
      const f = (i + 1) / 45,
        lead = i === 44;
      const R = lead ? 0.195 * S : r(0.025, 0.135) * S * f;
      const xx = lead
        ? C + dx + t * S * 0.24
        : W * r(-0.16, 1.16) + S * (f * t * 0.67 + 0.08 * sin(t + i));
      const yy = lead ? 473 + dy + t * 245 : r(-100, 1140) + f * t * 573;
      c.save();
      c.translate(xx, yy);
      c.rotate(
        -Math.atan(((lead ? 0.24 / 0.245 : 0.67 / 0.573) * S) / 1000) + (turn === 1 ? 0 : PI),
      );
      const trail = grad(0, -R * 6, 0, R, fire + "00", fire + "85", glow);
      for (let j = 0; j < 9; j++) {
        const off = r(-0.88, 0.88) * R;
        polygon(
          [
            [off, 0],
            [off + R * 0.2, 0],
            [off, -r(3, 11) * R],
          ],
          trail,
        );
      }
      if (lead) haze(0, 0, R * 1.84, fire);
      c.rotate(t * (1 + f) + phase + i);
      const points: XY[] = [];
      const count = 5 + F;
      for (let j = 0; j < count; j++) {
        const angle = (tau * j) / count,
          b = r(0.68, 1.2) * R;
        points.push([b * cos(angle), b * sin(angle)]);
      }
      const focus: XY = [0.29 * R * cos(t), -0.29 * R];
      polygon(points, ink);
      for (let j = 0; j < count; j++) {
        const b = points[j],
          d = points[(j + 1) % count];
        // Anchor random consumption to the cover pose. Moving highlights must
        // never advance the seed used to place subsequent fragments.
        const angle = (tau * j) / count + phase + i;
        const shadow = 0.5 + 0.5 * cos(angle) > 0.84 ? 0.5 : rnd();
        const l = 0.5 + 0.5 * cos(angle + t * (1 + f));
        const color = mix(ink, rock, l);
        polygon(
          [focus, b, d],
          grad(...focus, ...b, color, l > 0.84 ? fire : mix(color, ink, shadow)),
          dark,
          0.55,
        );
        polygon([b, d, [b[0] * 0.84, b[1] * 0.88]], l > 0.68 ? glow + "7e" : rock + "47");
      }
      c.restore();
    }
    dust(88, 1.3);
  }

  if (k === 10) {
    // A height field projected along the grid diagonal. Walls expose successively older strata.
    sky(...(shot.light % 2 ? [glow, mist, rock] : [ink, dark, rock]));
    const N = 11 + F;
    const U = S * 0.35,
      xx = C + dx,
      yy = 500 + dy + pulse * 48;
    const tilt = 0.39 + sin(t * 2 + phase) * 0.12;
    const lean = 0.29 * sin(roll + t * 0.8) + px * 0.26;
    const point = (i: number, j: number): XY => {
      const a = i / N - 0.5,
        b = j / N - 0.5;
      const m = field(a * (4 + rel) + t, phase) + 0.91 * field(b * 5 + t * 0.3, phase + t * 1.6);
      const height = ridgeHeight(m);
      return [
        xx + U * ((1 + lean) * a - (1 - lean) * b),
        yy + U * ((1 - lean) * a + (1 + lean) * b) * tilt - U * height,
      ];
    };
    const ridgeHeight = (m: number) => 0.22 + 0.093 * m + 0.33 * Math.exp(-m * m * 1.32);
    ellipse(
      xx,
      yy + U * 0.78,
      U * 1.08,
      U * 0.24,
      radial(xx, yy + U * 0.78, U, ink + "59", ink + "00"),
    );
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const corners = [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)];
        if (i === N - 1 || j === N - 1) {
          for (const edge of [1, 2]) {
            if ((edge === 1 && i !== N - 1) || (edge === 2 && j !== N - 1)) continue;
            const b = corners[edge],
              d = corners[edge + 1];
            const wall = (v: XY, f: number): XY => [
              v[0],
              v[1] * (1 - f) +
                (yy + U * (0.38 + tilt) - abs(v[0] - xx - lean * U) * tilt) * f +
                U * 0.05 * sin((v[0] / S) * 35 + t) * sin(f * PI),
            ];
            const layers = F + 3;
            for (let l = 0; l < layers; l++) {
              const colors = [ink, dark, rock, fire, dark, rock, ink];
              const col = colors[l % colors.length];
              polygon(
                [
                  wall(b, l / layers),
                  wall(d, l / layers),
                  wall(d, (l + 1) / layers),
                  wall(b, (l + 1) / layers),
                ],
                edge === 1 ? col : mix(col, ink, 0.36),
                ink + "58",
                1,
              );
            }
          }
        }
        for (const n of [1, 3]) {
          const value = (corners[n][1] - (corners[0][1] + corners[2][1]) * 0.5) / U;
          const l = 0.5 + value * 6 * (n === 1 ? -1 : 1);
          const col =
            l < 0.5
              ? mix(dark, rock, l * 2)
              : l < 0.74
                ? mix(rock, mist, (l - 0.5) / 0.24)
                : mix(mist, glow, (l - 0.74) / 0.26);
          polygon([corners[0], corners[n], corners[2]], col, col, 1.12);
        }
      }
    }
    dust(125);
  }

  if (k === 12) {
    // Logarithmic spiral with septa dividing its chambers. A shear shifts the umbilicus off-axis.
    sky(ink, dark, rock);
    dust(240);
    const xx = C + dx + 0.13 * S * roll,
      yy = 500 + dy + 52 * pulse;
    haze(xx, yy, S * 0.63, mist);
    c.save();
    c.translate(xx, yy);
    c.rotate(roll + t * 0.78 + phase);
    c.scale(turn, 1);
    const extent = S * 0.49 * (1 + 0.08 * cos(t * 4)),
      shells = F * 3 + 32;
    const pos = (q: number, f: number): XY => {
      const angle = q * PI * (4 + 0.32 * rel);
      const b = extent * exp(-q * (3.6 + 0.2 * rel)) * (0.46 + 0.54 * f);
      return [cos(angle) * b, sin(angle) * b];
    };
    for (let j = shells - 1; j >= 0; j--) {
      const q = j / shells,
        n = (j + 1) / shells;
      const b = pos(q, 0),
        d = pos(q, 1),
        e = pos(n, 1),
        g = pos(n, 0);
      const belt = pos((q + n) * 0.5, 0.7);
      const color = j % 3 === 0 ? fire : mist;
      c.beginPath();
      c.moveTo(...b);
      c.quadraticCurveTo(...pos(q - 0.016, 0.56), ...d);
      c.quadraticCurveTo(...pos((q + n) * 0.5, 1.04), ...e);
      c.quadraticCurveTo(...pos(n - 0.016, 0.56), ...g);
      c.closePath();
      fill(grad(...b, ...d, ink, dark, mix(rock, color, 0.42), color, glow));
      line(j % 4 === 0 ? glow : dark, 1 + 2 * (1 - q));
      c.beginPath();
      c.moveTo(...pos(q, 0.17));
      c.quadraticCurveTo(...belt, ...pos(n, 0.91));
      line(glow + "73", 1.26);
      for (let i = 0; i < 8; i++) {
        const dot = pos(r(q, n), r(0.4, 0.97));
        const s = r(0.36, 3.5) * (1 - q);
        ellipse(...dot, s, s, i % 3 ? glow + "8c" : ink + "9a");
      }
    }
    c.restore();
    dust(91);
  }
  c.restore();
};
