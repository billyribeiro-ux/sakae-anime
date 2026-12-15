import {
  type C,
  type Lens,
  type Score,
  D,
  sin,
  cos,
  abs,
  floor,
  min,
  box,
  line,
  dot,
  poly,
  noise,
  route,
  gradient,
} from "./tools";
function arch(
  c: C,
  ink: string,
  sun: string,
  k: number,
  x: number,
  y: number,
  z: number,
  t: number,
) {
  c.save();
  c.translate(x, y);
  c.scale(z, z);
  if (k === 20) {
    for (const sign of [-1, 1]) {
      const a = sign * 47;
      line(c, sun, a, 10, 0.87 * a, -117, 9);
      box(c, ink, a - 7, -10, 14, 16);
    }
    box(c, sun, -67, -93, 134, 7);
    box(c, sun, -76, -114, 152, 9);
    box(c, sun, -6, -108, 12, 17);
    c.fillStyle = ink;
    c.beginPath();
    c.moveTo(-84, -124);
    c.quadraticCurveTo(0, -110, 84, -124);
    c.lineTo(77, -113);
    c.quadraticCurveTo(0, -101, -77, -113);
    c.fill();
  } else if (k === 24) {
    line(c, ink, 0, 0, 0, -225, 3);
    for (let n = 0; n < 5; n++) {
      const u = 66 - n * 7,
        y = -n * 32;
      box(c, ink, -u * 0.55, y, u * 1.1, -30);
      for (let j = 0; j < 5; j++) box(c, sun, u * (-0.39 + j * 0.18), y - 22, u * 0.09, 15);
      c.beginPath();
      c.moveTo(-u, y - 34);
      c.quadraticCurveTo(-u * 0.6, y - 23, 0, y - 61);
      c.quadraticCurveTo(u * 0.6, y - 23, u, y - 34);
      c.lineTo(u * 0.84, y - 22);
      c.lineTo(-u * 0.84, y - 22);
      c.fillStyle = ink;
      c.fill();
    }
  } else if (k === 7) {
    poly(c, ink, -19, 0, -9, -98, 9, -98, 19, 0);
    box(c, ink, -17, -106, 34, 8);
    box(c, sun, -8, -122, 16, 16);
    poly(c, ink, -12, -123, 0, -136, 12, -123);
    c.globalAlpha = 0.28;
    poly(c, sun, 0, -114, 460 * cos(t), -147, 450 * cos(t), -58);
  } else if (k === 18) {
    for (let j = 0; j < 7; j++) box(c, ink, -87 + j * 27, 0, 11, -90 - 14 * cos(j));
    poly(c, ink, -109, -88, 0, -145, 107, -88);
    box(c, ink, -99, -93, 195, 14);
    for (let j = 0; j < 4; j++) box(c, ink, -96 - j * 6, -j * 4, 190 + j * 12, -4);
  } else if (k === 19) {
    dot(c, sun, 0, -88, 46, 55);
    for (const d of [-1, 1]) {
      dot(c, ink, 12 * d, -90, 9, 49, d * 0.08);
      line(c, ink, 26 * d, -48, 8 * d, -16, 2);
    }
    box(c, ink, -10, -20, 20, 14);
  } else if (k === 17) {
    for (let n = 0; n < 5; n++) {
      const a = n * 53;
      dot(c, ink, a, -16, 16, 7);
      dot(c, ink, a - 3, -21, 6);
      for (const f of [-1, 1])
        line(c, ink, a + 9 * f, -17, a + 10 * f + 5 * sin(t * 3 + n + f), 0, 2);
      line(c, ink, a + 11, -16, a + 16, -31, 3);
      dot(c, ink, a + 18, -31, 4, 2);
    }
  }
  c.restore();
}
function railway(c: C, w: number, y: number, n: number, q: number, k: number, pal: string[]) {
  const [dark, mid, , light, red] = pal;
  for (let a = -1; a < 8; a++) {
    const x = a * w * 0.19;
    box(c, dark, x, y, 8 + n, 480);
    if (k === 11) {
      line(c, dark, x, y - 82, x, y + 12, 6);
      for (let j = -5; j <= 5; j++) line(c, dark, x, y - 80, x + w * 0.018 * j, y, 1.4);
    }
  }
  box(c, dark, 0, y, w, 12);
  box(c, light, 0, y - 3, w, 3);
  const x = (w + 710) * (q - floor(q)) - 710;
  for (let i = 0; i < 6; i++) {
    box(c, mid, x + i * 114, y - 32, 110, 30);
    box(c, red, x + i * 114, y - 9, 110, 5);
    for (let j = 0; j < 6; j++) box(c, light, x + 6 + i * 114 + j * 17, y - 26, 13, 12);
    box(c, dark, x + 109 + i * 114, y - 14, 6, 8);
    line(c, light, x + 110 + i * 114, y - 32, x + i * 114, y - 32, 2);
  }
}
export function journey(c: C, w: number, h: number, s: Score, { t, p, x, y }: Lens) {
  const k = s.mode,
    kind = floor(k / 5),
    col = s.palette,
    [ink, mid, haze, cream, hot] = col,
    unit = min(w, h),
    a = route(s, p);
  const evening = [3, 4, 7, 9, 10, 11, 12, 13, 14, 17, 19, 22, 24].includes(k);
  const horizon = h * (0.55 + a[1] * 0.2 + 0.055 * sin(t * 0.72) + 0.045 * y),
    shift = a[0] * 0.56 + x * 0.09 + p * 1.3;
  const X = w * (0.25 + 0.5 * s.cast[0][0] + a[0] * 0.36 + sin(t) * 0.06),
    Y = horizon - h * (0.1 + s.cast[1][1] * 0.28),
    r = unit * (0.06 + 0.12 * s.cast[0][2] + 0.065 * p);
  gradient(c, h, evening ? ink : haze, evening ? mid : cream, haze, hot);
  c.fillRect(0, 0, w, h);
  if (evening)
    for (let i = 0; i < 130; i++)
      dot(
        c,
        noise(i) > 0.95 ? hot : cream,
        noise(i + s.seed) * w,
        noise(i * 0.8) * horizon,
        0.26 + 0.64 * noise(i * 11),
      );
  dot(c, evening ? cream : hot, X, Y, r);
  if (k === 4) {
    c.save();
    c.translate(X, Y);
    for (let j = 0; j < 130; j++) {
      c.beginPath();
      const off = noise(j) * D + t * 0.05;
      c.arc(0, 0, r + unit * noise(228 * j + 1), off, off + 0.014 + 0.38 * noise(j * 7));
      c.lineWidth = 0.6;
      c.strokeStyle = cream + "88";
      c.stroke();
    }
    c.restore();
  }
  for (let i = 0; i < 21; i++) {
    const f = noise(i + 1.23 * s.seed);
    c.globalAlpha = 0.07 + 0.2 * f;
    dot(
      c,
      cream,
      (((noise(i + 4) + t * 0.012 + shift * (f + 0.02) * 0.1) % 1.4) - 0.2) * w,
      noise(i + 9) * horizon,
      w * (0.04 + 0.18 * f),
      unit * 0.012 * (f + 0.2),
    );
  }
  c.globalAlpha = 1;
  for (let n = 0; n < 6; n++) {
    const b = n / 5,
      d = (0.03 + b * b * 0.6) * shift,
      base = horizon + (b - 0.34) * h * 0.44;
    const pigment = [haze, haze, mid, mid, ink, ink][n];
    const ridge = (v: number) => {
      const z = v + d;
      return (
        base +
        h *
          (sin(z * 7 + s.seed + n) * 0.065 +
            cos(z * 17 + n * 1.3) * 0.024 +
            sin(z * 29 + n) * 0.014 +
            (kind === 3
              ? 0.025 * sin(z * 14 + t)
              : 0.008 * sin(z * 214 + n) + 0.006 * cos(z * 155)))
      );
    };
    c.globalAlpha = n < 4 ? 0.42 + 0.1 * n : 1;
    if (kind === 2) {
      const cell = unit * (0.027 + 0.016 * n);
      for (let i = -2; i <= w / cell + 2; i++) {
        const m = floor((d * w) / cell) + i,
          v = noise(m + s.seed + n * 333),
          x = i * cell - ((d * w) % cell);
        const top = base - h * (0.075 + v * (k === 11 || k === 12 ? 0.19 : 0.29));
        box(c, pigment, x, top, cell * 0.96, h);
        if (k === 13 || v > 0.72) {
          line(c, pigment, x + 0.38 * cell, top, x + 0.38 * cell, top - 50, 2);
          dot(c, hot, x + 0.38 * cell, top - 50, 2.3);
        }
        for (let j = 0; j < 18; j++)
          for (let l = 0; l < 4; l++)
            if (noise(m * 42 + j * 4 + l + n) > 0.68)
              box(
                c,
                noise(j + m) > 0.47 ? cream : hot,
                x + cell * (l * 0.21 + 0.08),
                top + cell * (0.1 + j * 0.22),
                cell * 0.095,
                cell * 0.077,
              );
      }
    } else if (kind === 1 || (k === 1 && n > 2)) {
      const baseY = horizon + (n - 2) * 0.085 * h;
      const wave = (v: number) =>
        baseY + (3 + n * 1.8) * sin(v * 0.018 + t * (n + 1) * s.wind) + cos(v * 0.039 - t * 4) * 3;
      c.beginPath();
      c.moveTo(0, h);
      for (let j = 0; j < w + 8; j += 6) c.lineTo(j, wave(j));
      c.lineTo(w, h);
      c.fillStyle = n % 2 ? pigment : mid;
      c.fill();
      for (let j = 0; j < 86; j++) {
        const v = noise(j + n * 0.34) * w;
        const top = wave(v) + noise(j * 10) * h * 0.09;
        line(
          c,
          abs(v - X) < r * (0.2 + noise(j)) ? cream : mid,
          v,
          top,
          v + noise(j) * 25 + 3,
          top,
          1.6,
        );
      }
      if (n === 3 && k === 7) arch(c, ink, cream, k, w * (0.66 - 0.31 * p), baseY, unit / 500, t);
      if (n === 4 && [5, 6, 8].includes(k))
        for (let i = 0; i < (k === 6 ? 8 : 1); i++) {
          const u = w * ((i * 0.132 + 0.27 + p * 0.47 + t * 0.015) % 1);
          c.save();
          c.translate(u, wave(u));
          c.scale(unit / (k === 6 ? 1180 : 650), unit / (k === 6 ? 1180 : 650));
          c.rotate(0.05 * sin(t * 4 + i));
          poly(c, ink, -77, -14, 78, -14, 54, 4, -59, 4);
          line(c, ink, 0, -14, 0, -115, 2);
          if (k === 8) {
            box(c, cream, -50, -51, 92, 37);
            box(c, hot, -55, -55, 102, 5);
            for (let l = -4; l < 4; l++) box(c, ink, l * 10, -44, 7, 13);
          } else {
            poly(c, cream, -3, -106, -3, -20, -59, -20);
            poly(c, hot, 4, -120, 4, -20, 50, -20);
          }
          c.restore();
        }
    } else {
      c.beginPath();
      c.moveTo(0, h);
      for (let j = 0; j <= 210; j++) c.lineTo((w * j) / 210, ridge(j / 210));
      c.lineTo(w, h);
      c.fillStyle = pigment;
      c.fill();
      if (kind === 0 && n < 3) {
        for (let j = 0; j < 5; j++) {
          const u = (j * 0.29 + 0.14 - 0.14 * (shift % 1)) * w,
            v = ridge(u / w),
            b = unit * (0.15 + 0.18 * noise(j + n + s.seed));
          poly(c, pigment, u - b, v + 30, u, v - b, u + b, v + 30);
          poly(
            c,
            cream,
            u - b * 0.42,
            v - b * 0.51,
            u,
            v - b,
            u + b * 0.31,
            v - b * 0.64,
            u + b * 0.13,
            v - b * 0.7,
            u,
            v - b * 0.46,
            u - b * 0.13,
            v - b * 0.64,
          );
        }
      }
      if (k === 16 && n < 4)
        for (let j = 0; j < 6; j++) {
          const v = (j + 0.4) / 6,
            u = w * v,
            r = ridge(v),
            m = noise(j + n) * unit * 0.2;
          poly(c, pigment, u - 32, r + 6, u - 18, r - m, u + 17, r - m, u + 27, r + 6);
        }
      if (n >= 2 && (k === 2 || k === 0 || (kind === 4 && k !== 21))) {
        for (let i = 0; i < 85; i++) {
          const v = i / 84,
            u = w * v,
            r = ridge(v) + 4,
            b = (0.2 + noise(i * 1.3 + n)) * unit * (0.028 + (0.087 * n) / 5);
          poly(c, pigment, u - b * 0.19, r, u, r - b, u + b * 0.19, r);
        }
      }
      if ((k === 21 || kind === 3) && n > 1)
        for (let j = 0; j < 8; j++) {
          c.beginPath();
          for (let a = 0; a <= 160; a++) c.lineTo((w * a) / 160, ridge(a / 160) + j * 7 + 4);
          c.strokeStyle = (k === 21 ? cream : hot) + "55";
          c.lineWidth = 1;
          c.stroke();
        }
      if (n === 4)
        arch(
          c,
          ink,
          k === 20 ? hot : cream,
          k,
          w * (0.64 - 0.22 * p),
          ridge(0.64 - 0.22 * p),
          (unit * (0.75 + 0.27 * a[2])) / 580,
          t,
        );
    }
    c.globalAlpha = 1;
    if ((n === 3 && k === 3) || (n === 5 && (k === 11 || k === 12)))
      railway(c, w, h * (k === 3 ? 0.68 : 0.75), n, t / D + 0.38 + p * 0.46, k, col);
    if (n === 5 && k === 14) {
      const level = h * 0.72;
      box(c, ink, 0, level, w, h);
      for (let i = 0; i < 860; i++) {
        const v = noise(i * 3 + 1),
          u = noise(i + s.seed) * w;
        c.globalAlpha = 0.6 * (1 - v) * (0.6 + 0.4 * sin(t * 6 + i));
        line(
          c,
          i % 5 ? hot : cream,
          u,
          level + v * h * 0.28,
          u + noise(i) * w * 0.035,
          level + v * h * 0.28,
          1 + v * 2,
        );
      }
      c.globalAlpha = 1;
    }
  }
  if (k === 22 || k === 23) {
    for (let j = 0; j < 12; j++) {
      const l = noise(j * 1.92 + s.seed) * w,
        dx = 15 * sin(t + j) + 80 * cos(j);
      const X = j % 2 ? l * 0.29 : w - l * 0.23;
      line(c, ink, X, h, X + dx, 0, 6 + j);
      for (let i = 0; i < 22; i++) {
        const y = h * noise(i + j * 3);
        dot(
          c,
          k === 23 ? hot : mid,
          X + dx * (1 - y / h) + cos(i) * 20,
          y,
          k === 23 ? 7 : 29,
          6,
          i + t * 0.04,
        );
      }
    }
  }
  if (k === 12 || k === 9 || k === 0 || k === 23)
    for (let i = 0; i < 275; i++) {
      const v = w * noise(7 * i + s.seed),
        u = h * ((noise(i * 11) + t * (k === 0 ? 0.05 : 0.37) * (noise(i) + 0.1)) % 1);
      if (k === 9 || k === 12) line(c, cream + "66", v, u, v - 4, u + 22);
      else dot(c, k === 0 ? cream : hot, v + 12 * cos(i + t), u, 1 + noise(i) * 3);
    }
}
