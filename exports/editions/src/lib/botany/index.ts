import type { Draw } from "../spec";
type Paint = string | CanvasGradient;
const { sin, cos, PI, abs, min, max, sqrt } = Math,
  tau = PI * 2;
const sky = [
  "452353 e3969c ffd3ac 17575c 9bc974",
  "112049 5069ac e48dac 163459 43aaa8",
  "103f45 5ba5a5 d7dbb2 144045 a9d35a",
  "056a8f 89dce0 fffac7 155344 92c34b",
  "080e29 241749 616694 102038 369988",
  "869ad1 dae7f1 fff9dc 2d6062 9adbae",
  "cb693c f8b376 fff4cd 5a4438 b5b452",
  "321c40 cb4d55 ffad51 31183f 699268",
  "733139 eb926c f8eec8 5e2a39 d49434",
  "15233b 226276 ffb578 0b2331 20a48c",
].map((v) => v.split(" ").map((z) => "#" + z));
function smooth(n: number) {
  const a = max(0, min(n, 1));
  return a * a * (3 - 2 * a);
}
export const draw: Draw = (c, width, height, p, s, u, x, y, a) => {
  const factor = min(width, height) / 1000,
    w = width / factor,
    h = height / factor;
  const t = u * s.seconds,
    k = s.kind,
    q = p.habitat;
  const [top, middle, glow, dark, leaf] = sky[s.light],
    [, , , , , base, edge, throat] = p.colors;
  const [rays, rings, wide, taper, curl] = p.anatomy;
  const [dew, gust, night, burst] = [0, 1, 2, 3].map((i) => (p.gesture === i ? a : 0));
  let state = s.seed;
  const rnd = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const range = (l: number, r: number) => l + (r - l) * rnd();
  const wind = sin(t * 1.35 + p.wind) + 0.38 * sin(2.57 * t),
    sway = wind * (12 + gust * 35) * p.wind;
  const dx = (x - 0.5) * 170 + (u - 0.5) * s.pan * 230,
    dy = (y - 0.5) * 130;
  const ink = "#0d182c",
    white = "#fffcea",
    gold = "#ffcf54";
  function fill(z: Paint) {
    c.fillStyle = z;
    c.fill();
  }
  function pen(z: Paint, b: number) {
    c.lineWidth = b;
    c.strokeStyle = z;
    c.stroke();
  }
  function oval(X: number, Y: number, rx: number, ry: number, z: Paint, angle = 0) {
    c.beginPath();
    c.ellipse(X, Y, rx, ry, angle, 0, tau);
    fill(z);
  }
  function line(X: number, Y: number, U: number, V: number, z: Paint, b = 1) {
    c.beginPath();
    c.moveTo(X, Y);
    c.lineTo(U, V);
    pen(z, b);
  }
  function grad(X: number, Y: number, U: number, V: number, ...colors: string[]) {
    const g = c.createLinearGradient(X, Y, U, V);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function halo(X: number, Y: number, r: number, z: string) {
    const g = c.createRadialGradient(X, Y, 0, X, Y, r);
    g.addColorStop(0, z);
    g.addColorStop(1, z.slice(0, 7) + "00");
    oval(X, Y, r, r, g);
  }
  function blade(
    X: number,
    Y: number,
    L: number,
    angle: number,
    b: number,
    shade: string,
    face: string,
    vein = false,
  ) {
    c.save();
    c.translate(X, Y);
    c.rotate(angle);
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-b * 0.78, -0.18 * L, -b, -0.61 * L, 0.19 * L, -L);
    c.quadraticCurveTo(b * 1.85, -0.63 * L, 0, 0);
    fill(vein ? grad(0, 0, 0.18 * L, -L, shade, face) : shade);
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(-0.12 * b, -L * 0.63, 0.19 * L, -L);
    c.quadraticCurveTo(1.85 * b, -L * 0.63, 0, 0);
    fill(face + "70");
    if (vein) {
      c.beginPath();
      for (let i = 1; i <= 8; i++) {
        const v = i / 11;
        c.moveTo(-b * 0.47 * sin(v * PI) + L * 0.1 * v * v, -L * (v + 0.075));
        c.lineTo(0.13 * L * v * v, -L * v);
        c.lineTo(0.14 * L * v * v + b * 0.9 * sin(v * PI), -L * (v + 0.17));
      }
      pen(white + "43", 1.4);
    }
    c.restore();
  }
  c.save();
  c.scale(factor, factor);
  c.lineCap = "round";
  const mx = w * (0.5 - 0.32 * s.pan) + dx * 0.18,
    my = h * (0.17 + (s.lens % 3) * 0.1) + dy * 0.2;
  c.fillStyle = grad(0, 0, 0, h, top, middle, glow, dark);
  c.fillRect(0, 0, w, h);
  halo(mx, my, 530, glow + "ee");
  if (k === 11 || q % 3 !== 2 || s.light === 4) {
    const r = k === 11 ? 250 : range(42, 130);
    oval(mx, my, r, r, white + "d8");
  }
  // Background layers at different optical distances
  if ([0, 1, 4, 5, 6, 8].includes(q) || k === 4) {
    for (let j = 0; j < 4; j++) {
      const depth = (j + 1) / 4;
      c.beginPath();
      c.moveTo(-1, h);
      for (let i = -1; i <= 84; i++) {
        const X = (i * w) / 83;
        const wave = X * 0.004 + dx * 0.004 * depth + s.seed * 0.21 + j;
        c.lineTo(
          X,
          h * (0.46 + 0.078 * j) +
            73 * sin(wave) +
            23 * sin(wave * 2.4) +
            10 * sin(wave * 6) +
            dy * depth * 0.45,
        );
      }
      c.lineTo(w + 1, h);
      fill([middle + "88", top + "77", dark + "98", dark + "e8"][j]);
    }
    if ([1, 4, 8].includes(q)) {
      c.fillStyle = grad(0, 0.61 * h, 0, h, glow, middle, dark);
      c.fillRect(0, 0.66 * h, w, 0.34 * h);
      for (let i = 0; i < 110; i++) {
        const l = range(8, 120),
          v = range(0.67, 1) * h;
        oval(
          i % 3 ? rnd() * w : mx + range(-140, 140) + sin(3 * t + i) * 18,
          v,
          l,
          1.7,
          i % 3 ? dark + "32" : white + "be",
        );
      }
    }
  } else {
    for (let i = 0; i < 20; i++) {
      const xx = rnd() * w + dx * range(0.08, 0.48),
        wide = range(10, 145);
      line(xx, h + 110, xx + range(-120, 120), -110, i % 2 ? dark + "4a" : top + "46", wide);
    }
  }
  if (k === 10 || q === 9) {
    c.save();
    c.translate(0.5 * w + dx * 0.35, h * 0.63 + dy * 0.5);
    for (let i = 1; i <= 6; i++) {
      const rad = i * w * 0.135;
      c.beginPath();
      c.arc(0, 0, rad, PI, tau);
      pen(dark + "96", 4 + i);
      for (const j of [-1, 1]) line(j * rad, 0, j * rad, h, dark + "97", 7);
    }
    for (let i = 0; i <= 12; i++)
      line(0, 0, w * cos((i * PI) / 12), -w * sin((i * PI) / 12), dark + "aa", 6);
    c.restore();
  }
  for (let i = 0; i < 42; i++) {
    const r = range(8, 73);
    oval(
      rnd() * w + dx * 0.35 + 15 * sin(i + t * 0.4),
      rnd() * h + dy * 0.4,
      r,
      r,
      white + (i % 2 ? "18" : "27"),
    );
  }
  for (let i = 0; i < 19; i++) {
    const X = range(-130, w + 130);
    blade(
      X,
      h + 35,
      range(0.19, 0.61) * h,
      range(-0.65, 0.54) + sway * 0.0012,
      range(28, 110),
      i % 2 ? dark : ink,
      dark,
    );
  }
  c.fillStyle = "#101638";
  c.save();
  c.globalAlpha = night * 0.76;
  c.fillRect(0, 0, w, h);
  c.restore();
  const scale = 1 + (s.lens % 2 === 0 ? 1 : -1) * (u - 0.38) * (s.lens < 3 ? 0.27 : 0.45);
  const cx = w * (0.5 + 0.19 * s.pan) + dx * 0.54 + sway,
    cy = h * (0.44 + s.slant * 0.003) + dy * 0.63 + sin(0.64 * t) * 25;
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.rotate(0.09 * s.side * (u - 0.4));
  function petal(L: number, B: number, twist: number, detailed: boolean) {
    const g = grad(-B, 0, B * 0.6, -L, throat, base, edge);
    // Two unequal lobes curl along the central rib.
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-B, -L * 0.24, -B * (1.6 + taper), -L * (0.69 + taper * 0.39), twist, -L);
    c.bezierCurveTo(
      B * (1.65 + taper) + twist,
      -L * (0.68 + taper * 0.43),
      B * 0.8,
      -L * 0.18,
      0,
      0,
    );
    fill(g);
    if (!detailed) return;
    pen(edge + "83", 1.25);
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(-B * 0.18, -0.5 * L, twist, -L);
    c.bezierCurveTo(
      B * (1.65 + taper) + twist,
      -L * (0.68 + taper * 0.43),
      B * 0.8,
      -L * 0.18,
      0,
      0,
    );
    fill(white + "22");
    c.beginPath();
    for (let i = -p.venation; i <= p.venation; i += 2) {
      const d = i / p.venation;
      c.moveTo(0, 0);
      c.quadraticCurveTo(
        d * B * 1.35,
        -0.54 * L,
        twist * 0.63 + d * B * 0.5,
        -L * (0.94 - 0.14 * d * d),
      );
    }
    pen(white + "47", max(0.68, L * 0.004));
    if (p.cultivar % 4 === 2)
      for (let i = 0; i < 7; i++)
        oval(sin(i * 11) * B * 0.5, -L * (0.3 + 0.04 * i), L * 0.014, L * 0.023, throat + "96");
  }
  function stem(X: number, Y: number, L: number, bend: number, b = 10, detailed = true) {
    c.beginPath();
    c.moveTo(X, Y);
    c.quadraticCurveTo(X + bend, Y + L * 0.54, X - bend * 0.25, Y + L);
    pen(dark, b);
    pen(leaf + "93", b * 0.46);
    for (let i = 0; i < (detailed ? 5 : 2); i++) {
      const v = 0.18 + i * 0.14;
      blade(
        X + bend * (2 * v - 2.25 * v * v),
        Y + L * (1.08 * v - 0.08 * v * v),
        min(355, abs(L) * 0.49) * (1 + 0.23 * sin(i * 21)),
        (i % 2 ? 1 : -1) * (0.7 + 0.26 * sin(i + 1) + wind * 0.05) + (L < 0 ? PI : 0),
        b * (2.7 + (p.cultivar % 4)),
        dark,
        leaf,
        detailed,
      );
    }
  }
  function flower(
    X: number,
    Y: number,
    rad: number,
    tilt: number,
    openness: number,
    offset: number,
    detail = true,
  ) {
    c.save();
    c.translate(X, Y);
    c.rotate(offset * 0.14 + s.slant * 0.009);
    const turn = t * 0.055 + s.side * 0.19 * sin(t * 0.53) + offset;
    for (let layer = 0; layer < (detail ? rings : 1); layer++) {
      const R = rad * (1 - layer * 0.18);
      const N = detail ? rays : min(rays, 10);
      const open = 0.18 + 0.82 * smooth(openness - 0.045 * layer);
      for (let j = 0; j < N; j++) {
        const ang = (tau * j) / N + turn + layer * 0.31;
        const bias = sin(phaseOf(j) + t * 1.4) * 0.035;
        const dx = sin(ang) * open,
          dy = -cos(ang) * tilt * open - (1 - open) * 0.75;
        const len =
          R * (0.98 + 0.064 * sin(j * 5 + offset) + bias) * max(0.001, sqrt(dx * dx + dy * dy));
        c.save();
        c.rotate(Math.atan2(dx, -dy));
        c.scale(smooth(len / (0.28 * R)), 1);
        petal(len, R * wide * (0.43 + 0.57 * open), R * curl * (0.5 + 0.23 * cos(t + j)), detail);
        c.restore();
      }
    }
    c.scale(1, max(0.52, tilt));
    const disk = rad * (0.12 + 0.024 * (p.cultivar % 5));
    oval(0, 0, disk * 1.07, disk * 1.07, throat);
    oval(0, 0, disk * 0.83, disk * 0.83, grad(0, -disk, 0, disk, gold, base, throat));
    if (detail)
      for (let i = 0; i < 68; i++) {
        const ang = i * 2.39996 + turn,
          r = sqrt(i / 68) * disk * 1.15;
        oval(cos(ang) * r, sin(ang) * r, disk * 0.083, disk * 0.106, i % 3 ? gold : white, ang);
      }
    c.restore();
  }
  function phaseOf(j: number) {
    return j * 83 + (s.seed % 97);
  }
  function drop(X: number, Y: number, r: number) {
    oval(X, Y, r, r, grad(X, Y - r, X, Y + r, ink + "b9", dark + "44", white + "c7"));
    pen(white + "92", max(1, r * 0.022));
    oval(X - r * 0.33, Y - r * 0.53, r * 0.24, r * 0.104, white + "d7", -0.53);
    oval(X + r * 0.45, Y + r * 0.5, r * 0.07, r * 0.07, white + "e4");
  }
  function courier(X: number, Y: number, z: number, bee: boolean) {
    c.save();
    c.translate(X, Y);
    c.rotate(0.24 * sin(t * 4));
    c.scale(z, z);
    if (bee) {
      oval(0, 0, 69, 41, ink);
      for (let i = 0; i < 3; i++) oval(i * 29 - 22, 0, 9, 40 - i * 3, gold, -0.18);
      oval(-59, -5, 30, 31, ink);
      oval(-72, -12, 7, 7, white);
      for (let i = 0; i < 2; i++)
        oval(i * 36, -53, 32, 68 + 24 * sin(36 * t), white + "a8", i * 0.45 + 0.22);
    } else {
      for (const d of [-1, 1]) {
        c.save();
        c.scale(d * (0.69 + 0.31 * sin(t * 12)), 1);
        for (let i = 0; i < 2; i++) {
          c.save();
          c.rotate(i * 1.28 - 2.16);
          oval(0, 108, 67, 114, ink);
          oval(0, 99, 57, 94, grad(0, 60, 0, 180, gold, base));
          for (let j = -2; j <= 2; j++) {
            line(0, 20, 20 * j, 188 - j * j * 9, ink, 3.7);
            oval(19 * j, 208 - j * j * 7, 4.6, 4.6, white);
          }
          c.restore();
        }
        c.restore();
      }
      oval(0, 8, 12, 67, ink);
      for (const d of [-1, 1]) line(0, -39, d * 34, -86, ink, 3);
    }
    c.restore();
  }

  const side = s.side,
    slant = s.slant * 0.01;
  if (k === 2) {
    // Macro view of packing in the capitulum, following the golden angle.
    c.rotate(side * (u - 0.5) * 0.63);
    flower(0, 0, 1090, 0.86, 1, 0.8, false);
    c.scale(1, 0.84 + slant * 0.22);
    const N = 278 + 8 * p.venation;
    for (let i = N; i >= 0; i--) {
      const turn = i * 2.3999632 + s.lens;
      const r = 27 * sqrt(i + 1) * (1 + 0.12 * sin(PI * u - i / N));
      c.save();
      c.rotate(turn);
      const length = (20 + (54 * i) / N) * (0.89 + 0.19 * sin(3 * t - i * 0.08));
      oval(
        0,
        -r,
        length * 0.58,
        length,
        grad(0, -r - length, 0, -r + length, edge, i % 3 ? gold : base, throat),
      );
      oval(-6, -r - length * 0.52, length * 0.26, length * 0.21, white + "9c");
      c.restore();
    }
  } else if (k === 3) {
    stem(0, 0, h, -sway - 60, 14);
    c.rotate(0.3 * side - 0.19 * u);
    oval(0, 0, 59, 59, throat);
    for (let i = 0; i < 79; i++) {
      const ang = (tau * i) / 79,
        rad = range(157, 257);
      const drift = smooth((u - 0.17 - rnd() * 0.75) * 1.65);
      const X = drift * (w * 0.85 * side + 30 * sin(t + i)),
        Y = drift * (-h * 0.45 + sin(i * 17) * 310);
      c.save();
      c.translate(X, Y);
      c.rotate(ang + 0.15 * sin(i + t) + drift * side * 2.8);
      line(0, -33, 0, -rad, white + "d7", 1.6);
      oval(0, -38, 5, 17, drift > 0 ? throat : gold);
      c.beginPath();
      for (let f = -6; f <= 6; f++) {
        c.moveTo(0, -rad);
        c.quadraticCurveTo(f * 7, -rad - 12, 10 * f, -rad - 70 + 0.99 * f * f);
      }
      pen(white + "ee", 1.4);
      c.restore();
    }
  } else if (k === 4 || k === 10 || k === 12) {
    const hanging = k === 12,
      n = k === 10 ? 5 : 13;
    for (let i = 0; i < n; i++) {
      const vr = i / n,
        X = (rnd() - 0.5) * w * 1.65 + sway * (vr - 1);
      const Y = (hanging ? -1 : 1) * (range(-0.23, 0.3) + vr * 0.3) * h;
      const L = (hanging ? -h : h) * 1.5 - Y;
      const r = 55 + vr * 112;
      stem(X, Y, L, side * range(20, 137) - sway, 6 + vr * 5, false);
      flower(X, Y, r, 0.45 + vr * 0.47, u * 0.7 + vr * 0.35 + 0.26, i, false);
    }
    stem(0, 0, hanging ? -h : h, side * 205 - sway, 18);
    flower(0, 0, k === 10 ? 283 : 194, 0.78 + slant * 0.38, 0.45 + u * 0.77, s.lens);
  } else if (k === 6) {
    // Logarithmic crozier with successive leaflets along the unfurling rachis.
    for (let v = -1; v <= 1; v++) {
      c.save();
      c.translate(v * 365, v * v * 243);
      c.scale(side, 1);
      c.rotate(slant * 0.75 - 0.2 * gust);
      const l = 230 + u * 100;
      const stretch = 1.9 + u * 1.7;
      function loc(i: number): [number, number] {
        const z = i / 90,
          phi = z * tau * stretch + 0.27;
        const r = l * Math.exp(-2.7 * z);
        return [r * cos(phi), -r * sin(phi)];
      }
      const [X, Y] = loc(0);
      c.beginPath();
      c.moveTo(-74, h);
      c.quadraticCurveTo(X + 22, 140, X, Y);
      for (let i = 1; i <= 90; i++) c.lineTo(...loc(i));
      pen(dark, 19);
      pen(leaf, 11);
      pen(white + "90", 2);
      for (let i = 0; i < 90; i += 2) {
        const [X, Y] = loc(i);
        const ang = (i / 90) * tau * stretch + PI * 0.54;
        const r = 179 * Math.exp((-2.9 * i) / 90) * (0.7 + 0.28 * u);
        blade(X, Y, r, ang - 0.5, r * 0.31, dark, leaf);
        if (i % 8 === 0) drop(X, Y, 4 + r * 0.08);
      }
      for (let i = 0; i < 5; i++)
        blade(
          167 - i * 32,
          90 + i * 124,
          192 + i * 30,
          0.99 * (i % 2 ? 1 : -1),
          53,
          dark,
          leaf,
          true,
        );
      c.restore();
    }
  } else if (k === 7) {
    c.rotate(slant + 0.45 * side + 0.23 * sin(t));
    const g = grad(-280, 430, 280, -510, dark, leaf, dark);
    c.fillStyle = g;
    c.fillRect(-w, -h, w * 2, h * 2);
    for (const i of [-1, 1]) {
      for (let j = -15; j <= 15; j++) {
        const X = i * w,
          Y = 90 * j;
        c.beginPath();
        c.moveTo(0, Y);
        c.bezierCurveTo(0.15 * X, Y - 21, 0.21 * X, Y - 241, X, Y - 530);
        pen(glow + "48", 8);
        pen(dark + "91", 2);
      }
    }
    line(0, -h, 0, h, leaf, 28);
    line(-4, -h, -4, h, white + "86", 4);
    for (let i = 0; i < 49; i++) {
      const X = range(-1, 1) * w * 0.68,
        Y = range(-1, 1) * h * 0.72;
      if (X * X + Y * Y > 97000) drop(X, Y, range(7, 58));
    }
    c.translate(0, h * 0.37 * (u * u - 0.19));
    oval(12, 35, 242, 227, dark + "8e");
    oval(0, 0, 233, 233, grad(0, -240, 0, 240, middle, glow, dark));
    c.save();
    c.clip();
    flower(50, 35, 196, 0.83, 0.86, s.pan);
    c.restore();
    drop(0, 0, 233);
  } else if (k === 13) {
    c.rotate(slant - 0.83 * side + 0.09 * wind);
    stem(0, -h * 0.74, h * 1.83, 56, 29);
    for (let i = -4; i <= 4; i++) {
      const f = i % 2 === 0 ? 1 : -1,
        Y = i * 149;
      const r = range(64, 126) * (0.72 + 0.48 * smooth(u * 1.6 - i * 0.08));
      blade(20, Y, 375, f * 1.6, 122, dark, leaf, true);
      line(25, Y, f * 128, Y + 38, dark, 7);
      const X = f * 128 + sin(t + 0.12 * i) * 8;
      const sphere = c.createRadialGradient(X - r * 0.32, Y + 19, 1, X, Y + 77, 1.18 * r);
      sphere.addColorStop(0, edge);
      sphere.addColorStop(0.38, base);
      sphere.addColorStop(0.87, throat);
      sphere.addColorStop(1, ink);
      oval(X, Y + 77, r, r, sphere);
      oval(X - r * 0.42, Y + 47, r * 0.23, r * 0.1, white + "ad", -0.73);
      for (let j = 0; j < 5; j++)
        oval(X, Y + 77 + r * 0.64, r * 0.23, r * 0.046, dark, (j * PI) / 5);
    }
  } else if (k === 9) {
    for (let i = 0; i < 65; i++) {
      const X = range(-w, w) + side * (u - 0.5) * 302 + sway * 2;
      const Y = range(-1.65, 0.68) * h + u * h * 0.94 + sin(i + t) * 46;
      const r = range(57, 140) * (1 + i * 0.012);
      c.save();
      c.translate(X, Y);
      c.rotate(t * (0.8 + sin(i) * 0.48) + i * 14);
      c.scale(0.22 + 0.85 * abs(cos(t + i)), 1);
      petal(r, r * (0.26 + wide * 0.33), r * 0.16, i > 25);
      c.restore();
    }
  } else {
    const pollinator = k === 1 || k === 8,
      close = k === 5;
    const fx = pollinator ? -125 * side : 0,
      fy = pollinator ? 161 : 0;
    const tilt = k === 11 ? 0.42 : close ? 0.81 : 0.85 + slant * 0.4;
    const r = close ? 644 : pollinator ? 258 : 356;
    const openness = k === 0 ? 0.14 + u * 1.17 : k === 11 ? 0.57 + u * 0.63 : 0.81 + u * 0.25;
    for (const i of [-1, 1]) {
      const X = i * w * 0.42 - sway * 0.5,
        Y = h * (0.21 + 0.17 * i * side);
      stem(X, Y, h, 85 * i, 9, false);
      flower(X, Y, 108 + i * 28, 0.67, 0.62 + 0.45 * u, i, false);
    }
    stem(fx, fy, h * 1.3, 177 * side - sway, 22);
    flower(fx, fy, r, tilt, openness, s.pan);
    if (pollinator) {
      const lift = (1 + cos(tau * u)) * 0.5;
      const X = fx + side * (28 + lift * 323 + 43 * sin(9 * u)),
        Y = fy - 104 - 237 * lift + 13 * cos(9 * t);
      courier(X, Y, k === 1 ? 1.2 : 1.27, k === 8);
    }
    if (close)
      for (let i = 0; i < 12; i++) {
        const phi = (tau * i) / 12 + t * 0.04;
        drop(fx + cos(phi) * 370, fy + sin(phi) * 287, 17 + 9 * cos(i * 5));
      }
  }
  c.restore();
  c.save();
  c.scale(factor, factor);
  // Near-field particles move faster than the light and air behind the subject.
  for (let i = 0; i < 102; i++) {
    const v = range(0.25, 1.5);
    const X = (range(-0.4, 1.3) + u * 0.23 * v) * w + sway * v + dx;
    const Y = (range(-0.19, 1.45) - u * 0.33 * v) * h + dy + 34 * cos(i + t * v);
    oval(X, Y, 2.6 * v, 2.6 * v, i % 2 ? white + "ac" : gold + "ab");
  }
  c.save();
  c.globalAlpha = night * 0.26;
  c.fillStyle = top;
  c.fillRect(0, 0, w, h);
  c.globalAlpha = max(night, burst);
  for (let i = 0; i < 58; i++) {
    const ang = (tau * i) / 58,
      rad = (141 + 647 * a) * rnd();
    const X = cx + cos(ang) * rad + 21 * sin(t + i),
      Y = cy + sin(ang) * rad + 32 * cos(t + i);
    halo(X, Y, 33, gold + "78");
    oval(X, Y, 3.8, 3.8, white);
  }
  c.restore();
  c.globalAlpha = max(dew, s.light === 2 ? 0.42 : 0);
  for (let i = 0; i < 119; i++) {
    const X = rnd() * w,
      Y = ((rnd() + t * range(0.62, 1.23)) % 1) * (h + 174) - 88;
    line(X, Y, X - 25, Y + 77, white + "9c", 1.7);
  }
  c.restore();
};
