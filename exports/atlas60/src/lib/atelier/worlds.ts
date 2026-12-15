import {
  type Frame,
  type C,
  PI,
  D,
  cos,
  sin,
  max,
  abs,
  floor,
  rand,
  dot,
  line,
  poly,
  rect,
  gradient,
  ring,
  camera,
  ease,
} from "./draw";
function landmark(c: C, k: number, pal: string[], x: number, y: number, r: number, t: number) {
  const [ink, cream, hot, , shade] = pal;
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  if (k === 0 || k === 8) {
    for (const d of [-1, 1]) line(c, ink, 24 * d, 0, 0, -190, 5);
    for (let i = 1; i < 9; i++) {
      const a = 24 - 2 * i;
      line(c, ink, a * (i % 2 ? 1 : -1), -i * 20, -a * (i % 2 ? 1 : -1), -(i + 1) * 20, 2);
    }
    dot(c, hot, 0, -190, 6);
    for (let i = 0; i < 3; i++)
      ring(c, cream + "95", 0, -190, 19 + 31 * ((i / 3 + (t / D) * 3) % 1), 2);
  } else if (k === 1 || k === 9) {
    poly(c, ink, -83, -13, 93, -13, 62, 3, -55, 3);
    line(c, ink, 0, -10, 0, -154, 3);
    poly(c, cream, -5, -135, -5, -20, -79, -20);
    poly(c, hot, 7, -145, 7, -18, 68, -18);
  } else if (k === 2 || k === 6) {
    for (let j = 0; j < 6; j++) {
      const u = (j - 3) * 31,
        b = 58 + rand(j + k) * 112;
      rect(c, ink, u, -b, 27, b + 1);
      for (let i = 0; i < 6; i++) rect(c, cream, u + 6, -b + i * 10 + 7, 13, 3);
    }
  } else if (k === 3) {
    const u = sin(t * 2) * 0.28;
    c.rotate(u);
    dot(c, ink, 0, -140, 102, 100);
    dot(c, cream, 0, -140, 87, 85);
    dot(c, shade, 0, -140, 75);
    for (let i = -4; i <= 4; i++) line(c, hot, -105, -140 + 12 * i, 105, -140 + 12 * i, 3);
    rect(c, ink, -35, -53, 70, 56);
  } else if (k === 5) {
    poly(c, ink, -29, 0, 29, 0, 15, -151, -15, -151);
    rect(c, ink, -23, -155, 46, 8);
    rect(c, cream, -13, -181, 26, 26);
    poly(c, hot, -20, -181, 20, -181, 0, -206);
    poly(c, cream + "70", 0, -165, 690 * cos(t), -106, 690 * cos(t), -216);
  } else {
    for (let i = 0; i < 16; i++) {
      const v = i * 13 - 105;
      const z = (k === 4 ? 105 : 46) * rand(i + 1);
      line(c, ink, v, 0, v, -z, 2);
      dot(c, i % 3 ? ink : hot, v, -z, 9 + rand(i) * 9, 14 + z * 0.27, 0.15 * sin(i + t));
    }
  }
  c.restore();
}
export function travel({ c, s, w, h, r, p, x, y, t, alt }: Frame) {
  const [ink, cream, hot, mist, shade] = s.inks,
    [a, b, d] = camera(s, p),
    m = s.mode,
    story = s.category === "story";
  const journey = alt && !story ? 1 - p : p,
    sea = story ? [1, 5, 9].includes(m) : [2, 6, 9].includes(m);
  const night = story ? alt : [3, 4, 8].includes(m);
  const sky = h * (0.46 + 0.13 * b + 0.035 * y - 0.07 * journey),
    sx = w * (0.38 + 0.3 * a + 0.04 * x),
    sy = sky - h * (0.18 + 0.06 * d);
  gradient(c, h, night ? ink : shade, night ? shade : mist, night ? mist : cream, hot);
  c.fillRect(0, 0, w, h);
  const sun = r * (0.09 + 0.075 * s.bits[3] + 0.09 * journey);
  if (night)
    for (let j = 0; j < 144; j++)
      dot(c, j % 4 ? cream : hot, rand(j + s.seed) * w, rand(j * 3) * sky, rand(j) * 1.4 + 0.25);
  dot(c, night ? cream : hot, sx, sy, sun);
  if (night) dot(c, shade, sx + sun * 0.35, sy - sun * 0.1, sun * 0.89);
  for (let j = 0; j < 12; j++) {
    const z = rand(s.seed + 5 * j);
    const xx = w * ((((rand(j * 5) + t * 0.016 + 0.17 * journey) * (1 + 0.1 * z)) % 1.4) - 0.2);
    dot(
      c,
      cream + "36",
      xx,
      sky * (0.2 + 0.6 * z),
      w * (0.09 + rand(j) * 0.13),
      r * (0.004 + 0.014 * z),
    );
  }
  if (m === 3 || m === 7 || (story && m === 0)) {
    for (let i = 0; i < s.cast.length; i++) {
      const [u, v, e] = s.cast[i],
        X = w * ((u + (0.16 * t) / D + 0.3 * journey) % 1),
        Y = h * (0.17 + 0.28 * v + 0.04 * sin(t + i)),
        z = r * (0.026 + e * 0.042);
      dot(c, i % 2 ? hot : cream, X, Y, z, z * 1.13);
      dot(c, shade, X, Y, z * 0.56, z * 1.13);
      rect(c, ink, X - z * 0.15, Y + z * 1.25, z * 0.3, z * 0.28);
    }
  }
  for (let n = 0; n < 8; n++) {
    const z = n / 7,
      drift = (journey * 2.37 + 0.09 * x + 0.16 * a) * (z * z + 0.02) + 0.045 * sin(t + n);
    const base = sky + h * (z * 0.53 - 0.11) - r * (story ? 0 : 0.045 * sin(journey * PI));
    const f = [cream, mist, mist, shade, shade, ink, ink, ink][n];
    const ridge = (u: number) => {
      const j = u + drift;
      return (
        base +
        r *
          (sin(s.seed + j * (6 + s.bits[1] * 6) + n * 0.6) * 0.095 +
            sin(j * 17 + 2 * n) * 0.043 +
            sin(j * 28) * 0.019 +
            cos(68 * j + s.seed) * 0.008 +
            (sea && n >= 4 ? 0.018 * sin(j * 19 + t * 3) : 0))
      );
    };
    c.globalAlpha = 0.26 + 0.74 * z;
    if (sea && n >= 4) {
      const wave = (x: number) => base + r * 0.014 * sin(x * 0.013 + t * 4 + n);
      c.beginPath();
      c.moveTo(0, h);
      for (let j = 0; j <= w + 6; j += 6) c.lineTo(j, wave(j));
      c.lineTo(w, h);
      c.fillStyle = f;
      c.fill();
      for (let j = 0; j < 122; j++) {
        const xx = w * rand(j * 5 + n),
          yy = wave(xx) + rand(j * 7 + n) * 0.1 * h;
        line(
          c,
          abs(xx - sx) < sun * (0.23 + rand(j)) ? cream : mist + "66",
          xx,
          yy,
          xx + rand(j) * 0.054 * w,
          yy,
          1.4,
        );
      }
    } else {
      c.beginPath();
      c.moveTo(0, h);
      for (let j = 0; j <= 162; j++) c.lineTo((w * j) / 162, ridge(j / 162));
      c.lineTo(w, h);
      c.fillStyle = f;
      c.fill();
      if ((m === 1 || m === 5 || m === 7 || (story && m === 4)) && n >= 2)
        for (let j = -1; j <= 48; j++) {
          const order = j + floor(46 * drift),
            u = (j - ((drift * 46) % 1)) / 46;
          const X = w * u,
            Y = ridge(u),
            Z = r * z * (0.07 + 0.16 * rand(order + 248 * n));
          if (m === 1) poly(c, f, X - Z * 0.21, Y + 6, X, Y - Z, X + Z * 0.21, Y + 6);
          else {
            line(c, f, X, Y, X, Y - Z * 0.65, Z * 0.06);
            dot(c, n === 5 && j % 7 === 1 ? hot : f, X, Y - Z * 0.68, Z * 0.31, Z * 0.37);
          }
        }
      if ((m === 0 || m === 4 || m === 2) && n <= 5)
        for (let i = 0; i < 4; i++) {
          c.beginPath();
          for (let j = 0; j <= 125; j++) c.lineTo((w * j) / 125, ridge(j / 125) + 4 + i * 6);
          c.strokeStyle = cream + "5f";
          c.lineWidth = 1;
          c.stroke();
        }
    }
    c.globalAlpha = 1;
    if (n === 4) {
      const u = 0.66 - 0.24 * journey + 0.08 * x;
      const k = story ? (alt ? (m + 3) % 10 : m) : [6, 4, 5, 3, 0, 4, 9, 7, 2, 1][m];
      landmark(
        c,
        k,
        s.inks,
        w * u,
        sea ? base : ridge(u),
        (r / 750) * (0.74 + d * 0.29 + journey * 0.44),
        t,
      );
    }
    if (n === 6 && s.style === 2) {
      const top = h * 0.78;
      for (let i = 0; i < 12; i++) rect(c, ink, (i * w) / 11, top, r * 0.015, h);
      rect(c, ink, 0, top, w, 9);
      const L = r * 0.147,
        X = (w + 6 * L) * ((t / D + 0.37 + journey * 0.22) % 1) - 6 * L;
      for (let j = 0; j < 6; j++) {
        const q = X + L * j;
        rect(c, j ? ink : hot, q, top - L * 0.36, L * 0.97, L * 0.36);
        for (let i = 0; i < 4; i++)
          rect(c, cream, q + L * (0.1 + i * 0.22), top - L * 0.3, L * 0.14, L * 0.15);
      }
    }
  }
  for (let i = 0; i < 12; i++) {
    const xx = w * ((rand(i) + (t / D) * 0.18 + 0.05 * x) % 1),
      yy = h * (0.24 + rand(i + 12) * 0.23),
      z = r * (0.005 + 0.01 * rand(i));
    for (const j of [-1, 1]) line(c, ink, xx, yy, xx + j * z, yy - z * 0.6 * sin(t * 7 + i), 1.5);
  }
}
export function illusion({ s, c, w, h, r, t, p, alt, x, y }: Frame) {
  const [ink, cream, hot, mid, cold] = s.inks,
    m = s.mode;
  const [a, b, d] = camera(s, p),
    X = w * (0.4 + 0.2 * a + x * 0.13),
    Y = h * (0.4 + 0.18 * b + y * 0.11);
  const dark = alt !== (s.layout % 2 === 0);
  gradient(c, h, dark ? ink : cream, dark ? cold : mid);
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate(X, Y);
  if (m === 0 || m === 1 || m === 4) {
    c.rotate(0.1 * sin(t) + (p * PI) / 2 + s.style * 0.32);
    const z = r * (0.36 + 0.12 * d + 0.029 * s.style);
    for (let i = 0; i < 3; i++) {
      c.rotate(D / 3);
      for (let j = 0; j < 17; j++) {
        const u = j / 17 - 0.5,
          v = z * (0.31 + u * 0.21),
          A = u * z * 1.43,
          L = z * 0.087,
          H = z * 0.069;
        poly(c, hot, A, v, A + L, v, A + L, v + H, A, v + H);
        poly(c, cold, A + L, v, A + L + H, v - H, A + L + H, v, A + L, v + H);
        poly(c, i % 2 ? mid : cream, A, v, A + H, v - H, A + L + H, v - H, A + L, v);
      }
      const u = ((t / D + i / 3) % 1) - 0.5;
      dot(c, m === 4 ? ink : hot, u * z * 1.43, z * (0.31 + u * 0.21) - z * 0.09, z * 0.057);
    }
  } else if (m === 2 || m === 6 || m === 8) {
    for (let i = 0; i < 28; i++) {
      const u = (i + (t / D) * 3 + p * 6) % 28,
        z = r * 0.045 * pow2(u / 5);
      c.save();
      c.rotate(s.bits[3] * u * 0.15 + x * PI + t * 0.2);
      c.strokeStyle = i % 4 === 0 ? hot : i % 2 ? cream : ink;
      c.lineWidth = z * 0.08;
      if (m === 2) c.strokeRect(-z, -z, z * 2, z * 2);
      else {
        c.beginPath();
        c.arc(0, 0, z, PI, D);
        c.lineTo(z, z);
        c.lineTo(-z, z);
        c.closePath();
        c.stroke();
      }
      c.restore();
    }
    dot(c, hot, 0, 0, r * 0.038);
  } else {
    const n = 14 + floor(s.bits[2] * 10) + s.style * 5;
    for (let i = 0; i < n; i++) {
      const u = (i / n) * D + t;
      const xx = cos(u) * r * (0.23 + 0.08 * d),
        yy = sin(u * (m === 7 ? 2 : 1)) * r * 0.26;
      c.save();
      c.translate(xx, yy);
      c.rotate(u * (m === 3 ? 1.5 : 2) + p * PI);
      c.scale(1, 1 + cubic(sin(u + 2 * t)) * 0.6);
      dot(c, i % 3 === 0 ? hot : i % 2 ? ink : cream, 0, 0, r * 0.145, r * 0.05);
      dot(c, i % 2 ? cold : mid, r * 0.035, 0, r * 0.08, r * 0.027);
      c.restore();
    }
    dot(c, cream, 0, 0, r * 0.115);
    dot(c, hot, cos(t) * r * 0.065, sin(t) * r * 0.065, r * 0.085);
  }
  c.restore();
}
function pow2(v: number) {
  return 2 ** v;
}
function cubic(x: number) {
  return x * x * x;
}
export function morph({ s, c, w, h, r, t, p, x, y, alt }: Frame) {
  const [ink, cream, hot, mid, cold] = s.inks;
  const [a, b, d] = camera(s, p),
    X = w * (0.5 + x * 0.12),
    Y = h * (0.5 + y * 0.1),
    m = s.mode;
  const q = ease(p) + 0.11 * sin(t * 2) * sin(p * PI);
  gradient(c, h, s.layout % 2 ? cream : ink, s.layout % 2 ? mid : cold);
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate(X, Y);
  c.rotate(p * 0.93 + t * 0.12);
  const sides = 3 + floor(s.bits[1] * 7),
    loops = 38 + floor(s.bits[3] * 27);
  for (let i = 0; i < loops; i++) {
    const v = i / loops,
      u = t + i * 0.041 + s.style * 0.42;
    c.beginPath();
    for (let j = 0; j <= 180; j++) {
      const theta = (D * j) / 180;
      const A = 0.13 + 0.21 * v + 0.086 * cos(theta * (3 + m) + u * 2);
      const B = 0.18 + 0.18 * v + 0.094 * sin(sides * theta - u * 3);
      const U = theta + 0.32 * cos(sides * theta + u) * (a + 0.24);
      const xa = A * cos(theta * ((m % 3) + 1) + u * 0.37),
        ya = A * sin(theta + u * 0.37);
      const xb = B * cos(U + (alt ? u : -u) * 0.5),
        yb = B * sin(U * (alt ? 3 : 1) + (alt ? u : -u) * 0.5);
      c.lineTo(
        r * (xa * (1 - q) + xb * q) * (1 + 0.18 * d),
        r * (ya * (1 - q) + yb * q) * (0.9 + 0.24 * b),
      );
    }
    c.strokeStyle = i % 11 === 0 ? hot : i % 3 === 0 ? mid : s.layout % 2 ? ink : cream;
    c.lineWidth = (i % 11 === 0 ? 2.8 : 0.91) * max(1, r / 850);
    c.stroke();
  }
  c.restore();
}
