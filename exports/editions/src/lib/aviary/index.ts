import type { Draw } from "../spec";
type Ink = string | CanvasGradient;
type Point = [number, number];
const { PI, sin, cos, min, max, abs, hypot } = Math;
const tau = 2 * PI;
function ease(v: number) {
  v = min(1, max(0, v));
  return v * v * (3 - 2 * v);
}
function transit(a: number, b: number, f: number) {
  return a + f * (b - a);
}
export const draw: Draw = (c, width, height, p, shot, u, pointerX, pointerY, action) => {
  const unit = min(width, height) / 1000,
    w = width / unit,
    h = height / unit;
  const [dark, light, sun, shadow, veil] = shot.sky;
  const [, , , , , coat, chest, cape, bill] = p.colors;
  const [neck, beak, depth, span, tail, fan, crest, mask, leg] = p.morphology;
  const [spread, call, breeze, flash] = [0, 1, 2, 3].map((i) => (i === p.display ? action : 0));
  const t = u * shot.seconds,
    k = shot.kind,
    m = shot.land,
    side = shot.side,
    species = p.bird;
  const ink = "#10132a",
    pearl = "#fffceb",
    gold = "#ffcb77";
  const px = pointerX - 0.5,
    py = pointerY - 0.5;
  const advance = side * (u - 0.44) * (0.47 + 0.18 * shot.travel);
  const pan = px * 310 - advance * w * 0.66,
    pitch = py * 245 + sin(u * PI + shot.lift) * 80;
  const rain = k === 12 || shot.air === 1,
    snow = shot.air === 0,
    night = [4, 8].includes(shot.air);
  let seed = shot.seed;
  function rand() {
    seed = (Math.imul(22695477, seed) + 1) >>> 0;
    return seed / 4294967296;
  }
  function pick(l: number, r: number) {
    return l + rand() * (r - l);
  }
  function fill(color: Ink) {
    c.fillStyle = color;
    c.fill();
  }
  function line(color: Ink, thickness: number) {
    c.strokeStyle = color;
    c.lineWidth = thickness;
    c.stroke();
  }
  function oval(x: number, y: number, a: number, b: number, paint: Ink, angle = 0) {
    c.beginPath();
    c.ellipse(x, y, a, b, angle, 0, tau);
    fill(paint);
  }
  function polygon(p: Point[], color: Ink) {
    c.beginPath();
    for (const [x, y] of p) c.lineTo(x, y);
    c.closePath();
    fill(color);
  }
  function rule(a: number, b: number, d: number, e: number, color: Ink, weight = 1) {
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(d, e);
    line(color, weight);
  }
  function grad(X: number, Y: number, endX: number, endY: number, ...colors: string[]) {
    const g = c.createLinearGradient(X, Y, endX, endY);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function haze(x: number, y: number, r: number, color: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(0.45, color.slice(0, 7) + "45");
    g.addColorStop(1, color.slice(0, 7) + "00");
    oval(x, y, r, r, g);
  }
  function tree(x: number, y: number, r: number, color: string) {
    c.beginPath();
    c.moveTo(x, y - r);
    for (let i = 0; i < 5; i++) {
      const v = i / 5;
      c.lineTo(x + r * (0.06 + 0.17 * v), y - r * (0.745 - 0.86 * v));
      c.lineTo(x + r * (0.01 + 0.1 * v), y - r * (0.825 - 0.84 * v));
    }
    c.lineTo(x, y);
    for (let i = 4; i >= 0; i--) {
      const v = i / 5;
      c.lineTo(x - r * (0.01 + 0.1 * v), y - r * (0.825 - 0.84 * v));
      c.lineTo(x - r * (0.06 + 0.17 * v), y - r * (0.745 - 0.86 * v));
    }
    fill(color);
  }
  c.save();
  c.scale(unit, unit);
  c.lineCap = "round";
  c.lineJoin = "round";
  const farX = k === 6 ? w * 0.5 : w * shot.sun + pan * 0.095,
    farY = k === 6 ? h * 0.445 : h * (0.317 + 0.124 * shot.lift) + pitch * 0.13;
  const radius = k === 6 ? 326 : pick(70, 193);
  c.fillStyle = grad(0, 0, 0, h, dark, light, sun, veil);
  c.fillRect(0, 0, w, h);
  if (night) {
    for (let n = 0; n < 190; n++) {
      const x = rand() * w,
        y = rand() * 0.62 * h,
        r = pick(0.7, 2.5) * (1 + 0.33 * sin(n + t * 2.3));
      oval(x, y, r, r, pearl + "c5");
    }
    if (m % 2 === 0) {
      for (let j = 0; j < 3; j++) {
        c.beginPath();
        c.moveTo(0, 0);
        for (let i = 0; i <= 90; i++) {
          const X = (i * w) / 90,
            Y =
              150 +
              j * 39 +
              60 * cos(0.009 * X + 0.7 * t) +
              68 * sin(0.004 * X + t * 0.4 + j * 0.46);
          c.lineTo(X, Y);
        }
        c.lineTo(w, 0);
        fill(grad(0, 0, 0, 330, light + "00", "#3af8db33", pearl + "5b"));
      }
    }
  }
  haze(farX, farY, radius * 2.7, night ? pearl + "6a" : sun + "dc");
  oval(
    farX,
    farY,
    radius,
    radius,
    grad(0, farY - radius, 0, farY + radius, pearl, night ? "#e2edff" : "#ffecb0"),
  );
  if (night)
    for (let j = 0; j < 16; j++) {
      const v = tau * rand(),
        r = rand() * radius * 0.75;
      oval(
        farX + cos(v) * r,
        farY + sin(v) * r,
        radius * pick(0.033, 0.16),
        radius * pick(0.03, 0.09),
        veil + "26",
        v,
      );
    }
  for (let j = 0; j < 15; j++) {
    const X = pick(-0.28, 1.28) * w + pan * 0.21 + t * (8 + breeze * 17),
      Y = pick(0.03, 0.66) * h + pitch * 0.15;
    const L = pick(145, 487),
      R = pick(8, 43);
    c.beginPath();
    c.moveTo(X - L, Y);
    for (let i = -5; i <= 5; i++)
      c.quadraticCurveTo(
        X + (i * L) / 6,
        Y - R * pick(0.63, 1.83),
        X + ((i + 0.5) * L) / 6,
        Y - R * pick(0.31, 1.11),
      );
    c.lineTo(X + L, Y);
    c.closePath();
    fill(grad(0, Y - R * 1.8, 0, Y, pearl + "97", light + "37", sun + "9d"));
    rule(X - L * 0.67, Y + 9, X + L * 0.38, Y + 9, pearl + "66", 2);
  }
  const water = [0, 3, 4, 5, 8, 9, 10, 12, 16, 17, 18, 19].includes(m) || k === 11 || k === 14;
  const horizon = (k === 11 ? 0.59 : 0.68) * h + pitch * 0.22;
  const mountain = [1, 6, 7, 11, 13, 15].includes(m);
  const town = [2, 9, 12, 17].includes(m);
  for (let j = 0; j < 3; j++) {
    const f = (j + 1) / 3;
    const color = [light, veil, shadow][j];
    const wave = (X: number) => {
      const arg = X * 0.0045 + shot.seed * 0.011 + j + pan * f * 0.0025;
      return (
        horizon -
        (1.28 - f) * (mountain ? 227 : 93) +
        0.23 * h * (f - 0.61) +
        (mountain ? 166 : 62) *
          (cos(arg) * 0.61 +
            sin(arg * 1.94) * 0.38 +
            sin(arg * 6.3) * 0.1 +
            0.033 * sin(arg * 12.4))
      );
    };
    c.beginPath();
    c.moveTo(-1, h);
    for (let i = 0; i <= 140; i++) c.lineTo((w * i) / 140, wave((w * i) / 140));
    c.lineTo(w + 1, h);
    fill(
      grad(
        0,
        horizon - 214,
        0,
        horizon + 25,
        color,
        color + "eb",
        j === 2 && !water ? shadow : sun + "30",
      ),
    );
    if (mountain && j === 0) {
      c.beginPath();
      for (let i = 0; i <= 150; i++) {
        const X = (w * i) / 150;
        c.lineTo(X, wave(X) + 2);
      }
      for (let i = 150; i >= 0; i--) {
        const X = (w * i) / 150;
        c.lineTo(X, wave(X) + max(0, horizon - 257 - wave(X)) * (0.16 + 0.14 * sin(i * 1.8)));
      }
      fill(pearl + "b9");
    }
    if (!water && j === 2) {
      for (let i = 0; i < 78; i++) {
        const X = pick(-0.5, 1.5) * w + pan * 0.76;
        tree(X, wave(X) + 24, pick(64, 202), shadow);
      }
    }
  }
  if (town) {
    c.fillStyle = shadow;
    c.fillRect(0, horizon - 3, w, h);
    for (let i = 0; i < 61; i++) {
      const X = pick(-0.51, 1.5) * w + pan * 0.43,
        W = pick(23, 78),
        Y = horizon - pick(34, 175);
      const tone = i % 3 === 0 ? shadow : veil;
      c.fillStyle = tone;
      c.fillRect(X, Y, W, horizon + 20 - Y);
      polygon(
        [
          [X - 6, Y],
          [X + W * 0.53, Y - pick(5, 34)],
          [X + W + 6, Y],
        ],
        tone,
      );
      for (let j = 0; j < 4; j++) {
        c.fillStyle = j === 2 ? sun + "aa" : dark + "6f";
        c.fillRect(X + W * (0.15 + 0.17 * j), Y + 7, W * 0.07, 11);
      }
    }
  }
  if ([2, 5, 10, 13].includes(m)) {
    const bas = horizon - 37;
    for (let i = -3; i <= 4; i++) {
      const X = pan * 0.4 + i * 418;
      rule(X, bas + 141, X, bas - 205, shadow, 17);
      c.beginPath();
      c.moveTo(X, bas - 192);
      c.quadraticCurveTo(X + 209, bas + 95, X + 418, bas - 192);
      line(shadow, 6);
      for (let j = 1; j < 10; j++)
        rule(
          X + 41.8 * j,
          bas - 192 + ((574 * j) / 10) * (1 - j / 10),
          X + j * 41.8,
          bas,
          shadow,
          2.3,
        );
    }
    rule(-10, bas, w + 10, bas, shadow, 20);
  }
  if ([3, 8, 9, 17, 19].includes(m)) {
    const X = w * (1 - shot.sun) + pan * 0.38,
      Y = horizon - 193;
    polygon(
      [
        [X - 42, horizon],
        [X - 23, Y],
        [X + 23, Y],
        [X + 40, horizon],
      ],
      shadow,
    );
    polygon(
      [
        [X - 38, horizon],
        [X - 20, Y],
        [X - 4, Y],
        [X - 6, horizon],
      ],
      sun + "87",
    );
    rule(X - 36, Y, X + 36, Y, shadow, 9);
    c.fillStyle = shadow;
    c.fillRect(X - 22, Y - 39, 44, 39);
    polygon(
      [
        [X - 36, Y - 38],
        [X, Y - 59],
        [X + 36, Y - 38],
      ],
      shadow,
    );
    c.fillStyle = gold;
    c.fillRect(X - 16, Y - 31, 32, 21);
    haze(X, Y - 21, 123 + 32 * sin(t * 2), gold + "c2");
    oval(X, horizon - 5, 129, 34, shadow);
  }
  if (water) {
    c.fillStyle = grad(0, horizon, 0, h, sun, light, veil, shadow);
    c.fillRect(0, horizon, w, h);
    for (let j = 0; j < 157; j++) {
      const f = rand(),
        X = j % 3 ? pick(-0.4, 1.4) * w + pan * 0.8 : farX + pick(-1, 1) * (54 + f * 189);
      const Y = horizon + f * (h - horizon) + f * sin(j + 4 * t) * 4;
      oval(
        X,
        Y,
        11 + f * (41 + 28 * sin(t * 1.5 + j)),
        1 + f * 2,
        j % 3 ? shadow + "6e" : pearl + "e3",
      );
    }
  } else {
    for (let j = 0; j < 3; j++) {
      const dy = h * (0.83 + j * 0.085);
      c.beginPath();
      c.moveTo(0, h);
      for (let i = 0; i <= 70; i++) {
        const X = (i * w) / 70;
        c.lineTo(X, dy + 61 * sin(0.007 * (X + pan * (0.58 + j * 0.23)) + j * 5));
      }
      c.lineTo(w, h);
      fill([veil, shadow, ink][j]);
    }
  }
  if (k === 12 || flash > 0) {
    c.save();
    c.globalAlpha = k === 12 ? 0.48 : flash * 0.18;
    c.fillStyle = grad(0, 0, 0, h, ink, shadow, veil + "00");
    c.fillRect(0, 0, w, h);
    c.restore();
  }

  // Primary and secondary vanes are anchored individually to the moving wing bones.
  function plume(A: Point, B: Point, b: number, color: Ink, detail: boolean, tip: string) {
    const dx = B[0] - A[0],
      dy = B[1] - A[1],
      l = hypot(dx, dy) + 0.01;
    const sx = (-b * dy) / l,
      sy = (b * dx) / l;
    c.beginPath();
    c.moveTo(...A);
    c.bezierCurveTo(A[0] + sx * 1.45, A[1] + sy * 1.45, B[0] + sx * 0.9, B[1] + sy * 0.9, ...B);
    c.bezierCurveTo(B[0] - sx * 0.48, B[1] - sy * 0.48, A[0] - sx * 0.96, A[1] - sy * 0.96, ...A);
    fill(color);
    if (detail) {
      rule(A[0], A[1], A[0] + dx * 0.89, A[1] + dy * 0.89, pearl + "42", 1);
      rule(
        B[0] - dx * 0.13 - sx * 0.24,
        B[1] - dy * 0.13 - sy * 0.24,
        B[0] - dx * 0.14 + sx * 0.39,
        B[1] - dy * 0.14 + sy * 0.39,
        tip,
        b * 0.14,
      );
    }
  }
  const long = neck > 0.55,
    hook = [5, 6, 15, 20, 21, 22, 23].includes(species),
    fork = species === 1 || species === 8;
  const tall = 43 + leg * 77;
  const scaleBird = 1 / (1 + 0.23 * neck + 0.13 * max(0, beak - 0.4) + 0.13 * max(0, tail - 0.73));
  const pulse = (phase: number) => {
    const flaps = species === 16 ? 4.25 : 1.55 / span + 0.11;
    return tau * flaps * (t * p.wingbeats + phase) + 0.28 * sin(t * 1.7) + shot.angle * 0.08;
  };
  function bird(
    X: number,
    Y: number,
    size: number,
    d: number,
    incline: number,
    rest: number,
    phase: number,
    bank: number,
    detail = true,
  ) {
    const v = pulse(phase),
      birdScale = scaleBird * size;
    const beat = sin(v),
      damping = k === 5 ? 0.36 : k === 11 ? 0.51 : k === 8 ? 0.71 : 1;
    const movement = (1 - rest) * damping;
    const twist = 0.17 * sin(t * 1.84 + phase) + bank + px * 0.24;
    const nod = 0.048 * sin(1.75 * t + phase) - 0.06 * beat * movement;
    const tailFan = fan * (1 + 0.7 * spread + 0.15 * sin(t * 2.3 + phase));
    const tone = species === 3 || species === 13 || species === 21;
    const plumage = detail ? grad(0, -61, 0, 38, coat, cape, chest) : cape;
    c.save();
    c.translate(X, Y);
    c.scale(d * birdScale, birdScale);
    c.rotate(incline);
    // The tarsus bends back in flight and tucks under the body for landing.
    for (const j of [-1, 1]) {
      const L = (112 + 64 * leg) * (leg ? 1 : 0.62);
      const fX = transit(-L, -20 + j * 23, rest),
        fY = transit(36 + leg * 7 + sin(v + 0.3) * 4, tall + 36, rest);
      if (leg || rest > 0) {
        c.save();
        if (!leg) c.globalAlpha *= ease(rest * 6);
        c.beginPath();
        c.moveTo(-23 + j * 16, 13);
        c.lineTo(fX * 0.62 - 27, fY * 0.58);
        c.lineTo(fX, fY);
        line(ink, 4.1);
        c.beginPath();
        c.moveTo(fX - 10, fY + 4);
        c.quadraticCurveTo(fX + 6, fY - 5, fX + 18, fY + 5);
        line(ink, 3);
        c.restore();
      }
    }
    c.save();
    c.translate(-51, -1);
    c.rotate(-0.07 + 0.11 * beat * movement - 0.53 * rest);
    for (let i = 0; i < 7; i++) {
      const a = i / 3 - 1;
      const length = 21 + 95 * tail * (fork ? 0.54 + 0.62 * a * a : 1 - 0.18 * a * a);
      plume(
        [7, 0],
        [-length, a * 57 * tailFan],
        11 + 6 * tailFan,
        i % 2 ? coat : cape,
        detail,
        pearl + "ac",
      );
    }
    c.restore();
    function wing(j: number) {
      const reach = 110 * span;
      const flap = 0.94 * sin(v + 0.18) * movement + 0.17 + breeze * 0.17;
      const tipFlap = flap - 0.54 * cos(v) * movement;
      const lift = sin(flap) + j * twist * cos(flap);
      const wingtip = sin(tipFlap) + j * twist * cos(tipFlap);
      const push = (cos(v) + 1) * 0.5;
      const shade = j < 0 ? coat : cape;
      // Project wrist, elbow and the outer digit in the banking plane.
      const elbow: Point = [-14 + j * 17 * cos(flap), -10 - reach * 0.25 * lift];
      const wrist: Point = [16 + push * 21 + j * 31 * cos(flap), -11 - reach * 0.54 * lift];
      const tip: Point = [
        wrist[0] - reach * (0.38 + push * 0.17) + j * 29 * cos(tipFlap),
        wrist[1] - reach * 0.57 * wingtip,
      ];
      function blend(A: Point, B: Point, f: number): Point {
        return [transit(A[0], B[0], f), transit(A[1], B[1], f)];
      }
      function fold(F: Point, U: Point) {
        return blend(F, U, rest);
      }
      const root: Point = [23, -15];
      const w0 = fold(wrist, [-2, -32]),
        w1 = fold(tip, [-116, 6]),
        e = fold(elbow, [6, -17]);
      const under: Point = fold([-71, 7], [-68, 8]);
      const bend: Point = fold([wrist[0] - 93, wrist[1] + lift * 32], [-87, 24]);
      const primary = detail ? 10 : 5;
      const stripe = [7, 12, 18, 19, 24].includes(species);
      const edgeColor = stripe ? pearl : bill + "cb";
      polygon([root, e, w0, w1, bend, under], shade);
      for (let i = primary - 1; i >= 0; i--) {
        const f = i / (primary - 1),
          off = cos(PI * f) * 0.5 + 0.5;
        const A = blend(w0, e, f * 0.57);
        const B = blend(w1, bend, f);
        B[0] -= 16 + 12 * spread + sin(f * PI) * (27 + spread * 16);
        B[1] -= (1 - rest) * (7 * off + 15 * spread) * wingtip + sin(f * PI) * 3;
        const color = stripe && i % 3 === 1 ? chest : i % 2 === 0 ? coat : shade;
        plume(A, B, detail ? 12 : 19, color, detail, edgeColor);
      }
      const n = detail ? 9 : 4;
      for (let i = 0; i < n; i++) {
        const f = i / n;
        const A = blend(w0, root, f);
        const B = blend(bend, under, f);
        B[0] -= 17 + 11 * sin(f * PI);
        B[1] += 4 * sin(f * PI);
        plume(A, B, detail ? 14 : 21, i % 2 ? shade : coat, detail, edgeColor);
      }
      c.beginPath();
      c.moveTo(...root);
      c.quadraticCurveTo(e[0] + 34, e[1] - 13, ...w0);
      c.quadraticCurveTo(w0[0] - 26, w0[1] + 4, bend[0] + 40, bend[1] - 6);
      c.quadraticCurveTo(-40, 25, -43, 0);
      c.quadraticCurveTo(-11, -42, ...root);
      fill(grad(...root, ...w0, shade, coat, shade));
      if (detail) {
        for (let row = 0; row < 2; row++)
          for (let i = 0; i < 9; i++) {
            const f = i / 9;
            const A = blend(w0, root, f),
              B = blend(bend, under, f);
            plume(
              blend(A, B, 0.11 * row),
              blend(A, B, 0.39 + 0.17 * row + 0.055 * sin(i * 1.2)),
              9.3,
              row ? shade : coat,
              true,
              row ? pearl + "6a" : cape,
            );
          }
      }
      if (j < 0) {
        polygon([root, e, w0, w1, bend, under], ink + "3c");
      }
    }
    wing(-1);
    // Tapered rump, breast, throat and head. The eye stays level as the neck extends.
    const headX = 68 + neck * (99 - 81 * rest) - 12 * rest;
    const headY = -26 - neck * (32 + 87 * rest) - 22 * rest + 3.4 * sin(t * 2.3 + phase);
    const skull = long ? 24 : 33;
    c.beginPath();
    c.moveTo(-106, -7);
    c.bezierCurveTo(-44, -28, -27, -51, 36, -40);
    c.bezierCurveTo(95, -35, 86, 25, 37, 39);
    c.quadraticCurveTo(-23, 60, -106, -7);
    fill(plumage);
    c.beginPath();
    c.moveTo(-83, 5);
    c.quadraticCurveTo(-6, 22, 55, -13);
    c.bezierCurveTo(78, 5, 59, 32, 25, 39);
    c.quadraticCurveTo(-13, 51, -83, 5);
    fill(chest);
    if (long) {
      c.beginPath();
      c.moveTo(34, -6);
      c.bezierCurveTo(112, -12, headX - 42 * rest - 58, headY + 10, headX, headY);
      line(chest, 35);
      line(pearl + "79", 9);
    } else {
      c.beginPath();
      c.moveTo(29, -11);
      c.lineTo(headX, headY);
      line(chest, 57);
    }
    c.save();
    c.translate(headX, headY);
    c.rotate(nod - incline * 0.58);
    const headTone =
      species === 14
        ? cape
        : mask === 3 || species === 17
          ? ink
          : species === 6 || tone
            ? chest
            : coat;
    if (crest === 3) {
      const spreadAngle = 1.4 + 0.22 * sin(t) + 0.49 * spread;
      for (let j = 0; j < 10; j++) {
        const phi = (j / 9) * spreadAngle - 0.33;
        plume(
          [8, -12],
          [-cos(phi) * 77, -sin(phi) * 77 - 10],
          12,
          species === 7 ? chest : gold,
          true,
          ink,
        );
      }
    } else if (crest) {
      for (let j = 0; j < 5; j++) {
        plume(
          [0, -18],
          [-(39 + crest * 12 + 6 * j), -14 - (8 - j) * 4 * crest + 6 * sin(t + j * 0.3)],
          7,
          headTone,
          false,
          ink,
        );
      }
    }
    oval(0, 0, skull + 3, skull, headTone);
    if (mask === 4) oval(3, 5, skull * 0.81, skull * 0.65, species === 15 ? gold : chest);
    if (mask === 3 || mask === 1) {
      c.beginPath();
      c.moveTo(-skull * 0.98, -2);
      c.quadraticCurveTo(1, -21, skull, -5);
      c.lineTo(skull, 4);
      c.quadraticCurveTo(-4, 1, -skull * 0.98, 11);
      fill(ink);
      if (mask === 1) rule(-skull * 0.71, -12, 8, -14, pearl, 4);
    }
    if (mask === 2) oval(-6, 8, 16, 10, headTone === coat ? cape : chest);
    if (species === 17) oval(0, -20, 15, 6, "#dc3d30");
    if (species === 21) oval(-6, 10, 7, 7, "#ffaa4c");
    if (detail) {
      for (let i = 0; i < 11; i++) {
        const phi = i * 0.145 + 0.23;
        rule(
          -cos(phi) * skull * 0.8,
          -sin(phi) * skull * 0.85,
          -cos(phi) * skull * 0.69 + 3,
          -sin(phi) * skull * 0.79,
          pearl + "59",
          0.8,
        );
      }
    }
    const lip = skull * 0.69,
      z = depth * 89,
      len = beak * 106;
    const curl = hook
      ? z * 1.21
      : species === 11 || species === 6
        ? 18
        : species === 0 || species === 7
          ? 12
          : 2;
    c.beginPath();
    c.moveTo(lip - 4, -z * 0.56);
    c.quadraticCurveTo(lip + len * 0.83, -z * 1.72, lip + len, curl);
    c.quadraticCurveTo(lip + len * 0.76, hook ? -0.1 * z : z * 0.5, lip - 3, z);
    c.closePath();
    fill(grad(lip, -z, lip + len, curl, bill, species === 15 ? gold : bill, hook ? ink : bill));
    c.beginPath();
    c.moveTo(lip - 3, 0.3 * z);
    c.quadraticCurveTo(lip + len * 0.61, -z * 0.27, lip + len, curl);
    line(ink + "94", 1.6);
    if (species === 23 || species === 15 || species === 6)
      rule(lip + len * 0.39, -z * 0.62, lip + len * 0.44, z * 0.49, gold, 3);
    if (detail) oval(lip + 3, -z * 0.27, 3, 1.1, ink + "bf");
    oval(9, -4, 7, 7, pearl);
    oval(9, -4, 6, 6, bill);
    oval(9.5, -4, 4.8, 5, ink);
    oval(11, -6, 1.75, 1.75, pearl);
    c.restore();
    wing(1);
    c.restore();
  }

  function perch(x: number, y: number, size: number) {
    c.save();
    c.translate(x, y);
    c.scale(side * size, size);
    c.beginPath();
    c.moveTo(-900, 316);
    c.quadraticCurveTo(-257, -32, 0, 0);
    c.quadraticCurveTo(186, 16, 321, -93);
    c.quadraticCurveTo(176, 32, -46, 31);
    c.quadraticCurveTo(-345, 60, -900, 435);
    fill(ink);
    c.beginPath();
    c.moveTo(-620, 224);
    c.quadraticCurveTo(-265, 0, -115, 14);
    line(veil, 4);
    for (let j = 0; j < 8; j++) {
      const X = j % 2 ? 166 + 14 * j : -183 - 58 * j,
        Y = X < 0 ? -X * 0.32 - 9 : -0.3 * X + 52;
      c.save();
      c.translate(X, Y);
      c.rotate((j % 2 ? 1 : -1) * (0.53 + 0.25 * sin(j * 9)) + 0.07 * sin(t * 2 + j));
      const l = 90 + 57 * sin(j) + breeze * 12;
      rule(0, 0, 0, -l, ink, 4);
      for (let n = 1; n <= 6; n++) {
        const d = n % 2 ? 1 : -1;
        oval(d * 12, (-l * n) / 6, 27, 8, shadow, -d * 0.73);
        if (n % 4 === 0) oval(d * 19, (-l * n) / 6, 6, 6, gold);
      }
      c.restore();
    }
    c.restore();
  }
  // The focal point and the displacement of each optical plane are independent.
  const bob = -14 * sin(pulse(0) - 0.65) + 27 * sin(t * 0.85 + shot.lift);
  const trackingX = w * (0.5 + 0.135 * shot.lift + 0.16 * advance) + px * 158;
  const trackingY = h * (0.438 + shot.angle * 0.004) + py * 164 + bob - breeze * 76;
  const bank = 0.33 + shot.lift * 0.41 + spread * 0.26;
  const pitchBird = p.angleOfAttack + 0.09 * sin(t * 1.43) - breeze * 0.17;
  const mag = 1 + 0.48 * (u - 0.44) * (shot.travel % 2 ? 1 : -1);
  function flightLine(alpha: number) {
    c.save();
    c.globalAlpha = alpha;
    for (let j = 0; j < p.flock; j++) {
      const X = w * (0.5 + side * (0.32 * side * advance + 0.32 - j * 0.068)) + px * 94;
      const Y = h * (0.17 + 0.036 * (j % 4)) + sin(t * 2 + j) * 17;
      bird(X, Y, 0.145 + 0.025 * (j % 4), side, 0.02, 0, j * 0.61, 0.37, false);
    }
    c.restore();
  }
  if (k === 0 || k === 15 || call > 0) flightLine(max(k === 0 ? 0.86 : k === 15 ? 0.68 : 0, call));
  if (k === 1) {
    const r = min(
      6.3 * mag,
      (w * 0.565 - abs(px * 118)) / (scaleBird * (31 + 106 * beak)),
      (h * 0.25) / (scaleBird * (crest === 3 ? 83 : 42)),
    );
    const x = w * (0.5 - 0.095 * side) + px * 118;
    const y = h * (0.38 + 0.1 * shot.lift) + py * 160;
    bird(
      x - side * r * scaleBird * (58 + 18 * neck),
      y + r * scaleBird * (41 + 119 * neck),
      r,
      side,
      0,
      1,
      0,
      0.22,
    );
  } else if (k === 2 || k === 15) {
    const close = k === 15;
    const x = w * (0.5 + side * (close ? 0.072 : 0.15) + 0.091 * advance) + px * 84;
    const y = h * 0.45 + py * 140;
    for (let i = p.flock; i >= 0; i--) {
      const rank = Math.ceil(i / 2),
        d = i % 2 ? 1 : -1;
      const f = 1 / (1 + 0.35 * rank);
      const size =
        min(
          (close ? 2.24 : 1.19) * mag,
          (side > 0 ? w - x - 22 : x - 22) / (scaleBird * (110 + 99 * neck + 106 * beak)),
        ) * f;
      bird(
        x - side * w * 0.19 * rank * f * 1.44,
        y + d * h * 0.18 * rank * f * 1.37 + 29 * sin(t * 1.6 + i * 0.75),
        size,
        side,
        pitchBird,
        0,
        i * 0.128,
        bank,
        i < 3,
      );
    }
  } else if (k === 3 || k === 9 || k === 10) {
    const fly = k === 3 ? ease((u - 0.23) * 1.45) : k === 9 ? 1 - ease((u - 0.16) * 1.6) : 0;
    const size = min(
      (k === 10 ? 2.58 : 1.94) * mag,
      (h * 0.4 - abs(py * 112)) / (scaleBird * (86 + 119 * neck)),
      (w * 0.41 - abs(px * 142)) / (scaleBird * (99 + beak * 106)),
    );
    const anchorX =
      w * (0.5 + 0.11 * shot.lift) + px * 142 - side * fly * w * (k === 3 ? 0.65 : -0.6);
    const anchorY = h * 0.48 + py * 112 + fly * 0.3 * h;
    perch(anchorX, anchorY + size * scaleBird * (tall + 36), size * scaleBird);
    const rest = 1 - ease(fly * 11);
    bird(
      anchorX + side * fly * w * (k === 3 ? 0.8 : -0.74),
      anchorY + fly * (-0.37 * h + bob),
      size,
      side,
      (k === 3 ? -0.21 : 0.12) * sin(fly * PI),
      rest,
      0,
      bank,
    );
  } else if (k === 5) {
    // Broad updraft. The rising camera looks down on an asymmetric wheel of birds.
    for (let j = 0; j < 8; j++) {
      const phi = (j * tau) / 8 + u * side * 2.3;
      const X = w * 0.5 + w * 0.29 * cos(phi) + px * 107,
        Y = h * 0.48 + h * 0.295 * sin(phi) + py * 107;
      const r = 1.06 + sin(phi) * 0.38;
      c.save();
      c.translate(X, Y);
      c.rotate(phi + PI * 0.5);
      bird(0, 0, r, side, 0.06, 0, j * 0.5, 0.92, j % 2 === 0);
      c.restore();
    }
  } else if (k === 6) {
    const X = farX + advance * min(w * 0.28, 619) + px * 190,
      Y = farY + bob + shot.angle * 3;
    bird(X, Y, 1.83 * mag, side, pitchBird, 0, 0, 0.47);
  } else if (k === 7) {
    const spacing = 222 + 109 * (0.5 + 0.5 * cos(tau * u)) + beak * 73;
    for (const d of [1, -1]) {
      const Y = h * 0.47 + d * 146 * cos(t * 0.68) + py * 146;
      const X = w * 0.5 - spacing * d + px * 109;
      bird(X, Y, 1.45 * mag, d, -0.27 + 0.24 * sin(t * 0.68 * d), 0, d * 0.12, 0.48);
    }
  } else if (k === 8) {
    c.save();
    c.translate(trackingX, trackingY);
    c.rotate(side * (shot.angle * 0.011 + 0.44 * sin(t * 0.56)));
    bird(0, 0, 2.17 * mag, side, 0, 0, 0, 1.07);
    c.restore();
  } else if (k === 11 || k === 14) {
    const Y = horizon - (k === 11 ? 103 : 211) + sin(t * 1.35) * 33 + py * 75;
    const size = k === 11 ? 1.59 : 1.01;
    if (k === 14) {
      for (let i = 1; i <= 5; i++)
        bird(
          trackingX - side * w * 0.14 * i,
          Y + (i % 2) * 57 + sin(t + i) * 36,
          0.72 - i * 0.067,
          side,
          0.02,
          0,
          i * 0.2,
          0.42,
          false,
        );
    }
    c.save();
    c.translate(0, 2 * (horizon + 45));
    c.scale(1, -1);
    c.globalAlpha = 0.32;
    bird(trackingX, Y, size, side, 0.02, 0, 0, bank);
    c.restore();
    for (let i = 0; i < 43; i++) {
      const xx = trackingX + pick(-196, 196) + sin(i + 4 * t) * 15;
      const yy = 2 * (horizon + 45) - Y + pick(-105, 129);
      oval(xx, yy, pick(6, 66), 1.8, i % 2 ? sun + "9b" : veil + "72");
    }
    bird(trackingX, Y, size, side, 0.02, 0, 0, bank);
  } else if (k === 13) {
    const X = w * 0.5 + px * 135,
      Y = h * 0.5 + py * 135;
    c.save();
    c.translate(X, Y);
    c.rotate(shot.angle * 0.025 + u * 0.28);
    for (let i = -5; i <= 5; i++) {
      const r = 1200 + i * 15;
      const turn = i * 0.225 + 0.07 * sin(t + i * 0.28) + spread * 0.072 * i;
      const A: Point = [0, 619],
        B: Point = [r * sin(turn), 619 - r * cos(turn)];
      const col = grad(...A, ...B, ink, cape, i % 2 ? coat : chest, cape);
      plume(A, B, 234, col, true, pearl);
      c.save();
      c.translate(...A);
      c.rotate(turn);
      for (let j = 0; j < 51; j++) {
        const yy = -r * (0.26 + j * 0.013);
        const V = 9 + 97 * sin((0.2 + j * 0.014) * PI);
        rule(-V * 0.66, yy - 81, 0, yy, pearl + "40", 1.25);
        rule(0, yy, V, yy - 122, ink + "4a", 2.3);
      }
      c.restore();
    }
    c.restore();
  } else {
    const zoom = min(
      k === 4 ? 2.76 : k === 12 ? 1.57 : 1.96,
      (side > 0 ? w - trackingX - 10 : trackingX - 10) /
        (scaleBird * (101 + 99 * neck + 106 * beak) * mag),
    );
    if (k === 4)
      for (let i = 1; i < 4; i++) {
        bird(
          trackingX - side * i * 199,
          trackingY - 133 - i * 42,
          zoom / (1 + i * 0.69),
          side,
          pitchBird,
          0,
          i * 0.17,
          bank,
          false,
        );
      }
    bird(trackingX, trackingY, zoom * mag, side, pitchBird, 0, 0, bank);
  }
  if (rain || snow) {
    for (let i = 0; i < 128; i++) {
      const speed = pick(0.135, 0.36) * (rain ? 2.79 : 1);
      const X = rand() * w + 13 * sin(i + t * 1.4) - advance * 67;
      const Y = ((rand() + speed * t) % 1) * (h + 126) - 63;
      if (rain) rule(X, Y, X - side * 15, Y + 58, pearl + "6f", 1.65);
      else oval(X, Y, 3.7, 3.7, pearl + "c2");
    }
  }
  if (call > 0 || breeze > 0 || flash > 0 || spread > 0) {
    c.save();
    c.globalAlpha = action;
    if (flash) {
      haze(w * 0.44, h * 0.41, 695, gold + "a6");
      for (let i = 0; i < 6; i++) {
        const offset = (i - 2) * 0.4;
        oval(
          w * 0.5 + (w * 0.5 - farX) * offset,
          h * 0.5 + (h * 0.5 - farY) * offset,
          46 + i * 12,
          48 + i * 12,
          sun + "39",
        );
      }
    } else if (call) {
      for (let i = 0; i < 3; i++)
        bird(
          trackingX - side * 251 + i * 147,
          trackingY + 203 + cos(i + t) * 74,
          0.61,
          side,
          pitchBird,
          0,
          i,
          0.37,
          false,
        );
    } else {
      for (let i = 0; i < 36; i++) {
        const X = w * rand() + sin(i + t * 0.43) * 94,
          Y = h * rand() - u * 70;
        if (spread) {
          c.save();
          c.translate(X, Y);
          c.rotate(i + t * 0.85);
          plume([0, 0], [17, 53], 13, i % 2 ? chest : cape, true, pearl);
          c.restore();
        } else rule(X, Y, X + 141, Y - 27, pearl + "97", 1.95);
      }
    }
    c.restore();
  }
  c.restore();
};
