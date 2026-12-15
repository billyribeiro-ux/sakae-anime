import type { Draw } from "../spec";
type Ink = string | CanvasGradient;
const { sin, cos, PI, min, max, floor, abs } = Math,
  tau = PI * 2;
const mod = (n: number, d: number) => n - d * floor(n / d);
const mix = (a: string, b: string, t: number) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const W = (w * 900) / h,
    L = min(W, 900),
    k = s.view,
    t = (u - 0.36) * s.seconds * p.pace,
    px = x - 0.5,
    py = y - 0.5,
    [sky, air, hill, ridge, ink, gold, water, paint] = p.colors,
    milk = "#fff3d5",
    tar = "#100f20",
    shade = mix(ink, paint, 0.48),
    metal = mix(ink, air, 0.49),
    panel = mix(air, milk, 0.6),
    lamp = mix(gold, milk, 0.41),
    deep = [2, 6, 8, 13, 15].includes(p.grade),
    q = s.country;
  const random = (i: number) => {
    let z = Math.imul((s.seed ^ i) + 1, 0x45d9f3b);
    z = Math.imul(z ^ (z >>> 16), 0x45d9f3b);
    return ((z ^ (z >>> 16)) >>> 0) / 4294967296;
  };
  const box = (x: number, y: number, w: number, h: number, v: Ink) => {
    c.fillStyle = v;
    c.fillRect(x, y, w, h);
  };
  const fill = (v: Ink) => {
    c.fillStyle = v;
    c.fill();
  };
  const stroke = (v: Ink, r = 1) => {
    c.lineWidth = r;
    c.strokeStyle = v;
    c.stroke();
  };
  const dot = (x: number, y: number, r: number, v: Ink, b = r) => {
    c.beginPath();
    c.ellipse(x, y, r, b, 0, 0, tau);
    fill(v);
  };
  const points = (z: number[]) => {
    c.beginPath();
    for (let i = 0; i < z.length; i += 2) c.lineTo(z[i], z[i + 1]);
  };
  const poly = (v: Ink, ...z: number[]) => {
    points(z);
    fill(v);
  };
  const line = (v: Ink, r: number, ...z: number[]) => {
    points(z);
    stroke(v, r);
  };
  const grad = (a: CanvasGradient, v: string[]) => {
    v.forEach((color, i) => a.addColorStop(i / (v.length - 1), color));
    return a;
  };
  const ramp = (y: number, b: number, ...v: string[]) =>
    grad(c.createLinearGradient(0, y, 0, b), v);
  const halo = (x: number, y: number, r: number, col: string) =>
    dot(
      x,
      y,
      r,
      grad(c.createRadialGradient(x, y, 0, x, y, r), [col + "be", col + "39", col + "00"]),
    );
  const round = (x: number, y: number, w: number, h: number, r: number, v: Ink) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    fill(v);
  };
  const move = (x: number, y: number, z = 1, a = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(z, z);
  };
  const pop = () => c.restore();
  const pan = t * (20 + s.scale * 25) + px * 105;
  const sun = W * s.sun - pan * 0.36,
    sy = s.drop * 900 + py * 42;
  const city = (base: number, shift: number, sz: number, color: string) => {
    const d = sz * 68;
    for (let n = floor(shift / d) - 2; n < (W + shift) / d + 2; n++) {
      const X = n * d - shift,
        H = sz * (38 + random(n * 17 + 21) ** 2 * 270),
        Y = base - H,
        r = random(n + 349),
        D = d * (0.6 + 0.65 * r);
      box(X, Y, D, H + 5, color);
      box(X, Y, D * 0.16, H, milk + "18");
      if (r > 0.6) {
        box(X + D * 0.17, Y - 13, D * 0.7, 14, color);
        box(X + D * 0.5, Y - r * 62, 2, 70, color);
        dot(X + D * 0.5, Y - r * 62, 2, "#fa8364");
      }
      for (let j = 0; j < H / 17 - 1; j++) {
        box(X + D * 0.24, Y + 8 + j * 17, D * 0.65, 5, ink + "40");
        if (random(n * 47 + j) > 0.62) box(X + D * 0.25, Y + 8 + j * 17, D * 0.21, 5, gold + "b0");
      }
    }
  };
  const tree = (x: number, y: number, r: number, v: string) => {
    box(x - r * 0.02, y - r * 0.9, r * 0.04, r, v);
    if (q === 6 || q === 5 || q === 1) {
      dot(x, y - r * 0.7, r * 0.33, v, r * 0.47);
      dot(x - r * 0.07, y - r * 0.79, r * 0.23, milk + "14");
    } else
      for (let i = 0; i < 4; i++) {
        const w = r * (0.1 + 0.04 * i),
          b = y - r * (0.7 - 0.165 * i);
        poly(v, x - w, b, x, b - r * 0.44, x + w, b);
      }
  };
  const lighthouse = (X: number, Y: number, R: number) => {
    move(X, Y, R);
    poly(ink, -130, 0, -52, -34, 12, -49, 100, 0);
    poly(panel, -31, -30, -16, -196, 16, -196, 31, -30);
    for (let j = 0; j < 3; j++) box(-17 - j * 4, -185 + j * 55, 34 + 8 * j, 27, paint);
    poly(ink + "80", 0, -196, 17, -195, 31, -34, 0, -36);
    box(-29, -207, 58, 14, ink);
    box(-16, -234, 32, 28, lamp);
    poly(ink, -26, -233, 0, -257, 26, -233);
    const dir = cos(t * 0.5);
    poly(gold + "25", 0, -229, dir * 690, -292, dir * 690, -165, 0, -216);
    halo(0, -222, 56, gold);
    pop();
  };
  const backdrop = (base: number, scroll = pan, sea = false) => {
    box(-200, -200, W + 400, 1400, ramp(-80, base, sky, mix(air, sky, 0.48), air));
    if (deep)
      for (let i = 0; i < 106; i++)
        dot(
          random(i) * W - scroll * 0.03,
          random(i + 300) * base,
          random(i + 77) * 1.6 + 0.4,
          milk + "ab",
        );
    const radius = ((s.optics === 2 ? 165 : 72) * s.scale * L) / 900;
    halo(sun, sy, radius * 2.9, gold);
    dot(sun, sy, radius, deep ? milk : lamp);
    if (s.weather !== 1)
      for (let i = 0; i < 17; i++) {
        const xx = mod(random(i + 133) * (W + 720) - scroll * 0.17 + t * 5, W + 720) - 360,
          yy = random(i + 12) * base * 0.87,
          B = 45 + random(i + 340) * 270;
        poly(
          (i % 4 ? milk : hill) + "2b",
          xx - B,
          yy,
          xx - B * 0.27,
          yy - 7,
          xx,
          yy - 11,
          xx + B,
          yy,
          xx - B * 0.22,
          yy + 6,
        );
      }
    for (let j = 0; j < 3; j++) {
      const off = scroll * (0.24 + j * 0.36),
        bucket = j * 1065,
        face = [mix(air, hill, 0.42), hill, ridge][j],
        start = base - 150 + j * 59;
      const crest = (v: number) => start + sin(v * 0.013 + j) * 28 + cos(v * 0.005) * 60;
      const d = (q === 3 ? 120 : 55) * s.scale;
      c.beginPath();
      for (let i = floor(off / d) - 1; i < (W + off) / d + 1; i++) {
        const a = i * d - off,
          b = crest(i * d) - random(i + bucket) * (q === 2 || q === 4 ? 196 : 81);
        c.lineTo(a, b);
        if (q === 3) {
          c.lineTo(a + d * 0.17, b - 87);
          c.lineTo(a + d * 0.78, b - 87);
        }
      }
      c.lineTo(W + 300, 1100);
      c.lineTo(-300, 1100);
      fill(ramp(start - 168, base, face, mix(face, air, 0.32)));
      if (q === 2 || q === 4)
        for (let i = floor(off / d) - 1; i < (W + off) / d + 1; i++) {
          const a = i * d - off,
            b = crest(i * d) - random(i + bucket) * 196;
          const prev = crest((i - 1) * d) - random(i - 1 + bucket) * 196,
            next = crest((i + 1) * d) - random(i + 1 + bucket) * 196;
          if (prev > b && next > b)
            poly(
              milk + "b0",
              a - d * 0.43,
              b + (prev - b) * 0.43,
              a,
              b,
              a + d * 0.43,
              b + (next - b) * 0.43,
              a + 6,
              b + 18,
              a - 6,
              b + 28,
            );
        }
    }
    if (k === 8 || q === 1 || q === 9) city(base, scroll, 1.32, ink);
    else if (q === 0 || q === 6 || q === 4 || q === 5) {
      for (let j = 0; j < 2; j++)
        for (
          let i = floor((scroll * (1 + j * 0.4)) / 41) - 2;
          i < (W + scroll * (1 + j * 0.4)) / 41 + 2;
          i++
        ) {
          tree(
            i * 41 - scroll * (1 + j * 0.4),
            base + 17,
            (0.28 + random(i + 343)) * 120,
            j ? ink : ridge,
          );
        }
    }
    if (sea) {
      box(-30, base, W + 60, 950 - base, ramp(base, 910, mix(air, water, 0.53), water, ink));
      if (q === 8 || k === 7 || k === 14) lighthouse(W * 0.75 - scroll * 0.42, base + 2, 0.8);
      for (let i = 0; i < 175; i++) {
        const a = random(i + 33),
          xx = mod(random(i + 701) * W - scroll * (0.18 + a * 0.32) + sin(t + i) * 11, W);
        box(
          xx,
          base + (900 - base) * a,
          8 + random(i + 341) * 76,
          1 + a * 2,
          abs(xx - sun) < 103 ? gold + "98" : air + "41",
        );
      }
    } else box(-20, base, W + 40, 1020 - base, ramp(base, 970, ridge, ink));
    for (let i = 0; i < 7; i++) {
      const xx = mod(0.1 * W + t * 17 + random(i + 333) * 93 + W + 80, W + 160) - 80,
        yy = sy + 23 * sin(i * 3) + 5 * sin(i + t * 3);
      const wing = sin(i + t * 4) * 6;
      line(ink + "bd", 1.8, xx - 8, yy + wing, xx, yy, xx + 8, yy + wing);
    }
  };

  // Track distance controls both axle phase and the counterweights, including during reverse seeking.
  const wheel = (x: number, r: number, run: number) => {
    move(x, -r, r / 42, run / r);
    dot(0, 0, 42, tar);
    dot(0, 0, 39, metal);
    dot(0, 0, 36, ink);
    dot(0, 0, 34, shade);
    dot(0, 0, 30, tar);
    for (let i = 0; i < 8; i++) {
      c.rotate(PI / 4);
      box(-2, -33, 4, 29, metal);
      dot(0, -34, 1.2, gold);
    }
    dot(0, 0, 12, ink);
    dot(0, 0, 6, panel);
    dot(21, 0, 9, ink);
    dot(21, 0, 7, metal);
    pop();
  };
  const bars = (r: number, run: number, first: number, count: number) => {
    for (let i = 0; i < count; i++) wheel(first + i * r * 2.12, r, run);
    const a = run / r,
      xx = first + cos(a) * r * 0.5,
      yy = -r + sin(a) * r * 0.5;
    round(
      xx - 5,
      yy - 4,
      (count - 1) * r * 2.12 + 10,
      8,
      4,
      ramp(yy - 4, yy + 4, panel, metal, ink),
    );
    for (let i = 0; i < count; i++) dot(xx + i * r * 2.12, yy, 2.3, ink);
    const end = xx + (count - 1) * r * 2.12;
    const slide = end + Math.sqrt((r * 3.8) ** 2 - (yy + r) ** 2);
    box(slide - 42, -r - 12, 86, 22, ink);
    box(slide - 42, -r - 10, 84, 4, metal);
    line(tar, 14, end, yy, slide, -r);
    line(panel, 8, end, yy, slide, -r);
    dot(slide, -r, 7, metal);
  };
  const carriage = (i: number, run: number) => {
    const lead = i === 0,
      steam = lead && p.stock <= 1;
    move(-i * 395, 0);
    box(-411, -38, 390, 9, tar);
    box(-380, -51, 337, 27, ink);
    round(-378, -124, 354, 84, 5, ramp(-124, -40, milk, paint, shade, ink));
    if (steam) {
      round(-300, -136, 264, 80, 21, ramp(-138, -54, ink, metal, ink, tar));
      for (let j = 0; j < 5; j++) {
        box(-260 + 43 * j, -133, 6, 74, tar);
        box(-261 + 43 * j, -134, 2, 71, gold);
      }
      box(-320, -56, 304, 8, paint);
      box(-274, -98, 236, 3, milk);
      box(-91, -162, 26, 33, tar);
      box(-96, -164, 36, 6, ink);
      box(-92, -157, 29, 4, gold);
      for (let j = 0; j < 2; j++)
        round(-227 + 77 * j, -154, 33, 43, 14, ramp(-154, -122, metal, ink));
      box(-383, -161, 111, 106, shade);
      box(-393, -166, 132, 12, ink);
      box(-382, -156, 110, 4, gold);
      round(-370, -144, 75, 56, 6, ink);
      box(-364, -139, 63, 44, gold);
      box(-333, -140, 6, 50, ink);
      poly(ink, -57, -56, -29, -56, -1, -7, -42, -7);
      line(metal, 4, -39, -51, -13, -12);
      bars(28, run, -337, 4);
      wheel(-71, 17, run);
      for (let j = 0; j < 17; j++) {
        const f = mod(t * 0.27 + j / 17, 1);
        dot(
          -78 - f * 720,
          -165 - 202 * f + sin(f * 19) * 16,
          11 + f * 85,
          (deep ? panel : milk) +
            Math.round(155 * (1 - f) ** 2 + 8)
              .toString(16)
              .padStart(2, "0"),
        );
      }
    } else {
      round(-389, -153, 362, 110, 14, ramp(-154, -41, metal, panel, panel, paint, shade));
      if (lead && p.stock === 3) poly(paint, -77, -144, -52, -139, -5, -63, -6, -39, -121, -47);
      box(-388, -132, 361, 56, ink);
      box(-388, -78, 359, 4, milk);
      box(-388, -59, 359, 3, gold);
      box(-376, -146, 330, 3, milk);
      const windows = p.stock === 4 ? 6 : 8;
      for (let j = 0; j < windows; j++) {
        const xx = -377 + (343 / windows) * j,
          l = 343 / windows - 8;
        round(xx, -126, l, 42, 5, (j + i) % 5 ? lamp : metal);
        box(xx + 2, -121, l - 4, 5, air + "91");
        if ((j + i) % 4 === 1) {
          dot(xx + l * 0.55, -97, 7, ink);
          dot(xx + l * 0.55, -86, 13, ink, 6);
        }
        box(xx + l * 0.53, -126, 2, 42, shade);
      }
      if (p.stock === 2) {
        line(ink, 3, -231, -155, -201, -184, -239, -199, -270, -180, -230, -155);
        box(-259, -202, 41, 4, tar);
      }
      if (lead) poly(ink, -71, -132, -47, -132, -18, -83, -70, -83);
      for (let j = 0; j < 2; j++) {
        box(-369 + 246 * j, -44, 79, 20, tar);
        for (let h = 0; h < 2; h++) wheel(-350 + 246 * j + 43 * h, 18, run);
      }
    }
    if (lead) {
      dot(-27, -63, 10, ink);
      dot(-27, -63, 7, milk);
      halo(-18, -68, 46, gold);
      poly(gold + "34", -28, -68, 340, -102, 430, 42, -28, -61);
    }
    pop();
  };
  const train = (X: number, Y: number, scale: number, run: number) => {
    move(X, Y, scale);
    for (let i = p.cars - 1; i >= 0; i--)
      if (X - (i + 1) * 395 * scale < W + 110 && X - i * 395 * scale > -460) carriage(i, run);
    pop();
  };
  const clock = (x: number, y: number, R: number) => {
    move(x, y, R / 100);
    box(-9, -500, 18, 418, ink);
    dot(0, 0, 102, tar);
    dot(0, 0, 96, gold);
    dot(0, 0, 90, ink);
    dot(0, 0, 84, ramp(-84, 84, milk, panel, gold));
    for (let j = 0; j < 60; j++) {
      c.rotate(tau / 60);
      box(-1, -79, j % 5 ? 1.5 : 4, j % 5 ? 6 : 14, ink);
    }
    line(ink, 7, 0, 0, 31, 35);
    line(ink, 5, 0, 0, -39, -46);
    const m = (t * tau) / 60 + p.pennant;
    line(paint, 2, -sin(m) * 24, cos(m) * 24, sin(m) * 70, -cos(m) * 70);
    dot(0, 0, 5, tar);
    pop();
  };
  const canopy = (d: number) => {
    const H = 142 + s.drop * 155;
    poly(ink, 0, 0, W, 0, W, H - 66, 0, H);
    for (let i = -1; i < W / 157 + 2; i++) {
      const a = i * 157 - (d % 157),
        b = H - (a / W) * 66;
      line(tar, 5, a, b, a + 80, b + 65, a + 157, b - 9);
      line(metal, 4, a, b, a + 157, b - 9);
      line(ink, 7, a, b + 68, a + 158, b + 56);
      box(a + 43, b + 4, 76, 7, gold);
    }
  };
  const side = () => {
    const isSea = k === 0 || k === 7 || k === 10 || k === 14;
    const root =
      k === 9 || k === 15 ? 720 : k === 12 ? 480 : k === 10 ? 397 : 545 + 87 * (s.scale - 0.9);
    const cam = pan * 1.56,
      rail = root + py * 74 + sin(t * 0.47) * 8;
    const a =
      (k === 9 ? 1.21 : k === 10 ? 0.66 : k === 12 ? 0.59 : k === 11 ? 1.35 : 0.98) * s.scale;
    const rate = (k === 15 ? 88 : 162) * a;
    const X = W * (0.26 + 0.54 * s.sun) + t * min(rate * 0.8, W * 0.054) + 80 * a - px * 110;
    backdrop(isSea ? max(rail + 42, 664) : rail - 27, pan, isSea);
    if (k === 12) {
      for (let i = -3; i < 7; i++)
        poly(
          i % 2 ? water : hill,
          i * 385 - cam,
          rail,
          (i + 1) * 385 - cam,
          rail,
          (i + 1) * 580 - cam * 2,
          960,
          i * 580 - cam * 2,
          960,
        );
    }
    if (k === 0 || k === 7 || k === 10 || k === 8 || k === 12) {
      const d = 245 * a + 54;
      for (let i = floor(cam / d) - 2; i < (W + cam) / d + 1; i++) {
        const xx = i * d - cam;
        if (k === 0) {
          c.beginPath();
          c.moveTo(xx - 1, rail);
          c.lineTo(xx + d, rail);
          c.lineTo(xx + d, 960);
          c.lineTo(xx + d * 0.92, 960);
          c.arc(xx + d / 2, rail + 51 + d * 0.42, d * 0.42, 0, -PI, true);
          c.lineTo(xx + d * 0.08, 960);
          c.lineTo(xx - 1, 960);
          fill(ramp(rail, 945, ink, ridge, ink));
          c.beginPath();
          c.arc(xx + d / 2, rail + 51 + d * 0.42, d * 0.45, PI, tau);
          stroke(air + "54", 7);
        } else {
          box(xx, rail, 24, 600, ink);
          box(xx, rail, 5, 593, metal);
          line(ink, 11, xx + d, rail + 8, xx, rail + d, xx + d, rail + d, xx, rail + 8);
          if (k === 10) {
            line(ink, 6, xx, rail + d, xx + d, rail + 2 * d, xx + d, rail + d, xx, rail + 2 * d);
          }
        }
      }
    } else box(-20, rail, W + 40, 522, ramp(rail, 955, ridge, tar));
    box(-20, rail, W + 40, 31, ink);
    box(-20, rail, W + 40, 5, metal);
    const gap = 365;
    for (let i = floor(cam / gap) - 1; i < (W + cam) / gap + 1; i++) {
      const xx = i * gap - cam;
      if (p.stock === 2 || k === 8 || k === 6) {
        box(xx, rail - a * 260, 6, a * 260, ink);
        box(xx - 23, rail - a * 238, 83, 6, ink);
        line(ink, 1.7, xx, rail - a * 230, xx + gap / 2, rail - a * 206, xx + gap, rail - a * 230);
        line(ink, 2, xx, rail - a * 202, xx + gap, rail - a * 202);
      }
    }
    train(X, rail, a, (t * min(rate * 0.8, W * 0.054) + cam) / a);
    if (k === 9 || k === 15) {
      box(-20, rail - 24, W + 50, 260, ramp(rail - 24, 910, air, ridge, ink));
      box(0, rail - 24, W, 12, gold);
      for (let i = 0; i < 21; i++)
        line(ink + "50", 3, (i * W) / 20, rail - 14, ((i - 10) * W) / 13 + W * 0.5, 920);
      canopy(pan * 0.22);
      if (k === 9) clock(W * 0.42 - px * 90, 350 - py * 70, (170 * L) / 900);
      else {
        box(0.8 * W - 61, 192, 122, 99, ink);
        box(0.8 * W - 46, 207, 92, 69, metal);
        line(lamp, 7, 0.8 * W - 28, 240, 0.8 * W + 27, 240, 0.8 * W + 9, 221);
        line(lamp, 7, 0.8 * W + 27, 240, 0.8 * W + 9, 259);
      }
    }
    if (k === 6) {
      move(W * 0.25 - px * 175, 921 - py * 111, 0.87);
      box(-15, -633, 30, 650, tar);
      box(-11, -614, 9, 639, metal);
      for (const dir of [-1, 1]) {
        move(0, -540, 1, dir * 0.67);
        box(-125, -21, 250, 42, ink);
        for (let j = -118; j < 110; j += 61) box(j, -18, 34, 36, gold);
        pop();
      }
      for (let i = 0; i < 2; i++) {
        const xx = i ? 47 : -47,
          f = 0.5 + sin(t * 5 + i * PI) * 0.5;
        dot(xx, -380, 47, tar);
        dot(xx, -380, 34, shade);
        if (f > 0.01) {
          c.globalAlpha = f;
          halo(xx, -380, 88, "#ff4520");
          dot(xx, -380, 29, "#ff684b");
          c.globalAlpha = 1;
        }
      }
      move(0, -160, 1, -0.08 - 0.6 * (1 - cos(t * 0.44)));
      box(0, -10, W, 20, panel);
      for (let j = 20; j < W; j += 60) box(j, -9, 28, 18, paint);
      pop();
      pop();
    }
    if (k === 11) {
      const shift = px * 144 + sin(t * 0.74) * 44;
      c.beginPath();
      c.rect(-500, -500, W + 1000, 2000);
      c.ellipse(W * 0.5 - shift, 561, W * 0.55, 415, 0, 0, tau);
      c.fillStyle = tar;
      c.fill("evenodd");
      c.beginPath();
      c.ellipse(W * 0.5 - shift, 561, W * 0.55, 415, 0, 0, tau);
      stroke(ink, 34);
    } else if (![9, 15, 6].includes(k)) {
      for (let i = floor((cam * 2) / 130) - 1; i < (W + cam * 2) / 130 + 1; i++) {
        const f = random(i + 454),
          v = i * 130 - cam * 2;
        if (!isSea || f > 0.8) tree(v, 954, 100 + f * 111, tar);
      }
    }
  };

  const windowSeat = () => {
    backdrop(581, pan * 2, true);
    const X = W * 0.5 + px * 61,
      M = W * (k === 4 ? 0.439 : 0.396),
      Y = k === 4 ? 65 : 147,
      H = 625;
    c.beginPath();
    c.rect(-200, -200, W + 400, 1400);
    c.roundRect(X - M, Y, M * 2, H, 66);
    c.fillStyle = ramp(0, 900, ink, shade, tar);
    c.fill("evenodd");
    for (const [v, r] of [
      [tar, 49],
      [metal, 27],
      [ink, 19],
      [gold + "80", 3],
    ] as const) {
      c.beginPath();
      c.roundRect(X - M, Y, M * 2, H, 66);
      stroke(v, r);
    }
    c.save();
    c.beginPath();
    c.roundRect(X - M, Y, M * 2, H, 66);
    c.clip();
    for (let j = 0; j < 3; j++)
      poly(
        milk + "19",
        X + j * 110,
        -50,
        X + j * 110 + 59,
        -50,
        X + j * 110 - 193,
        805,
        X + j * 110 - 252,
        805,
      );
    pop();
    if (k === 4) {
      box(0, 754, W, 150, ramp(754, 934, metal, ridge, shade));
      move(W * 0.39 - px * 47, 746, L / 900);
      dot(0, 24, 170, tar + "7a", 32);
      dot(0, 19, 154, ink, 37);
      dot(0, 13, 155, panel, 37);
      c.beginPath();
      c.arc(87, -61, 40, 0, tau);
      stroke(milk, 17);
      round(
        -94,
        -115,
        188,
        128,
        41,
        grad(c.createLinearGradient(-95, 0, 97, 0), [metal, panel, milk, panel, metal]),
      );
      dot(0, -110, 94, milk, 27);
      dot(0, -110, 85, shade, 20);
      dot(0, -107, 76, ink, 15);
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        for (let j = 0; j < 52; j++)
          c.lineTo(-35 + i * 31 + sin(t * 3 + i + j * 0.15) * 10, -120 - j * 2.5);
        stroke(milk + "73", 3);
      }
      pop();
      move(W * 0.73 - px * 25, 833, L / 900, -0.14);
      box(-127, -36, 254, 80, ink);
      box(-127, -42, 254, 80, lamp);
      box(41, -42, 8, 80, paint);
      for (let j = 0; j < 21; j++) box(j * 6 - 107, -25, 1 + random(j) * 4, 34, ink);
      for (let j = 0; j < 4; j++) box(62, j * 11 - 27, 39 + 9 * sin(j + 2), 4, ink);
      pop();
    } else {
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 6; j++) {
          const l = (i ? W : 0) + (i ? -1 : 1) * W * 0.03 * j,
            z = (1 - j * 0.1) * W * 0.05;
          c.beginPath();
          c.moveTo(l, 61);
          c.quadraticCurveTo(l + (i ? 1 : -1) * W * 0.1, 390, l, 962);
          stroke([ink, shade, mix(shade, paint, 0.3)][j % 3], z);
        }
      }
      box(0, 30, W, 71, tar);
      box(0, 101, W, 8, gold);
    }
  };
  const track = () => {
    const v = W * (0.24 + 0.42 * s.sun) + px * W * 0.25 + cos(t * 0.31) * W * 0.096;
    const Y = 175 + s.drop * 655 + py * 133;
    backdrop(Y, pan * 0.19, k === 14);
    const bend = (z: number) => (k === 14 ? sin(z * 2.35) * W * 0.19 : sin(z * 2) * 44);
    const left = (z: number) => v + (W * 0.5 - v) * z + bend(z),
      f = (z: number) => Y + z * (900 - Y);
    const way = (a: number, b: number, v: string) => {
      c.beginPath();
      for (let i = 0; i <= 20; i++) c.lineTo(left(i / 16) + (a * i) / 16, f(i / 16));
      for (let i = 20; i >= 0; i--) c.lineTo(left(i / 16) + (b * i) / 16, f(i / 16));
      fill(v);
    };
    const gauge = min(W * 0.34, 260 * s.scale);
    way(-gauge * 1.91, gauge * 1.91, ink);
    way(-gauge * 1.75, gauge * 1.75, metal);
    for (let j = 58; j >= 1; j--) {
      const z = 6 / (j - mod(t * 17, 1));
      if (z > 1.27) continue;
      box(left(z) - z * gauge * 1.6, f(z), z * gauge * 3.2, 28 * z * z, ink);
    }
    for (const i of [-1, 1]) {
      way(i * gauge * 0.92, i * gauge * 1.05, tar);
      way(i * gauge * 0.91, i * gauge * 0.97, lamp);
    }
    for (let j = 17; j >= 1; j--) {
      const z = 1.7 / (j - mod(t * 2.05, 1));
      if (z > 4.6) continue;
      c.save();
      c.globalAlpha = min(1, max(0, (z - 0.106) * 19));
      const xx = left(z),
        yy = f(z),
        width = gauge * z * 2.1;
      for (const d of [-1, 1]) {
        const X = xx + d * width;
        box(X, yy - 1160 * z, 29 * z, 1236 * z, ink);
        box(X, yy - 1160 * z, 6 * z, 1160 * z, metal);
        box(X - 17 * z, yy - 620 * z, 57 * z, 87 * z, tar);
        dot(X + 13 * z, yy - 575 * z, 17 * z, d > 0 ? gold : "#8ff4ce");
        if (k === 2) {
          line(ridge, 7 * z, X, yy - 500 * z, xx, yy - 1010 * z);
          box(X, yy, 29 * z, 760 * z, ink);
        }
      }
      box(xx - width, yy - 1020 * z, width * 2, 37 * z, ink);
      pop();
    }
    if (k === 5) {
      const scale = ((0.58 + 0.43 * sin((u - 0.36) * 2.8)) * s.scale * L) / 900,
        a = left(0.4 * scale),
        b = f(0.4 * scale);
      move(a, b, scale);
      round(-282, -542, 564, 512, 33 + p.stock * 24, ramp(-542, -27, metal, paint, shade, tar));
      round(-258, -449, 516, 238, 47, ramp(-449, -211, tar, ridge));
      box(-12, -449, 24, 241, ink);
      box(-265, -203, 530, 20, milk);
      if (p.stock < 2) {
        dot(0, -260, 251, tar);
        dot(0, -260, 225, metal);
        dot(0, -260, 219, ink);
        dot(0, -288, 91, shade);
        dot(0, -288, 64, tar);
        dot(0, -288, 34, gold);
        box(-78, -641, 156, 120, ink);
        box(-95, -647, 190, 28, metal);
      } else if (p.stock === 3) {
        poly(paint, -237, -177, 0, -117, 237, -177, 0, -85);
      } else {
        box(-38, -496, 76, 36, ink);
        dot(0, -479, 14, gold);
      }
      box(-250, -54, 500, 47, tar);
      for (const j of [-1, 1]) {
        dot(164 * j, -141, 52, ink);
        dot(164 * j, -141, 39, milk);
        halo(164 * j, -141, 178, gold);
        if (p.stock > 1) line(ink, 10, 89 * j, -420, 182 * j, -249);
      }
      pop();
    } else if (k === 2) {
      box(0, 818, W, 100, ink);
      box(W * 0.48, 808, W * 0.04, 98, tar);
      box(0, -2, W, 66, tar);
      for (const i of [0, 1]) {
        move(W * 0.29 + i * 0.42 * W, 851, 0.83);
        dot(0, 0, 72, tar);
        dot(0, 0, 59, panel);
        for (let j = 0; j < 20; j++) {
          c.rotate(tau / 20);
          box(0, -54, 3, 8, ink);
        }
        line(paint, 4, 0, 0, 25 + sin(t * 6) * 2, -38);
        pop();
      }
    }
  };
  const survey = () => {
    const angle = s.side * (s.sun * 1.5 - 0.3) + px * 0.37 + cos(t * 0.33) * 0.19;
    const M = W * 1.5 + 1270;
    move(W * (0.21 + s.drop), 450, s.scale * 1.07, angle);
    box(-M, -M, M * 2, M * 2, water);
    const a0 = floor((-t * 69) / 211);
    for (let j = a0 - 9; j <= a0 + 9; j++)
      for (let i = -11; i <= 11; i++) {
        const a = i * 173 - 86,
          b = j * 211 + t * 69 - 113;
        const v = [air, hill, ridge, metal, water][floor(random(i + j * 37 + 158) * 5)];
        if ((q === 1 || q === 8) && abs(a) < 510) continue;
        if (q === 3 || q === 4) {
          dot(a, b, 111, v, 112);
          dot(a + 10, b - 8, 78, milk + "51");
          dot(a + 26, b + 5, 54, ink + "36");
        } else if (q === 9 || q === 5) {
          box(a, b, 169, 207, metal);
          box(a + 4, b + 14, 133, 155, ink);
          box(a + 4, b + 31, 133, 149, v);
          dot(a + 64, b + 78, 40, panel);
          dot(a + 61, b + 75, 31, ink);
          for (let m = 0; m < 4; m++) box(a + 16, b + 120 + m * 10, 107, 5, shade);
        } else {
          box(a, b, 169, 207, v);
          if (q === 0 || q === 6) {
            for (let m = 0; m < 5; m++) {
              const X = a + 21 + random(j * 179 + i * 6 + m) * 142,
                Y = b + 12 + random(j * 911 + i * 17 + m) * 159;
              dot(X, Y + 16, 38, ink + "74");
              dot(X, Y, 32, ridge);
              dot(X + 8, Y + 11, 13, water);
            }
          } else for (let m = 0; m < 8; m++) box(a + 3, b + 7 + m * 25, 164, 3, ink + "32");
        }
      }
    if (s.drop > 0.21) {
      move(0, (s.sun - 0.5) * 900 + t * 69, 1, s.scale * 0.52 - 0.39);
      box(-M, -92, M * 2, 184, ink);
      box(-M, -84, M * 2, 168, metal);
      for (let j = -80; j < 80; j++) box(j * 50, -4, 25, 8, lamp);
      for (let i = -6; i < 7; i++) {
        const a = i * 380 + cos(i) * 135 + t * 151;
        round(a, -66, 96, 48, 14, ink);
        round(a + 2, -59, 89, 39, 8, i % 2 ? lamp : paint);
        box(a + 64, -59, 16, 39, ink);
      }
      pop();
    }
    box(-82, -M, 164, M * 2, ink);
    box(-72, -M, 144, M * 2, ridge);
    for (let i = -63; i < 63; i++) box(-68, i * 21 + mod(t * 69, 21), 136, 9, ink);
    for (const d of [-1, 1]) box(d * 44, -M, 5, M * 2, metal);
    for (let j = 0; j < 9; j++) {
      const a = 285 - s.drop * 1200 - t * 85 + j * 306;
      round(-31, a + 22, 125, 293, 8, ink + "52");
      round(-58, a, 116, 294, j === 0 ? 41 : 14, paint);
      round(
        -50,
        a + 22,
        100,
        262,
        14,
        grad(c.createLinearGradient(-50, 0, 50, 0), [metal, milk, panel, ridge]),
      );
      for (let i = 0; i < 5; i++) {
        box(-31, a + 45 + i * 46, 63, 31, metal);
        for (let m = 0; m < 4; m++) box(-28, a + 47 + i * 46 + m * 6, 56, 3, ink);
      }
      if (!j) {
        if (p.stock <= 1) {
          round(-46, a + 14, 92, 223, 23, ink);
          dot(0, a + 66, 32, metal);
          dot(0, a + 66, 24, tar);
          for (let m = 0; m < 19; m++) {
            const f = mod(m / 19 + t * 0.36, 1);
            dot(
              f * 52 * sin(f * 7),
              a + 66 + f * 726,
              19 + f * 89,
              milk +
                Math.round(138 * (1 - f) + 4)
                  .toString(16)
                  .padStart(2, "0"),
            );
          }
        } else round(-46, a + 21, 92, 40, 19, ink);
      }
    }
    pop();
  };
  move(0, 0, h / 900);
  if (s.side < 0) {
    c.translate(W, 0);
    c.scale(-1, 1);
  }
  if (k === 4 || k === 13) windowSeat();
  else if (k === 5 || k === 14 || k === 2) track();
  else if (k === 3) survey();
  else if (k === 1) {
    const z = 1.1 + s.scale * 2.6 + py * 0.4;
    backdrop(576);
    box(0, 602, W, 332, ramp(602, 891, metal, ridge, tar));
    for (let j = 0; j < W / 141 + 2; j++) box(j * 141 - mod(t * 551, 141), 614, 77, 160, ink);
    box(0, 598, W, 27, ink);
    box(0, 598, W, 7, panel);
    move(W * (0.2 + s.sun * 0.6) + px * W * 0.22, 596, z);
    box(-650, -177, 1300, 127, ramp(-177, -56, metal, shade, ink));
    box(-666, -75, 1330, 8, paint);
    box(-666, -121, 1330, 7, gold);
    box(-666, -117, 1330, 2, milk);
    for (let j = -17; j <= 17; j++) {
      dot(j * 39, -86, 3, tar);
      dot(j * 39, -87, 2, metal);
    }
    const R = 29 + p.pennant * 5;
    bars(R, (t * 551) / z, -R * 2.12 * 6, 13);
    pop();
  } else side();
  const wind = p.effect === 1;
  if (action > 0) {
    c.save();
    c.globalAlpha = p.effect === 3 ? 0 : action;
    if (p.effect === 3) {
      c.globalAlpha = action * 0.53;
      box(0, 0, W, 900, ramp(0, 900, "#152256", "#3c6688", "#0b0d37"));
      halo(sun, sy, 220, gold);
    } else
      for (let j = 0; j < 123; j++) {
        const d = random(j + 659) + 0.3,
          X = mod(random(j + 583) * W - t * 100 * d, W),
          Y =
            mod(random(j + 739) * 1030 + t * (wind ? 638 : p.effect === 2 ? 12 : 87) * d, 1030) -
            60;
        if (wind) line(milk + "74", d * 2, X, Y, X - 7, Y + 46);
        else if (p.effect === 2) {
          halo(X, Y, 16 * d, gold);
          dot(X, Y, d * 2.4, lamp);
        } else dot(X + cos(t + j) * 7, Y, d * 3.5, milk + "ad");
      }
    pop();
  }
  box(0, 0, W, 900, ramp(0, 900, ink + "33", ink + "00", ink + "00", ink + "44"));
  pop();
};
