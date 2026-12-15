import type { Draw } from "../spec";
type Dye = string | CanvasGradient;
type Pt = [number, number];
const { PI, cos, sin, abs, min, max, pow } = Math,
  turn = 2 * PI;
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const W = (1000 * w) / h,
    S = min(W, 1000);
  const [ink, sky, haze, land, verm, gold, paper] = s.inks;
  const red = p.colors[4],
    yellow = p.colors[5],
    black = p.colors[0],
    green = p.colors[3],
    cream = p.colors[6];
  const weather = s.weather,
    night = weather === 5;
  let seed = s.seed;
  const r = (a = 0, b = 1) =>
    a + (b - a) * ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296);
  const act = (name: string) => (p.action === name ? action : 0);
  const gust = act("Catch gust"),
    line = act("Let out line"),
    join = act("Join parade"),
    sparks = act("Set off sparks");
  const breeze = s.wind,
    lens = s.lens,
    k = s.land;
  const t = (u - 0.36) * s.seconds,
    phase = r(0, turn),
    wind = t * 1.78 * s.flex + phase + gust * 1.1;
  const focus = (x - 0.5) * S,
    eyeline = (y - 0.5) * 141;
  const truck = breeze * S * (0.057 * t + 0.12 * gust) + focus * 0.35;
  const altitude = t * (lens === 2 ? 33 : lens === 7 ? -35 : 6) + eyeline + line * 96;
  c.save();
  c.scale(h / 1000, h / 1000);
  c.lineJoin = "round";
  c.lineCap = "round";
  function finish(color: Dye | null, edge?: Dye, width = 1) {
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (edge) {
      c.lineWidth = width;
      c.strokeStyle = edge;
      c.stroke();
    }
  }
  function path(points: Pt[], color: Dye | null, edge?: Dye, width = 1) {
    c.beginPath();
    for (const [a, b] of points) c.lineTo(a, b);
    if (color) c.closePath();
    finish(color, edge, width);
  }
  function disk(
    a: number,
    b: number,
    rad: number,
    color: Dye,
    ry = rad,
    theta = 0,
    edge?: Dye,
    width = 1,
  ) {
    c.beginPath();
    c.ellipse(a, b, rad, ry, theta, 0, turn);
    finish(color, edge, width);
  }
  function stroke(a: number, b: number, d: number, e: number, color: Dye, width = 1) {
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(d, e);
    finish(null, color, width);
  }
  function arc(
    a: number,
    b: number,
    d: number,
    e: number,
    f: number,
    g: number,
    color: Dye | null,
    edge?: Dye,
    width = 1,
  ) {
    c.beginPath();
    c.moveTo(a, b);
    c.quadraticCurveTo(d, e, f, g);
    finish(color, edge, width);
  }
  function box(a: number, b: number, d: number, e: number, color: Dye) {
    c.fillStyle = color;
    c.fillRect(a, b, d, e);
  }
  function wash(start: number, end: number, ...tones: string[]) {
    const g = c.createLinearGradient(0, start, 0, end);
    tones.forEach((col, i) => g.addColorStop(i / (tones.length - 1), col));
    return g;
  }
  // Layer the same key block over two colour plates with a slight registration offset.
  function cloud(a: number, b: number, len: number, sz: number) {
    c.save();
    c.translate(a, b);
    c.scale(len / 360, sz / 108);
    const col = night ? haze : paper;
    c.beginPath();
    c.moveTo(-178, 12);
    c.lineTo(-59, 3);
    c.bezierCurveTo(-102, -30, -49, -52, -22, -29);
    c.bezierCurveTo(-23, -97, 84, -79, 70, -23);
    c.bezierCurveTo(84, -57, 148, -37, 112, 1);
    c.lineTo(191, 8);
    c.quadraticCurveTo(93, 25, 21, 14);
    c.lineTo(-43, 15);
    c.closePath();
    finish(col, ink + "31", 1.3);
    for (let j = 0; j < 4; j++) box(-120 + j * 33, 21 + j * 8, 194 - j * 14, 4, col);
    c.beginPath();
    c.moveTo(91, -13);
    c.bezierCurveTo(73, -3, 38, -32, 17, -11);
    c.bezierCurveTo(-8, 11, 57, 17, 46, -2);
    c.quadraticCurveTo(41, -10, 34, -4);
    finish(null, ink + "58", 1.9);
    c.restore();
  }
  function pine(a: number, b: number, height: number, color: string) {
    c.save();
    c.translate(a, b);
    c.scale(height / 200, height / 200);
    path(
      [
        [-6, 0],
        [-4, -130],
        [1, -196],
        [7, 0],
      ],
      color,
    );
    for (let j = 0; j < 6; j++) {
      const f = 17 + j * 7,
        z = -198 + j * 24;
      path(
        [
          [2, z],
          [-f * 0.4, z + 25],
          [-f, z + 49],
          [-f * 0.7, z + 42],
          [-f * 0.65, z + 53],
          [0, z + 46],
          [f, z + 49],
          [f * 0.52, z + 33],
          [f * 0.88, z + 38],
        ],
        color,
      );
    }
    c.restore();
  }
  function lantern(a: number, b: number, height: number) {
    c.save();
    c.translate(a, b);
    c.scale(height / 100, height / 100);
    c.rotate(0.09 * sin(wind + a * 0.05));
    disk(0, 0, 34, verm, 43, 0, ink, 2);
    disk(-2, 0, 21, gold, 43);
    for (let i = -3; i <= 3; i++)
      stroke(-30 + abs(i) * 2, i * 11, 30 - abs(i) * 2, i * 11, ink + "95", 1.7);
    for (const sign of [-1, 1]) box(-17, sign * 41 - 5, 34, 10, ink);
    stroke(0, 44, 8 * breeze, 73, verm, 5);
    c.restore();
  }
  const plane = [0.82, 0.47, 1, 0.88, 0.62, 0.93, 1, 0.72, 0.85][lens];
  box(
    0,
    0,
    W,
    1010,
    wash(-92, 779, night ? ink : weather === 2 ? land : haze, sky, sky, night ? haze : paper),
  );
  const sunX = W * r(0.1, 0.95) - truck * 0.035,
    sunY = r(134, 496) + altitude * 0.12,
    radius = r(0.086, 0.32) * S;
  disk(sunX, sunY, radius, night ? paper : s.seed % 3 ? verm : gold);
  if (s.seed % 2 || night) {
    for (let i = 0; i < 11; i++) {
      const y0 = sunY + radius * (0.11 + i * 0.083);
      const a = sunX - radius + r(-82, 97);
      box(a, y0, radius * r(1.1, 2.3), r(1, 6), sky);
    }
  }
  if (night) {
    for (let i = 0; i < 135; i++) disk(r(0, W), r(0, 744), r(0.9, 2.9), paper + "df");
  }
  for (let j = 0; j < 10; j++) {
    const a = r(-W * 0.22, W * 1.24) + breeze * t * r(16, 54) - truck * 0.29;
    const d = r(108, 543),
      z = r(0.34, 0.94);
    c.save();
    c.globalAlpha = 0.18 + z * 0.54;
    cloud(a, r(62, 551) + altitude * 0.14, d, r(46, 138));
    c.restore();
  }
  // Wind traced out in long, shallow gouges.
  for (let i = 0; i < 7; i++) {
    const a = r(-344, W + 117) + t * breeze * 61,
      b = r(64, 681);
    for (let j = 0; j < 5; j++)
      arc(
        a + 20 * j,
        b + j * 5,
        a + 220,
        b - 28 + j * 5,
        a + 368 - j * 12,
        b + j * 5,
        null,
        paper + "81",
        1.35,
      );
  }
  // Horizon, reflected silhouettes, and passing streets occupy different camera planes.
  const horizon = 719 + altitude * 0.32 + 68 * (1 - plane);
  for (let j = 0; j < 3; j++) {
    const pts: Pt[] = [],
      q = r(-7, 8);
    const col = [haze, land, ink][j];
    for (let i = -2; i < 112; i++) {
      const a = (i * W) / 108,
        v = (a + truck * (j * 0.21 + 0.11)) / 191 + q;
      const b =
        horizon -
        117 +
        115 * j +
        (101 - 15 * j) * (cos(v) + 0.3 * sin(v * 2.6) + 0.072 * sin(v * 8) + 0.03 * sin(v * 27));
      pts.push([a, b]);
    }
    pts.push([W + 20, 1350], [-90, 1350]);
    path(pts, col, ink + "5d", 2);
    if (j === 0 || (j === 1 && k === 4)) {
      const a = r(0.12, 0.94) * W - truck * 0.19,
        sz = r(228, 408) * (k === 4 ? 1.22 : 0.77);
      const b = horizon - sz;
      const peak: Pt[] = [];
      for (let i = -29; i <= 29; i++) {
        const f = i / 29;
        peak.push([
          a + f * sz * 2,
          b + sz * (Math.pow(abs(f), 0.71) + 0.019 * sin(i * 0.69) + 0.012 * sin(i * 39)),
        ]);
      }
      peak.push([a + sz * 2, horizon + 380], [a - sz * 2, horizon + 380]);
      path(peak, j ? land : haze, ink + "78", 2);
      c.save();
      c.clip();
      path(
        [
          [a, b - 80],
          [a + sz * 2, b + sz],
          [a + sz * 0.92, b + sz],
          [a - sz * 0.1, b + sz * 0.7],
        ],
        ink + "55",
      );
      for (let i = 0; i < 63; i++) {
        const d = r(-1, 1);
        stroke(
          a + d * sz * 0.21,
          b + 34,
          a + sz * d * 1.56,
          b + sz * r(0.46, 0.96),
          paper + "51",
          r(0.7, 3),
        );
      }
      const snow: Pt[] = [
        [a - sz, b - 30],
        [a + sz, b - 30],
      ];
      for (let i = 18; i >= -18; i--) {
        const f = i / 18;
        snow.push([a + sz * f, b + sz * (0.16 + 0.32 * abs(f) + r(0, 0.14))]);
      }
      path(snow, paper);
      c.restore();
    }
    if (j === 1 && k === 0)
      for (let i = 0; i < 77; i++) {
        const a = r(-266, W + 261) - truck * 0.41;
        pine(a, horizon + r(24, 138), r(70, 298), ink);
      }
  }
  if (k === 2 || k === 5 || k === 7) {
    box(0, horizon, W, 775, wash(horizon, horizon + 358, haze, land, ink));
    for (let i = 0; i < 170; i++) {
      const level = r(1, 497),
        a = r(-247, W + 103) + sin(t * 2 + level) * 22 - truck * 0.22;
      box(a, horizon + level, r(8, 147), r(0.6, 4), abs(a - sunX) < radius ? gold : paper + "82");
    }
  }
  if (k === 2) {
    for (let j = 0; j < 4; j++) {
      const pts: Pt[] = [];
      const q = j * 3.45;
      const wave = (a: number) =>
        horizon +
        12 +
        j * 92 +
        sin(a * 0.012 + q - t * 1.48) * 39 +
        sin(a * 0.023 + q - t * 2.91) * 18;
      for (let i = -1; i <= 116; i++) {
        const a = (i * W) / 114;
        pts.push([a, wave(a)]);
      }
      pts.push([W, 1200], [0, 1200]);
      path(pts, j % 2 ? land : ink, paper, 7);
      for (let i = 0; i < 42; i++) {
        const a = r(-88, W + 150) - truck * 0.27;
        disk(a, wave(a) - r(-12, 23), r(2, 9), paper);
      }
      for (let f = 0; f < 5; f++)
        for (let i = 0; i < 91; i++) {
          const a = (i * W) / 90,
            b = ((i + 1) * W) / 90;
          stroke(a, wave(a) + 13 + 8 * f, b, wave(b) + 13 + 8 * f, paper + "8e", 1.6);
        }
    }
    // Hooking breakers.
    const a = W * 0.34 - truck * 0.5,
      b = horizon + 88 + 38 * sin(t);
    c.save();
    c.translate(a, b);
    c.scale(S / 900, S / 900);
    c.beginPath();
    c.moveTo(-900, 91);
    c.bezierCurveTo(-386, 146, -277, -428, 93, -282);
    c.quadraticCurveTo(149, -267, 173, -156);
    c.bezierCurveTo(0, -311, -121, 32, 339, 131);
    c.lineTo(400, 580);
    c.lineTo(-800, 620);
    c.closePath();
    finish(land, paper, 15);
    for (let i = 0; i < 11; i++) {
      c.beginPath();
      c.moveTo(-688, 122 + i * 21);
      c.bezierCurveTo(-344, 137 + 17 * i, -216, -344 + i * 21, 62, -267 + i * 4);
      finish(null, i % 2 ? paper : haze, 3);
    }
    for (let i = 0; i < 74; i++) {
      const f = r(-1, 1);
      disk(39 + f * 147, -302 + 99 * pow(f, 2) + r(-19, 45) + 24 * f, r(3, 18), paper);
    }
    c.restore();
  }
  if (k === 3 || k === 4 || k === 6) {
    for (let j = 0; j < 13; j++) {
      const a = -truck * (0.29 + 0.064 * j),
        b = horizon - 63 + j * 32;
      c.beginPath();
      c.moveTo(-1000, b + 12);
      for (let i = 0; i < 21; i++)
        c.lineTo(-700 + i * 221, b + 34 * cos(i * 1.32 + j * 0.28 + a * 0.008));
      c.lineTo(W + 700, 1400);
      c.lineTo(-1000, 1400);
      c.closePath();
      finish(
        k === 4 ? (j % 2 ? haze : paper) : [land, haze, gold, ink, verm][(j + s.seed) % 5],
        ink,
        2,
      );
    }
  }
  if (k === 6) {
    for (let j = -1; j < 7; j++) {
      const h = r(121, 328),
        a = (j * W) / 5 - truck * 0.41,
        b = horizon + 42 - h;
      path(
        [
          [a - 10, b + h],
          [a, b],
          [a + 14, b + h],
        ],
        paper,
        ink,
        2,
      );
      for (let i = 0; i < 3; i++) {
        c.save();
        c.translate(a, b);
        c.rotate((i * turn) / 3 + t * 0.77 + 0.41 * j);
        path(
          [
            [0, 0],
            [11, -0.21 * h],
            [2, -0.63 * h],
            [-6, -h * 0.27],
          ],
          paper,
          ink,
          1.8,
        );
        c.restore();
      }
      disk(a, b, 9, verm);
    }
  }
  if (k === 5) {
    const deck = (a: number) => horizon - 89 + 126 * (a / W - 0.52) ** 2;
    for (let i = 0; i < 45; i++) {
      const a = (i * W) / 45,
        b = ((i + 1) * W) / 45;
      if (i % 5 === 0) box(a - 6, deck(a), 14, 500, ink);
      stroke(a, deck(a), b, deck(b), verm, 16);
      stroke(a, deck(a) - 45, b, deck(b) - 45, verm, 8);
      stroke(a, deck(a), a, deck(a) - 52, ink, 3);
      if (i % 5 === 0) lantern(a, deck(a) - 83, 42);
    }
  }
  if (k === 1 || k === 8) {
    for (let j = 0; j < 3; j++) {
      for (let i = -6; i < 18; i++) {
        const a = i * 178 - truck * (0.35 + j * 0.27),
          b = horizon + r(-153, -52) + 157 * j + altitude * j * 0.23;
        const size = r(85, 124),
          col = [haze, land, ink][j];
        box(a - size, b, size * 2, 500, col);
        path(
          [
            [a - size - 13, b + 16],
            [a + size + 13, b + 16],
            [a + size * 0.55, b - 71],
            [a - size * 0.55, b - 71],
          ],
          ink,
          paper,
          2,
        );
        for (let f = 0; f < 11; f++) {
          stroke(
            a - size * 0.57 + f * size * 0.114,
            b - 71,
            a - size + f * 0.2 * size,
            b + 8,
            paper + "82",
            1.8,
          );
          if (f % 2) box(a - size + f * 0.19 * size, b + 37, 11, r(31, 64), night ? gold : paper);
        }
        if (k === 1) {
          const start = a - size;
          for (let f = 0; f < 9; f++) {
            const l = start + (f * size * 2) / 9,
              d = (size * 2) / 9;
            path(
              [
                [l, b + 74],
                [l + d, b + 74],
                [l + d + 16, b + 115],
                [l + 16, b + 115],
              ],
              f % 2 ? verm : paper,
            );
          }
        }
      }
    }
  }
  if (k === 7 || k === 0) {
    for (let j = 0; j < 58; j++) {
      const a = r(-210, W + 229) - truck * 0.86;
      if (k === 7) {
        const b = 1020 - r(41, 214);
        const d = a - 32 * sin(wind + j * 0.06) - 71 * breeze;
        arc(a, 1082, a, b + 57, d, b, null, ink, 3);
        disk(d, b, 6, ink, 29, -0.49 * breeze);
      } else pine(a, 1150 + altitude * 0.35, r(179, 451), ink);
    }
  }
  if (k === 9) {
    for (let j = 0; j < 4; j++) {
      const start = horizon - 133 + j * 104;
      const level = (a: number) => start + 91 * sin(a * 0.004 + truck * 0.002 + j * 3);
      for (let i = 0; i < 62; i++) {
        const a = (i * W) / 62,
          b = ((i + 1) * W) / 62;
        stroke(a, level(a), b, level(b), ink, 4);
        if (i % (W < 790 ? 11 : W < 1250 ? 7 : 4) === 0)
          lantern(a, level(a) + 37 + 8 * j, 84 + 8 * j);
      }
    }
  }

  // The bridle is pulled taut. An advected pair of wave trains bends the trailing cloth.
  const length = [0.5, 0.38, 0.44, 0.72, 0.35, 0.56, 0.48, 0.51, 0.65][lens];
  const span = min(W, 1140) * length * (1 + (lens === 3 ? -0.18 : 0.19) * (u - 0.36));
  const exposure = 1 - line * 0.17;
  const pivot = W * (0.5 + (s.px - 0.5) * (lens === 3 ? 0.31 : 0.83));
  const a =
    pivot +
    S * (0.049 * sin(0.88 * wind) + 0.056 * (u - 0.36) * breeze + 0.065 * gust * breeze) +
    focus * 0.16;
  const b = max(
    32 + span * exposure * (p.style === 1 || p.style === 9 ? 0.42 : 0.51),
    1000 * (lens === 3 ? 0.465 : max(0.29, s.py)) +
      S * 0.05 * sin(0.67 * wind) +
      eyeline * 0.38 -
      S * (0.097 * line + 0.053 * gust),
  );
  const bank = (s.angle + 0.12 * sin(wind + 0.87) + 0.12 * gust) * breeze;
  function fleet(alpha: number, distant: boolean) {
    c.save();
    c.globalAlpha = alpha;
    let ix = s.seed * 37;
    for (let i = 0; i < (distant ? 7 : 19); i++) {
      ix = Math.imul(ix, 48271) >>> 0;
      const f = ix / 4294967296;
      const d = 0.12 + f * 0.18;
      const xx = (0.5 + 0.49 * sin(f * 89)) * W + 18 * sin(wind + 7 * i) - truck * 0.19,
        yy = 190 + 438 * f + 35 * cos(wind * 0.94 + i);
      c.save();
      c.translate(xx, yy);
      c.rotate(bank * 0.71 + sin(i) * 0.27);
      c.scale(d, d);
      const tone = [verm, gold, paper, land][i % 4];
      path(
        [
          [0, -107],
          [83, -13],
          [0, 135],
          [-83, -13],
        ],
        tone,
        ink,
        4,
      );
      path(
        [
          [0, -107],
          [-83, -13],
          [0, 129],
        ],
        ink + "50",
      );
      arc(
        0,
        125,
        120 * sin(wind * 0.71 + i),
        317,
        -86 * breeze + 34 * sin(wind + i),
        451,
        null,
        ink,
        5,
      );
      c.restore();
    }
    c.restore();
  }
  if (lens === 1 || lens === 4 || lens === 7) fleet(0.81, true);
  if (join) fleet(join, false);
  arc(
    a,
    b,
    a - truck * 0.08 - breeze * 111,
    b + 484,
    W * (0.5 - breeze * 0.24) - truck * 0.64,
    1240,
    null,
    ink + "bd",
    1.68,
  );
  c.save();
  c.translate(a, b);
  c.rotate(bank);
  c.scale((span * exposure) / 500, (span * exposure) / 500);
  const wave = (f: number, delay: number) =>
    0.59 * sin(wind * 1.42 - f * 8.1 + delay) + 0.27 * sin(wind * 2.35 - f * 16 + delay * 1.2);
  const style = p.style;
  function streamer(xx: number, yy: number, size: number, dy: number, col: string, bows = false) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 38; i++) {
      const f = i / 38,
        h = f * size;
      const ax =
        xx + h * (wave(f, dy) * 0.36 + breeze * (0.22 * p.tension + gust * 0.2) + 0.069 * dy);
      const ay = yy + h * (0.88 + 0.036 * cos(wind - f * 7));
      const z = 11 * (1 - 0.63 * f) * (1 + 0.42 * sin(wind * 2 - f * 19));
      pts.push([ax - z, ay]);
      pts.unshift([ax + z, ay]);
      if (bows && i % 6 === 4) {
        const size = 24 - 10 * f;
        path(
          [
            [ax - size, ay - 11],
            [ax + size, ay + 11],
            [ax + size, ay - 10],
            [ax - size, ay + 10],
          ],
          i % 4 ? cream : red,
          black,
          2,
        );
      }
    }
    path(pts, col, black, 1.6);
  }
  function crest(a: number, b: number, z: number, n: number, tone: string) {
    c.save();
    c.translate(a, b);
    disk(0, 0, z, cream, z, 0, black, 3);
    disk(0, 0, z * 0.89, tone);
    for (let i = 0; i < n; i++) {
      const theta = (i * turn) / n + p.crest * 0.31;
      disk(z * 0.44 * sin(theta), z * 0.44 * cos(theta), z * 0.11, cream, z * 0.39, -theta + 0.21);
    }
    disk(0, 0, z * 0.19, black);
    disk(0, 0, z * 0.108, yellow);
    c.restore();
  }
  function eye(a: number, b: number, size: number) {
    disk(a, b, size, cream, size * 0.94, 0, black, 4);
    disk(a, b, size * 0.71, black);
    disk(a - size * 0.18, b - size * 0.28, size * 0.23, cream);
  }
  const leaf = (pts: Pt[], col: string) => path(pts, col, black, 4);
  if (style !== 0 && style !== 5 && style !== 9) {
    const base = [0, 146, 101, 204, 85, 0, 123, 85, 135][style];
    for (let i = 0; i < p.flags; i++) {
      const n = i - (p.flags - 1) * 0.5;
      streamer(
        n * 19,
        base - 44,
        270 + (i % 2) * 142 + 54 * sin(i),
        n,
        [cream, red, yellow, green][i % 4],
        style === 3 || style === 4,
      );
    }
  }
  c.scale(1 - 0.085 * sin(wind * 1.18), 1);
  if (style === 0) {
    c.rotate(-breeze * 0.77);
    const center = (f: number) => 59 * f * wave(f, 0);
    const width = (f: number) => 93 * (1.08 - 0.61 * f);
    const left: Pt[] = [],
      right: Pt[] = [];
    for (let i = 0; i <= 29; i++) {
      const f = i / 29,
        yy = -200 + 351 * f;
      left.push([center(f) - width(f), yy]);
      right.unshift([center(f) + width(f), yy]);
    }
    const tail = center(1);
    leaf(
      [
        [tail - 37, 139],
        [tail - 81 + 28 * sin(wind), 240],
        [tail, 201],
        [tail + 78 + 28 * sin(wind), 242],
        [tail + 37, 139],
      ],
      red,
    );
    for (const sign of [-1, 1])
      leaf(
        [
          [sign * 65, -53],
          [sign * 153, 33],
          [sign * 122, -41],
        ],
        yellow,
      );
    leaf([...left, ...right], red);
    c.save();
    c.clip();
    for (let i = 0; i < 9; i++) {
      const yy = -58 + i * 24,
        xx = center((yy + 200) / 351);
      for (let j = -2; j <= 2; j++) {
        const ax = xx + j * 39 + (i % 2 ? 18 : 0);
        disk(ax, yy, 23, i % 2 ? green : black, 26, 0, cream, 3);
        disk(ax, yy, 13, i % 2 ? yellow : red, 16);
      }
    }
    c.restore();
    disk(0, -201, 104, black, 28, 0, cream, 5);
    disk(0, -203, 82, green, 16);
    for (const sign of [-1, 1]) eye(48 * sign, -133, 34);
    arc(-87, -102, 0, -40, 87, -102, null, cream, 6);
  } else if (style === 1) {
    for (const sign of [-1, 1]) {
      disk(132 * sign, -125, 61, yellow, 61, 0, black, 7);
      disk(132 * sign, -125, 36, red);
    }
    leaf(
      [
        [-166, -109],
        [-104, -164],
        [0, -178],
        [104, -164],
        [166, -109],
        [162, 51],
        [72, 145],
        [0, 166],
        [-72, 145],
        [-162, 51],
      ],
      yellow,
    );
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      leaf(
        [
          [141, 43],
          [159, -15],
          [115, 16],
          [58, 21],
          [29, 80],
          [33, 129],
          [99, 105],
        ],
        cream,
      );
      for (let j = 0; j < 3; j++) {
        const d = j * 26;
        path(
          [
            [14, -127 + d],
            [75 + d, -143 + d],
            [88, -133 + d],
            [22, -107 + d],
          ],
          black,
        );
        path(
          [
            [162, -72 + d * 1.58],
            [112, -35 + d * 1.58],
            [162, -39 + d * 1.58],
          ],
          black,
        );
      }
      eye(64, -11, 32);
      path(
        [
          [29, -16],
          [95, -53],
          [120, -92],
          [106, -37],
          [23, 1],
        ],
        black,
      );
      for (let i = 0; i < 3; i++) stroke(61, 69 + i * 11, 178, 60 + i * 23, black, 2.8);
      c.restore();
    }
    disk(0, 93, 53, black, 42);
    disk(0, 104, 40, red, 25);
    for (const sign of [-1, 1]) {
      disk(28 * sign, 54, 44, cream, 37, 0, black, 4);
      path(
        [
          [29 * sign, 75],
          [45 * sign, 121],
          [53 * sign, 66],
        ],
        cream,
        ink,
        2,
      );
    }
    leaf(
      [
        [-34, 32],
        [0, 62],
        [34, 32],
      ],
      black,
    );
  } else if (style === 2 || style === 4) {
    const crane = style === 2;
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      c.rotate(0.071 * sin(wind * 1.51));
      const tip = 211 + 22 * sin(wind) + p.notch * 17;
      leaf(
        [
          [0, 23],
          [31, -78],
          [tip, -182],
          [tip - 48, -17],
          [103, 39],
          [29, 67],
        ],
        crane ? cream : green,
      );
      for (let i = 0; i < 9; i++) {
        const f = i / 9,
          tx = tip * (1 - f * 0.7);
        leaf(
          [
            [39, -46 + i * 9],
            [tx, -131 + 193 * f],
            [tx - 11, -76 + 175 * f],
            [40, 24 + i * 3],
          ],
          crane ? black : i % 2 ? red : cream,
        );
      }
      leaf(
        [
          [0, 18],
          [26, 56],
          [crane ? 47 : 146, crane ? 156 : 197],
          [0, 101],
        ],
        black,
      );
      c.restore();
    }
    if (crane) {
      disk(0, -44, 32, black, 117);
      disk(-3, -54, 25, cream, 114);
      path(
        [
          [-16, -151],
          [13, -150],
          [2, -245],
        ],
        black,
      );
      disk(0, -149, 24, red);
    } else {
      leaf(
        [
          [-33, -61],
          [0, -149],
          [33, -61],
          [0, 89],
        ],
        black,
      );
      disk(0, -85, 22, red, 39);
    }
    crest(0, 18, 37, p.swirl, red);
  } else if (style === 3) {
    const wide = 157 * p.notch;
    leaf(
      [
        [0, -198],
        [wide, -44],
        [0, 217],
        [-wide, -44],
      ],
      cream,
    );
    c.save();
    c.clip();
    path(
      [
        [-wide, -44],
        [0, -198],
        [0, 214],
      ],
      red,
    );
    for (let i = 0; i < 14; i++) {
      const a = 38 + i * 24;
      path(
        [
          [-a, -110],
          [0, a - 37],
          [a, -110],
          [a, -89],
          [0, a - 15],
          [-a, -89],
        ],
        i % 2 ? black : yellow,
      );
    }
    c.restore();
    crest(0, -45, 101, p.swirl, green);
    stroke(-wide, -44, wide, -44, black + "9c", 2);
    stroke(0, -198, 0, 213, black + "9c", 2);
  } else if (style === 5) {
    const disks = 7 + p.flags;
    const coords: Pt[] = [];
    for (let i = 0; i < disks; i++) {
      const f = i / (disks - 1);
      coords.push([f * (125 * breeze + 98 * wave(f, 0)), f * 457 - 156]);
    }
    path(coords, null, black, 4);
    for (let j = disks - 1; j >= 0; j--) {
      const [a, b] = coords[j],
        sz = 51 * (1 - (j / disks) * 0.69);
      for (const sign of [-1, 1]) {
        path(
          [
            [a, b],
            [a + sign * sz * 2.1, b + 19 * sin(wind - j)],
            [a + sign * sz, b + 15],
            [a, b + 16],
          ],
          j % 2 ? red : yellow,
          black,
          2,
        );
      }
      crest(a, b, sz, p.swirl, j % 2 ? green : red);
    }
    for (const sign of [-1, 1]) {
      leaf(
        [
          [sign * 39, -154],
          [sign * 82, -239],
          [sign * 74, -131],
        ],
        yellow,
      );
      eye(sign * 36, -151, 25);
    }
    disk(0, -114, 44, red, 19, 0, ink, 3);
  } else if (style === 6 || style === 8) {
    const lotus = style === 6;
    const n = p.swirl + 3;
    c.rotate(t * (lotus ? 0.94 : 0.51));
    for (let i = 0; i < n; i++) {
      c.rotate(turn / n);
      if (lotus) {
        c.beginPath();
        c.moveTo(0, 0);
        c.bezierCurveTo(-75, -42, -102, -148, 0, -227);
        c.quadraticCurveTo(94, -149, 0, 0);
        finish(i % 2 ? red : yellow, black, 4);
        disk(-13, -158, 14, cream, 43, 0.3);
      } else {
        leaf(
          [
            [0, 0],
            [-67, -92],
            [0, -225],
            [67, -92],
          ],
          i % 2 ? red : green,
        );
        path(
          [
            [0, 0],
            [0, -225],
            [67, -92],
          ],
          i % 2 ? yellow : cream,
        );
        disk(-23, -101, 9, cream, 23, -0.18);
      }
    }
    crest(0, 0, 78, n, lotus ? green : red);
  } else if (style === 7) {
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      c.rotate(0.061 * sin(wind));
      c.beginPath();
      c.moveTo(0, -26);
      c.bezierCurveTo(153, -260, 315, -172, 185, -15);
      c.bezierCurveTo(267, 125, 91, 126, 158, 220);
      c.quadraticCurveTo(53, 174, 0, 51);
      finish(green, black, 5);
      c.save();
      c.clip();
      for (let j = 0; j < 14; j++) stroke(0, -27, 231, 29 * j - 223, cream + "ab", 3);
      c.restore();
      for (const b of [-73, 47]) {
        const a = b < 0 ? 142 : 107;
        disk(a, b, 51, black, 45);
        disk(a, b, 43, yellow, 36);
        disk(a, b, 33, red, 28);
        disk(a - 6, b - 4, 22, cream, 17);
      }
      arc(0, -68, 20, -139, 87, -163, null, black, 5);
      c.restore();
    }
    disk(0, -3, 19, black, 97);
  } else {
    for (let i = -3; i <= 3; i++) streamer(i * 19, 108, 155 + 33 * cos(i), i, i % 2 ? red : yellow);
    disk(0, 0, 141, red, 161, 0, black, 7);
    disk(0, 0, 86, yellow, 160);
    for (let i = -7; i < 8; i++) {
      const f = 135 * Math.sqrt(1 - (i * 0.12) ** 2);
      arc(-f, i * 19, 0, i * 19 + 16, f, i * 19, null, black, 3);
    }
    for (const sign of [-1, 1]) box(-73, sign * 147 - 14, 146, 28, black);
    crest(0, 0, 73, p.swirl, red);
  }
  c.restore();
  // The key block is nearly dry here. Leave tiny flecks of unprinted paper.
  for (let i = 0; i < 721; i++)
    box(r(0, W), r(0, 1000), r(0.8, 4.6), r(0.8, 2.3), i % 2 ? paper + "6a" : ink + "4b");
  if (weather === 1 || weather === 2 || weather === 3 || weather === 4) {
    const rain = weather === 2;
    for (let i = 0; i < (rain ? 275 : 99); i++) {
      const f = (r() + t * (rain ? 0.72 : 0.14) + 8) % 1;
      const a = (r(-0.42, 1.42) + f * 0.33 * breeze) * W + 19 * sin(wind + i);
      const b = f * 1190 - 77;
      if (rain) stroke(a, b, a + 27 * breeze, b + 68, paper + "a1", 1.8);
      else
        disk(
          a,
          b,
          r(2, 8),
          weather === 1 ? paper : weather === 4 ? verm : gold,
          r(1.8, 4),
          wind + i,
        );
    }
  }
  if (sparks || night) {
    c.save();
    c.globalAlpha = night ? 0.61 + 0.39 * sparks : sparks;
    for (let i = 0; i < 5; i++) {
      const f = (i * 0.2 + t * 0.39 + 6 + 0.23 * sparks) % 1,
        rad = S * (0.18 + 0.14 * sparks) * f;
      const a = r(0, W),
        b = r(41, 401);
      c.globalAlpha = (night ? 0.61 + 0.39 * sparks : sparks) * sin(f * PI);
      for (let j = 0; j < 33; j++) {
        const q = (j * turn) / 33;
        stroke(
          a + rad * cos(q),
          b + rad * sin(q) + 66 * f * f,
          a + rad * 0.77 * cos(q),
          b + rad * 0.77 * sin(q) + 56 * f * f,
          i % 2 ? gold : paper,
          3 + 3 * sparks,
        );
      }
    }
    c.restore();
  }
  c.restore();
};
