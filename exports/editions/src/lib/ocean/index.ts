import type { Draw } from "../spec";
const waters = [
  ["#051535", "#11649b", "#22cad5", "#efffeb", "#f4624a", "#ffc35d"],
  ["#0c1d32", "#065061", "#50b297", "#fff2ba", "#f5845d", "#f7d036"],
  ["#1d1035", "#612058", "#cf586b", "#ffe9cc", "#14beb8", "#fff0a9"],
  ["#100d2b", "#2b296e", "#7554bd", "#ffe5de", "#f64892", "#ffb269"],
  ["#0c1f38", "#3268a7", "#88e7fc", "#ffffff", "#239dcd", "#ffb464"],
  ["#011229", "#0a2554", "#126593", "#8ff3fc", "#1be3d0", "#a17bfe"],
  ["#1c1122", "#632f45", "#a1535a", "#fff3a2", "#ff5a46", "#fea246"],
  ["#080e23", "#172149", "#254b74", "#7dfff1", "#9883f9", "#ff9ba7"],
  ["#130f24", "#214266", "#63b6bc", "#f1efcd", "#e76f58", "#ffba63"],
  ["#241842", "#5461a0", "#eea775", "#fff7cc", "#f74d73", "#5af0ea"],
  ["#061e30", "#174d62", "#52959c", "#fbeda9", "#f14435", "#f7b847"],
  ["#0b1429", "#293f66", "#9eabb4", "#fcebc1", "#c68cd3", "#f3c179"],
  ["#1f102d", "#414071", "#8698db", "#f9f5c5", "#f55b64", "#f5a267"],
  ["#091631", "#0d3984", "#008fdb", "#ebf8ff", "#ff5651", "#ffb458"],
  ["#101926", "#113741", "#268574", "#fcffb9", "#eb6845", "#b6ef6a"],
  ["#15162b", "#264066", "#307eb1", "#fffbe8", "#e96396", "#6ff9f4"],
];
type Paint = string | CanvasGradient;
type Pt = [number, number];
const { PI, sin, cos, min, abs } = Math,
  tau = PI * 2;
const mix = (a: string, b: string, f: number) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - f) + parseInt(b.slice(i, i + 2), 16) * f)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const W = (1000 * w) / h,
    S = min(W, 1000),
    aspect = W / 1000;
  c.save();
  c.scale(h / 1000, h / 1000);
  c.lineCap = "round";
  c.lineJoin = "round";
  let seed = s.seed;
  const r = (a = 0, b = 1) =>
    a + (b - a) * ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const grad = (a: number, b: number, d: number, e: number, ...colors: string[]) => {
    const g = c.createLinearGradient(a, b, d, e);
    colors.forEach((q, i) => g.addColorStop(i / (colors.length - 1), q));
    return g;
  };
  const dot = (a: number, b: number, f: number, col: Paint, e = f, j = 0) => {
    c.beginPath();
    c.ellipse(a, b, f, e, j, 0, tau);
    c.fillStyle = col;
    c.fill();
  };
  const flare = (a: number, b: number, f: number, col: string, opacity = "77") => {
    const g = c.createRadialGradient(a, b, 0, a, b, f);
    g.addColorStop(0, col + opacity);
    g.addColorStop(1, col + "00");
    dot(a, b, f, g);
  };
  const path = (paint: Paint | null, edge?: Paint, width = 1) => {
    if (paint) {
      c.fillStyle = paint;
      c.fill();
    }
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const poly = (pts: Pt[], paint: Paint | null, edge?: Paint, width = 1) => {
    c.beginPath();
    for (const [a, b] of pts) c.lineTo(a, b);
    path(paint, edge, width);
  };
  const curve = (
    a: number,
    b: number,
    d: number,
    e: number,
    f: number,
    g: number,
    i: number,
    j: number,
    paint: Paint | null,
    edge?: Paint,
    width = 1,
  ) => {
    c.beginPath();
    c.moveTo(a, b);
    c.bezierCurveTo(d, e, f, g, i, j);
    path(paint, edge, width);
  };
  const act = (str: string) => (p.action === str ? action : 0);
  const dark = act("Night dive"),
    sun = act("Sunburst"),
    rush = act("Ride current"),
    call = act("Call shoal");
  const [black, blue, water, white, red, amber] = waters[s.tint];
  const ink = mix(black, "#030621", dark),
    sea = mix(blue, "#130c34", dark),
    top = mix(water, "#153560", dark);
  const pearl = mix(white, "#e7ffff", 0.4),
    pigment = p.colors[4],
    gold = p.colors[5];
  const lens = s.lens,
    biome = s.biome,
    dir = s.face;
  const time = (u - 0.36) * s.seconds * s.pace,
    beat = time * p.stride + rush * 0.85,
    phase = r(0, tau);
  const dolly = (u - 0.4) * (lens === 4 ? -1 : 1);
  const drift = -S * (dir * (time * 0.05 + rush * 0.13) + (x - 0.5) * 0.22);
  const rise = (y - 0.5) * 108 + sin(phase + time * 0.48) * 36;
  const eye = (a: number, b: number, size: number) => {
    dot(a, b, size * 1.3, ink);
    dot(a, b, size, gold);
    dot(a + size * 0.2, b, size * 0.78, "#050921");
    dot(a + size * 0.48, b - size * 0.41, size * 0.27, "#ffffff");
  };
  // Animals use a 500-unit common length. Their appendages lag successive spine stations.
  function animal(k: number, t: number) {
    const mark = p.markings,
      bright = "#fffee5",
      shadow = "#061930";
    const wag = sin(t * 2.4),
      flap = cos(t * 2),
      glint = mix(pigment, "#ffffff", 0.55);
    if (k === 0 || k === 1 || k === 9) {
      const shark = k === 9,
        hump = k === 0;
      const back = shark ? "#295576" : hump ? "#1b4363" : "#0a1935";
      const sway = 28 * wag;
      // Two flukes, forked caudal fin in the shark.
      c.save();
      c.translate(-169, sway);
      c.rotate(-0.2 * flap);
      if (shark) {
        poly(
          [
            [10, 0],
            [-85, -80],
            [-46, -14],
            [-51, 12],
            [-78, 50],
            [-19, 22],
          ],
          back,
        );
      } else {
        curve(13, 1, -4, -38, -63, -49, -89, -36, back);
        curve(15, -2, 1, 41, -66, 57, -96, 47, back);
        poly(
          [
            [-89, -36],
            [13, 1],
            [-96, 47],
            [-53, 0],
          ],
          back,
        );
      }
      c.restore();
      const fin = hump ? 33 : shark ? 67 : 95;
      c.beginPath();
      c.moveTo(-112, -7);
      c.quadraticCurveTo(-46, -43, -69, -53 - fin);
      c.quadraticCurveTo(-17, -95, 20, -39);
      path(back);
      curve(81, 18, 65, 78, -20, 89 + flap * 12, -57, 75, shadow);
      c.beginPath();
      c.moveTo(-198, sway);
      c.bezierCurveTo(-97, sway * 0.4, -32, -69, 112, -63);
      c.bezierCurveTo(210, -61, shark ? 249 : 227, shark ? -37 : -9, 216, 10);
      c.bezierCurveTo(207, 56, 96, 85, 2, 60);
      c.bezierCurveTo(-104, 31, -138, sway + 9, -198, sway);
      path(grad(0, -66, 0, 65, mix(back, white, 0.39), back, shadow), pearl + "cf", 1.6);
      c.save();
      c.clip();
      curve(-128, 6, 26, k === 1 ? 110 : 61, 117, 7, 236, 9, null, bright, 2.2);
      c.beginPath();
      c.moveTo(-139, 7);
      c.bezierCurveTo(-10, k === 1 ? 111 : 69, 114, 4, 228, 9);
      c.lineTo(239, 100);
      c.lineTo(-116, 100);
      path(grad(0, 9, 0, 75, bright, "#87adc2", "#3a6080"));
      if (shark) {
        for (let i = 0; i < 9; i++)
          for (let j = 0; j < 24; j++)
            dot(
              -157 + 16 * j + sin(i * 4 + j) * 4,
              -63 + 10 * i + 5 * cos(j * 0.33),
              1.7 + sin(j) * 0.7,
              pearl,
            );
        for (let i = 0; i < 5; i++)
          curve(
            128 - i * 8,
            -21,
            113 - i * 8,
            -5,
            131 - i * 8,
            22,
            115 - i * 8,
            34,
            null,
            shadow,
            3,
          );
      } else if (hump) {
        for (let i = 0; i < 10; i++)
          curve(
            232,
            10 + i * 3,
            172,
            13 + i * 5,
            123,
            18 + i * 8,
            22,
            28 + i * 8,
            null,
            back + "88",
            1.6,
          );
        for (let i = 0; i < 32; i++)
          dot(155 + 60 * sin(13 * i), -28 + 16 * sin(6 * i), 1.4, pearl + "99");
      } else {
        dot(93, -25, 39, bright, 11, -0.21);
        curve(-116, -28, -72, -39, -48, -26, -30, -5, "#aac5d8");
      }
      c.restore();
      eye(shark ? 187 : 141, shark ? -8 : 2, shark ? 3.7 : 4.7);
      c.save();
      c.translate(64, 23);
      c.rotate(0.34 * flap);
      const length = hump ? 146 : 83;
      c.beginPath();
      c.moveTo(15, -3);
      c.bezierCurveTo(0, 43, -length * 0.77, 100, -length, 96);
      c.quadraticCurveTo(-length * 0.62, 17, -28, 0);
      path(grad(12, 0, -length, 96, shadow, back, hump ? bright : back), pearl + "66", 1);
      for (let i = 0; i < 7; i++)
        dot(-length * 0.8 + i * 5, 77 - i * 3.4, 1.4, hump ? white : pearl + "55");
      c.restore();
    } else if (k === 2) {
      const body = "#112341",
        color = mix("#2397ae", pigment, 0.35);
      curve(-39, 0, -107, 2, -171, 42 * flap, -249, 31 * wag, null, body, 5);
      for (const sign of [-1, 1]) {
        c.save();
        c.scale(1, sign);
        const reach = 164 + 58 * sin(t * 2 + 0.26 * sign);
        c.beginPath();
        c.moveTo(-81, -2);
        c.bezierCurveTo(-58, 39, 4, reach * 0.72, -41, reach);
        c.bezierCurveTo(41, reach * 0.84, 96, 47, 121, 23);
        c.lineTo(134, -4);
        path(grad(0, 0, 34, reach, body, color, body), white + "bf", 1.3);
        c.save();
        c.clip();
        for (let i = 0; i < 54; i++) {
          const h = (i % 9) / 9;
          dot(
            56 - (i % 6) * 16 + (i % 3) * 12,
            reach * (0.09 + h * 0.8),
            1.6 + 1.3 * cos(i * 45),
            white + "9e",
          );
        }
        c.restore();
        curve(70, 25, 130, 57, 156, 20, 163, 2, body, white, 2);
        c.restore();
      }
      dot(38, 0, 99, grad(0, -35, 0, 35, body, color, body), 35);
      for (const sign of [-1, 1]) eye(118, sign * 24, 5);
    } else if (k === 3) {
      const green = mix("#207477", pigment, 0.23);
      for (const sign of [-1, 1]) {
        c.save();
        c.scale(1, sign);
        for (let i = 0; i < 2; i++) {
          c.save();
          c.translate(i ? -96 : 78, i ? 40 : 51);
          c.rotate(i ? 0.25 * wag : 0.69 * flap);
          c.scale(i ? 0.52 : 1, i ? 0.58 : 1);
          c.beginPath();
          c.moveTo(-19, -11);
          c.quadraticCurveTo(-8, 36, -98, 134);
          c.bezierCurveTo(-29, 121, 62, 42, 25, -6);
          path(green, bright, 2);
          c.clip();
          for (let j = 0; j < 66; j++)
            dot((j % 6) * 15 - 26 - 2 * (j - (j % 6)), Math.floor(j / 6) * 14, 6, shadow, 8, 0.47);
          c.restore();
        }
        c.restore();
      }
      dot(125, 0, 61, green, 34);
      dot(174, 0, 36, grad(148, -30, 205, 35, glint, green, shadow));
      for (const sign of [-1, 1]) eye(184, sign * 24, 6.5);
      dot(0, 0, 151, grad(0, -95, 0, 100, bright, pigment, shadow), 107);
      c.save();
      c.clip();
      for (let i = -2; i <= 2; i++)
        for (let j = -4; j <= 4; j++) {
          const a = j * 47,
            b = (i + (j % 2) * 0.5) * 54;
          const pts: Pt[] = [];
          for (let n = 0; n < 6; n++)
            pts.push([a + 31 * cos((n * tau) / 6), b + 30 * sin((n * tau) / 6)]);
          poly(pts, grad(a, b - 30, a, b + 32, mix(gold, green, 0.5), green, shadow), gold, 2.5);
          dot(a, b, 14, shadow + "65", 9, 0.6);
        }
      c.restore();
    } else if (k === 4 || k === 5) {
      const jelly = k === 4;
      c.save();
      if (jelly) c.rotate(-PI * 0.5);
      const bell = 99 + 18 * sin(t * 3);
      const start = jelly ? 0 : -70;
      const n = jelly ? 19 : 10;
      for (let i = 0; i < n; i++) {
        const d = (i / (n - 1) - 0.5) * (jelly ? 1.65 : 1);
        const pts: Pt[] = [];
        for (let j = 0; j <= 20; j++) {
          const f = j / 20;
          pts.push([
            start - f * (jelly ? 215 + 70 * cos(i * 4) : i < 2 ? 221 : 139 + 29 * cos(i)),
            d * (jelly ? bell : 75) * (1 + f * 0.33) +
              f * 28 * sin(i * 0.73 + f * 6 - 3 * t) +
              17 * f * f * sin(f * 9 - 3 * t),
          ]);
        }
        poly(
          pts,
          null,
          i % 4 === 0 ? pearl + "d6" : pigment + "be",
          i % 4 === 0 ? 2.4 : jelly ? 5 : 7,
        );
        for (let j = 3; j <= 20; j += 2) dot(...pts[j], 1.9, gold + "b5");
      }
      if (jelly) {
        flare(13, 0, 202, pigment, "aa");
        c.beginPath();
        c.moveTo(-4, -bell);
        c.bezierCurveTo(169 - 19 * wag, -bell * 1.15, 169 - 19 * wag, bell * 1.15, -4, bell);
        c.quadraticCurveTo(-54, 0, -4, -bell);
        path(
          grad(
            0,
            -bell,
            0,
            bell,
            pearl + "df",
            pigment + "dd",
            glint + "65",
            pigment + "ce",
            pearl + "e1",
          ),
          pearl,
          2.3,
        );
        for (let i = -5; i <= 5; i++)
          curve(-9, 18 * i, 55, 16 * i, 108, 10 * i, 122 - 15 * wag, 0, null, white + "92", 1.3);
        dot(-6, 0, 21, pigment + "be", bell);
        dot(19, 0, 36, pearl + "72", bell * 0.62);
        for (let i = 0; i < 37; i++)
          dot(-7 + 20 * sin(i * 0.19), bell * cos(i * 0.19), 3.5, bright);
      } else {
        for (const sign of [-1, 1])
          curve(
            52,
            0,
            113,
            (125 + 21 * wag) * sign,
            189,
            71 * sign,
            207,
            0,
            pigment + "cc",
            pearl,
            1.6,
          );
        dot(56, 0, 155, grad(0, -51, 0, 50, bright, pigment, ink), 49 + 6 * wag);
        for (let i = 0; i < 130; i++)
          dot(((i * 37) % 219) - 53, 31 * sin(i * 4), 1.8 + sin(i), gold + "ab");
        dot(-58, 0, 55, pigment, 42);
        eye(-76, -15, 19);
      }
      c.restore();
    } else if (k === 6) {
      for (let i = 0; i < 28; i++)
        curve(
          84,
          53,
          148,
          20 + i * 3,
          185,
          82 + sin(i + t) * 39,
          201 + 35 * cos(i),
          45 + 66 * sin(0.67 * i + t),
          null,
          i % 2 ? gold : pearl,
          3.4,
        );
      dot(92, 56, 73, grad(45, 0, 118, 115, pigment, glint, ink), 56);
      eye(127, 49, 15);
      dot(-33, -15, 138, grad(0, -150, 0, 130, bright, glint, gold));
      c.save();
      c.clip();
      for (let i = 0; i < 26; i++) {
        c.save();
        c.translate(-33, -15);
        c.rotate((i * tau) / 26);
        curve(145, -10, 81, -8, 127, 59, 22, 74, i % 3 ? pigment : ink);
        c.restore();
      }
      for (let i = 0; i < 9; i++) {
        const points: Pt[] = [];
        for (let j = 0; j < 66; j++) {
          const f = i + j / 64,
            rad = 137 * Math.exp(-0.44 * f);
          points.push([-33 + rad * cos(f * 2), -15 + rad * sin(f * 2)]);
        }
        poly(points, null, bright, 6 / (i + 1));
      }
      c.restore();
    } else if (k === 7) {
      const pts: Pt[] = [],
        crest: Pt[] = [];
      for (let i = 0; i <= 68; i++) {
        const f = i / 68,
          a = 228 - 550 * f,
          b = 72 * f * sin(f * 9 - t * 3),
          width = (1 - f) * 21;
        pts.push([a, b]);
        crest.push([a, b - width]);
        poly(
          [
            [a, b],
            [a, b - width - 13 - 7 * cos(i + t * 3)],
          ],
          null,
          pigment,
          4,
        );
      }
      for (let i = 0; i < 68; i++)
        poly([pts[i], pts[i + 1]], null, i % 3 === 0 ? glint : pearl, 42 - i * 0.58);
      poly(crest, null, pigment, 4);
      poly(pts, null, ink + "88", 1.7);
      dot(216, 0, 29, bright, 22);
      eye(219, -4, 10);
      for (let i = 0; i < 5; i++)
        curve(
          218,
          -12,
          181,
          -123,
          98,
          -64 + 28 * wag,
          65,
          -77 + i * 11 + 21 * flap,
          null,
          pigment,
          2,
        );
    } else {
      const amberSkin = mix(pigment, "#f7652a", 0.45);
      for (const sign of [-1, 1]) {
        for (let i = 0; i < 14; i++) {
          const j = i / 13;
          const a = 61 - 189 * j,
            b = sign * 63,
            e = 11 - 218 * j + 19 * wag,
            d = b + sign * (38 + 96 * sin(j * PI)) * (1 + 0.09 * flap);
          poly(
            [
              [a - 14, b],
              [e, d],
              [a + 8, b],
            ],
            amberSkin + "df",
            bright,
            1.6,
          );
          for (let l = 1; l < 7; l += 2) dot(a + ((e - a) * l) / 8, b + ((d - b) * l) / 8, 4, ink);
        }
      }
      curve(-96, 0, -267, -162, -258, 166, -96, 0, amberSkin, bright, 3);
      dot(7, 0, 166, grad(0, -80, 0, 90, bright, amberSkin, "#562231"), 82);
      c.save();
      c.clip();
      for (let i = -6; i < 8; i++)
        curve(
          i * 26,
          -91,
          i * 24 + 32,
          -66,
          i * 25 - 12,
          36,
          i * 25 + 14,
          95,
          null,
          i % 2 ? bright : ink,
          8,
        );
      c.restore();
      dot(116, 0, 56, amberSkin, 55);
      eye(127, -15, 15);
      for (let j = 0; j < 12; j++) {
        const a = 62 - 179 * cos(0.11 * j),
          b = 24 + 109 * sin(0.12 * j);
        curve(
          78,
          0,
          28,
          27,
          a + 26,
          b + flap * 15,
          a,
          b + flap * 15,
          null,
          j % 2 ? bright : ink,
          5,
        );
      }
    }
    if (mark === 5) flare(34, -24, 129, gold, "27");
  }

  // Light scattered through successively deeper planes.
  const lightX = W * p.moon + drift * 0.28;
  c.fillStyle = grad(0, -128, 0, 1040, mix(top, pearl, 0.42), top, sea, ink);
  c.fillRect(0, 0, W, 1000);
  flare(lightX, biome === 7 ? 450 : -97, 720 + sun * 360, white, biome === 7 ? "23" : "91");
  if (sun > 0) {
    c.save();
    c.globalAlpha = sun;
    flare(lightX, 146, 1190, "#fffab9", "b8");
    c.restore();
  }
  const shafts = grad(0, 0, 0, 930, white + "40", white + "12", white + "00");
  for (let i = 0; i < 24; i++) {
    const a = lightX + r(-450, 460),
      b = (a - lightX) * 0.92 + 48 * sin(i + time * 0.62) + drift * 0.4,
      d = r(3, 54);
    poly(
      [
        [a, 0],
        [a + d, 0],
        [a + b + 2.5 * d, 930],
        [a + b, 930],
      ],
      shafts,
    );
  }
  if (biome === 0 || biome === 9 || lens === 1) {
    for (let j = 0; j < 163; j++) {
      const a = r(-160, W + 160) + drift * 0.18,
        b = r(-14, 162) ** 2 / 162;
      dot(
        a,
        b + 5 * cos(time * 2 + a * 0.02),
        r(8, 126),
        j % 4 ? white + "4d" : sea + "37",
        r(1.2, 6),
        0.035 * sin(a + time),
      );
    }
  }
  // Cross-sections of the sea bed. The camera passes the nearest station most quickly.
  for (let j = 0; j < 3; j++) {
    const pts: Pt[] = [];
    const world = r(0, 38);
    for (let i = -1; i <= 73; i++) {
      const a = (W * i) / 72,
        q = (a - drift * (0.15 + 0.23 * j)) / (174 - j * 26) + world;
      const hill = biome === 4 ? 175 : biome === 9 ? 26 : 78;
      pts.push([
        a,
        655 +
          j * 138 +
          hill * (sin(q) + 0.35 * cos(q * 2.3) + 0.12 * sin(q * 7.9)) +
          rise * (j + 1) * 0.25,
      ]);
    }
    pts.push([W, 1100], [0, 1100]);
    poly(
      pts,
      grad(
        0,
        640 + j * 100,
        0,
        1180,
        biome === 9 ? mix(top, amber, 0.3 + j * 0.14) : mix(ink, sea, 0.9 - j * 0.34),
        ink,
      ),
      j === 0 ? white + "50" : sea,
      1.6,
    );
  }
  if (biome === 8) {
    for (let j = -2; j <= 10; j++) {
      const a = (W * j) / 8 + drift * 0.46,
        b = r(182, 649) + rise * 0.5 + abs(j - 4) * 25;
      const f = min(55, W / 24);
      const stone = grad(a - f, 0, a + f, 0, sea, top, sea, ink);
      c.save();
      c.translate(a, b);
      c.rotate(r(-0.24, 0.24));
      c.fillStyle = stone;
      c.fillRect(-f, 0, 2 * f, 910);
      for (let i = 0; i < 3; i++)
        c.fillRect(-f * (1.48 - i * 0.14), i * 14, f * (2.96 - i * 0.28), 13);
      for (let i = 0; i < 6; i++)
        poly(
          [
            [-f + (2 * f * i) / 6, 39],
            [-f + (2 * f * i) / 6, 790],
          ],
          null,
          ink + "65",
          3,
        );
      for (let i = 0; i < 9; i++) dot(r(-f, f), r(1, 719), r(3, 12), ink + "48", r(1.4, 6));
      c.restore();
    }
  }
  if (biome === 5 || biome === 4) {
    const ice = biome === 5;
    const count = ice ? 13 : 20;
    for (let j = -4; j < count + 4; j++) {
      const d = W / count,
        a = j * d + drift * 0.45;
      const b = ice ? r(95, 352) : 35 + 870 * ((2 * a) / W - 1) ** 4 + r(0, 70);
      const col = ice ? mix(top, white, r(0.34, 0.96)) : mix(sea, ink, r(0.16, 0.84));
      poly(
        [
          [a - d, -44],
          [a + d, -44],
          [a + d * 0.82, b * 0.86],
          [a - d * 0.2, b],
          [a - d * 0.78, b * 0.69],
        ],
        col,
      );
      poly(
        [
          [a + 0.41 * d, -44],
          [a + d * 0.82, b * 0.86],
          [a - d * 0.2, b],
        ],
        ice ? sea + "59" : ink + "8d",
      );
      poly(
        [
          [a - d * 0.78, b * 0.69],
          [a - d * 0.2, b],
          [a + d * 0.82, b * 0.86],
        ],
        null,
        ice ? pearl : top + "83",
        2.3,
      );
    }
  }
  if (biome === 9) {
    for (let i = 0; i < 27; i++) {
      const a = r(-550, W + 100),
        b = r(780, 1010) + rise * 0.46;
      curve(
        a + drift * 0.51,
        b,
        a + 80 + drift * 0.51,
        b + 29,
        a + 175 + drift * 0.51,
        b - 38,
        a + 411 + drift * 0.51,
        b + 11,
        null,
        brightSand(i),
        r(1.4, 5),
      );
    }
  }
  function brightSand(i: number) {
    return i % 3 ? white + "51" : sea + "43";
  }
  if (biome === 6) {
    for (let i = 0; i < 8; i++) {
      const a = r(-230, W + 200) + drift * 0.62,
        b = r(381, 855) + rise * 0.5,
        d = r(24, 89);
      poly(
        [
          [a - d * 2, 1090],
          [a - d * 0.6, b],
          [a + d * 0.5, b],
          [a + d * 2, 1090],
        ],
        grad(a - d, 0, a + d, 0, sea, ink, sea),
      );
      dot(a, b, d * 0.56, red, 9);
      flare(a, b, 174, red, "b6");
      for (let j = 0; j < 19; j++) {
        const f = (j / 19 + 1.5 + time * 0.096) % 1;
        c.save();
        c.globalAlpha = sin(f * PI);
        dot(a + 61 * f * sin(f * 7 + i), b - 490 * f, d * (0.41 + 1.7 * f), red + "14");
        dot(a + 55 * f * sin(f * 9 + i), b - 355 * f, r(0.7, 4.8), amber + "86");
        c.restore();
      }
    }
  }
  function shoal(n: number, depth: number, angle: number, col: string) {
    const level = r(236, 676),
      wave = r(0.1, 1.25);
    for (let i = 0; i < n; i++) {
      const station = r(-0.55, 1.55),
        a = station * W + dir * time * depth * 42 + drift * 0.28;
      const b =
        level +
        rise * 0.4 +
        r(-124, 124) +
        134 * sin(6 * station + phase + wave) +
        angle * (station - 0.5) * 450 +
        18 * cos(time * 1.65 + station * 5);
      const size = r(8, 26) * depth;
      c.save();
      c.translate(a, b);
      c.scale(dir, 1);
      c.rotate(0.3 * cos(6 * station + phase + wave) + angle * 0.35);
      dot(0, 0, size, col, size * 0.27);
      const tail = size * (1.52 + 0.12 * sin(8 * time + i));
      poly(
        [
          [-size * 0.71, 0],
          [-tail, -size * 0.38],
          [-tail, size * 0.38],
        ],
        col,
      );
      if (depth > 0.84) dot(size * 0.51, -size * 0.06, size * 0.097, ink);
      c.restore();
    }
  }
  if (biome === 3 || lens === 2) shoal(208, 0.79, -0.65, ink + "75");
  if (biome !== 6) shoal(biome === 3 ? 147 : 32, biome === 3 ? 1.24 : 0.56, 0.67, pearl + "af");
  if (call) {
    c.save();
    c.globalAlpha = call;
    const resume = seed;
    shoal(186, 1.31, -0.73, gold);
    seed = resume;
    c.restore();
  }
  function coral(a: number, b: number, length: number, angle: number, depth: number, col: string) {
    const lean = angle + 0.051 * sin(time * 1.6 + b * 0.009);
    const xx = a + length * sin(lean),
      yy = b - length * cos(lean);
    curve(
      a,
      b,
      a + length * sin(lean) * 0.18,
      b - length * 0.26,
      xx,
      yy + length * 0.4,
      xx,
      yy,
      null,
      col,
      length * 0.16,
    );
    if (depth) {
      coral(xx, yy, length * r(0.57, 0.84), angle + r(-0.62, 0.16), depth - 1, col);
      coral(xx, yy, length * r(0.58, 0.87), angle + r(0.23, 0.69), depth - 1, col);
    } else dot(xx, yy, length * 0.19, white);
  }
  function kelp(a: number, b: number, height: number, width: number, col: Paint) {
    const pts: Pt[] = [];
    for (let j = 0; j < 19; j++) {
      const f = j / 18;
      const xx = a + f * 74 * sin(a * 0.007 + f * 4.2 - time * 1.56) + f * f * dir * 61;
      const span = width * sin(f * PI) ** 0.6 * (1 + 0.28 * sin(j * 1.9 + a));
      pts.push([xx - span, b - height * f]);
      pts.unshift([xx + span, b - height * f]);
    }
    poly(pts, col, white + "40", 1.6);
  }
  if (biome === 1 || biome === 2) {
    for (let j = 0; j < (biome === 1 ? 37 : 19); j++) {
      const a = r(-W * 0.29, W * 1.29),
        b = r(886, 1061);
      if (biome === 2)
        coral(
          a + drift * 0.6,
          b + rise * 0.4,
          r(54, 146),
          r(-0.54, 0.54),
          4,
          j % 3 === 0 ? mix(red, sea, 0.23) : j % 3 === 1 ? sea : mix(red, amber, 0.48),
        );
      else {
        c.save();
        c.translate(drift * 0.62, rise * 0.45);
        kelp(a, b, r(288, 1154), r(9, 43), grad(0, b, 0, 53, ink, sea, top));
        c.restore();
      }
    }
  }
  // A drifting population of luminous pressure bells.
  if (biome === 7) {
    for (let i = 0; i < 15; i++) {
      const a = r(-160, W + 160) + drift * 0.42,
        b = r(50, 1060) - time * 42;
      const sz = r(19, 67);
      flare(a, b, sz * 2.5, red, "92");
      dot(a, b, sz, white + "4b", sz * (0.7 + 0.16 * sin(i + 3 * time)));
      for (let j = -2; j <= 2; j++)
        curve(
          a + j * sz * 0.34,
          b,
          a + j * sz * 0.32,
          b + sz,
          a + sin(time * 2 + i) * sz + j * 13,
          b + sz * 1.7,
          a + j * sz * 0.37,
          b + sz * 2.5,
          null,
          top + "ca",
          2,
        );
    }
  }
  for (let i = 0; i < 144; i++) {
    const a = r(-130, W + 130) + drift * 0.28,
      b = r(-121, 1240) - time * 24;
    const radius = r(0.7, biome === 7 ? 5.1 : 2.7);
    dot(a, b, radius, i % 3 ? pearl + "ad" : white + "63");
    if (i % 14 === 0 || (biome === 7 && i % 3 === 0)) flare(a, b, 16, white, "67");
  }
  // Lens choices range from a locked close-up to an upstream tracking pair.
  const travel = [0.06, 0.22, 0.29, 0.04, 0.13, 0.12, 0.25, 0.08][lens];
  const zoom =
    [0.77, 0.43, 0.47, 0.93, 0.75, 0.64, 0.35, 0.59][lens] *
    (1 + dolly * (lens === 4 ? 0.42 : 0.15));
  const bank =
    s.bank +
    0.075 * sin(beat * 1.2 + phase) +
    0.21 * (y - 0.5) +
    (lens === 6 ? -0.43 : lens === 7 ? 0.31 : 0);
  const raise = p.hero === 4 ? -0.025 * time : 0.036 * sin(phase + time * 1.35);
  const targetX =
    W * 0.5 +
    (W * (lens === 3 ? 0 : s.anchor - 0.5) + S * (dir * (u - 0.44) * travel + 0.08 * (x - 0.5))) *
      min(1, 1.86 * (1 - min(zoom, 0.97)));
  const targetY = 1000 * (lens === 3 ? 0.51 : s.height) + S * raise + rise * 0.27;
  const ratio = aspect > 1 ? min(W, 1410) : W;
  function portrait(k: number, a: number, b: number, sz: number, clock: number, theta: number) {
    c.save();
    c.translate(a, b);
    c.scale(dir, 1);
    c.rotate(theta);
    const scale = (sz * ratio) / 500;
    c.scale(scale, scale * p.span);
    animal(k, clock);
    c.restore();
  }
  if (lens === 2 || lens === 5 || lens === 6) {
    c.save();
    c.globalAlpha = 0.81;
    portrait(
      s.companion,
      targetX - dir * ratio * 0.22,
      targetY + (s.height < 0.495 ? 1 : -1) * S * 0.31,
      zoom * 0.49,
      beat * 0.94 + phase + 1.6,
      bank + 0.12,
    );
    c.restore();
  }
  portrait(p.hero, targetX, targetY, zoom, beat + phase, bank);
  if (biome === 3) shoal(37, 1.46, 0.24, ink + "b6");
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side === 1 ? W : 0, 1000);
    c.scale(-side, 1);
    const offset = drift * 0.24 * side;
    if (biome === 1 || biome === 9 || lens === 7) {
      for (let i = 0; i < 9; i++)
        kelp(r(-97, 115), 144, r(232, biome === 1 ? 910 : 480) + offset, r(11, 39), ink + "ed");
    } else if (biome === 2 || lens === 4) coral(offset, 38, r(102, 141), 0.19, 5, ink);
    c.restore();
  }
  for (let i = 0; i < 25; i++) {
    const a = r(-150, W + 150) + drift * 0.84 + 15 * sin(time + i);
    const b = r(0, 1380) - time * 61;
    const f = r(1.3, 10);
    dot(a, b, f, white + "16");
    dot(a - f * 0.33, b - f * 0.43, f * 0.29, white + "bb");
  }
  const vignette = c.createRadialGradient(
    W * 0.5,
    439,
    W * 0.17,
    W * 0.5,
    495,
    Math.hypot(W, 1000) * 0.56,
  );
  vignette.addColorStop(0, ink + "00");
  vignette.addColorStop(0.76, ink + "16");
  vignette.addColorStop(1, ink + "aa");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, 1000);
  c.restore();
};
