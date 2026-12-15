import type { Draw } from "../spec";
const { sin, cos, PI, min, floor, abs } = Math;
const tau = PI * 2;
type Paint = string | CanvasGradient;
type Pair = [number, number];
export const draw: Draw = (c, w, h, p, s, u, x, y, pull) => {
  const [ink, warp, weft, dye, edge, pearl] = p.colors;
  const { plate: k, n, twist, spin, dye: index, tension } = s;
  const glint = pearl + "98",
    shadow = ink + "76";
  const dyes = [dye, edge, weft, pearl];
  const dark = index === 0 ? warp : ink;
  const scale = min(w, h) / 810;
  const W = w / scale / 2,
    H = h / scale / 2;
  const X = (x - 0.5) * 150,
    Y = (y - 0.5) * 136;
  const t = tau * spin * u * tension + pull * 1.19 + X * 0.004 + Y * 0.002 + p.pattern[0];
  const bob = sin(t),
    breath = 0.5 - 0.5 * cos(t);
  const twistNow = twist + 0.087 * bob + X * 0.001;
  const kind = floor(p.motif / 5),
    variant = p.motif % 5;
  const start = (x: number, y: number, a = 0, m = 1, f = m) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(m, f);
  };
  const end = () => c.restore();
  const each = (n: number, fn: (i: number, z: number) => void) => {
    for (let i = 0; i < n; i++) fn(i, i / n);
  };
  const random = (i: number) => {
    const v = 43758.5453 * sin(17.351 * i + s.seed * 0.032);
    return v - floor(v);
  };
  const gradient = (a: number, b: number, colors: string[], side = false) => {
    const g = side ? c.createLinearGradient(a, 0, b, 0) : c.createLinearGradient(0, a, 0, b);
    colors.forEach((col, j) => g.addColorStop(j / (colors.length - 1), col));
    return g;
  };
  const glow = (col: string, x: number, y: number, r: number) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col + "75");
    g.addColorStop(1, col + "00");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  const box = (col: Paint, x: number, y: number, w: number, h: number, r = 0) => {
    c.fillStyle = col;
    if (r) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    } else c.fillRect(x, y, w, h);
  };
  const oval = (col: Paint, x: number, y: number, r: number, b = r, a = 0) => {
    c.beginPath();
    c.ellipse(x, y, r, b, a, 0, tau);
    c.fillStyle = col;
    c.fill();
  };
  const stitch = (col: Paint, d: number, dash = 0) => {
    c.lineWidth = d;
    c.strokeStyle = col;
    if (dash) c.setLineDash([dash, dash * 0.7]);
    c.stroke();
    if (dash) c.setLineDash([]);
  };
  const ring = (col: Paint, d: number, r: number, b = r, dash = 0) => {
    c.beginPath();
    c.ellipse(0, 0, r, b, 0, 0, tau);
    stitch(col, d, dash);
  };
  const line = (col: Paint, d: number, a: number[], dash = 0) => {
    c.beginPath();
    for (let i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    stitch(col, d, dash);
  };
  const poly = (col: Paint, a: number[]) => {
    c.fillStyle = col;
    c.beginPath();
    for (let i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    c.closePath();
    c.fill();
  };
  const star = (col: Paint, x: number, y: number, r: number, count: number, a = 0, cusp = 0.44) => {
    c.beginPath();
    each(2 * count, (j, z) => {
      const l = j % 2 ? cusp * r : r;
      c.lineTo(x + l * cos(a + tau * z), y + l * sin(a + tau * z));
    });
    c.closePath();
    c.fillStyle = col;
    c.fill();
  };
  // A two-sided satin stitch. Threads shorten against the point of each leaf.
  const petal = (
    x: number,
    y: number,
    a: number,
    r: number,
    b: number,
    col: string,
    detail: boolean,
  ) => {
    start(x, y, a, r / 100, b / 56);
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(27, -61, 80, -41, 100, 0);
    c.bezierCurveTo(79, 37, 29, 65, 0, 0);
    c.fillStyle = col;
    c.fill();
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(36, -10, 76, 5, 100, 0);
    c.bezierCurveTo(79, 37, 29, 65, 0, 0);
    c.fillStyle = ink + "42";
    c.fill();
    if (detail) {
      for (let j = 1; j < 10; j++) {
        const v = j * 0.1,
          h = sin(v * PI) * 27;
        line(glint, 1.3, [v * 100, -h, v * 100 - 8, 0, v * 100, h]);
      }
      line(ink, 1.1, [1, 0, 95, 0], 3);
    }
    end();
  };
  const motif = (x: number, y: number, r: number, a: number, detail = true) => {
    start(x, y, a, r / 100);
    const length = 79 + 4 * variant;
    const count = 6 + variant;
    if (kind === 0) {
      // A swept tail, layered wing feathers and a gold-stitched eye.
      for (let j = 0; j < 3; j++)
        petal(-8, 13, 2.8 - j * 0.19, 88 - j * 9, 18 + j * 5, j === 1 ? dye : edge, false);
      oval(pearl, 0, 6, 56, 32, -0.41);
      oval(edge, 36, -30, 29, 27);
      poly(dye, [60, -38, 99 + variant * 3, -31, 59, -22]);
      oval(ink, 46, -35, 6);
      oval(pearl, 44, -37, 2);
      for (let j = 0; j < 5; j++)
        petal(
          13,
          11,
          -2.95 + 0.213 * j + 0.19 * sin(t) * j * 0.25,
          93 - j * 6,
          26,
          dyes[j % 3],
          detail,
        );
      if (variant === 1 || variant === 3) petal(24, -49, -2.7, 46, 15, dye, false);
    } else if (kind === 1) {
      each(count, (j, z) =>
        petal(0, 0, tau * z, length, 46 + 3 * variant, j % 2 ? dye : edge, detail),
      );
      each(count, (j, z) => petal(0, 0, tau * z + PI / count, 48, 23, pearl, false));
      oval(warp, 0, 0, 22);
      star(edge, 0, 0, 16, 7, t * 0.2);
      oval(pearl, 0, 0, 6);
    } else if (kind === 2) {
      const flick = 0.3 * sin(t * 1.82 + 0.06 * x);
      petal(-38, 0, 2.63 + flick, 68, 56, edge, detail);
      petal(-38, 0, -2.63 + flick, 68, 56, edge, detail);
      petal(21, -17, -2.45, 61, 42, dye, detail);
      oval(pearl, 11, 0, 72, 35 + variant);
      oval(dye, -4, -3, 34, 26);
      for (let j = -1; j <= 1; j++) {
        oval(weft, -27 + j * 18, 11, 10, 11);
        oval(edge, -38 + j * 17, -6, 11, 12);
      }
      petal(28, 8, 2.63 + 0.13 * bob, 49, 27, edge, detail);
      oval(ink, 56, -5, 8);
      oval(pearl, 54, -8, 3);
      line(ink, 2, [74, 9, 82, 7]);
      if (detail) line(warp, 2, [39, -24, 35, 0, 39, 25], 4);
    } else if (kind === 3) {
      for (const sign of [-1, 1]) {
        start(0, 0, 0, sign * (0.82 + 0.17 * bob), 1);
        oval(ink, 51, -34, 65, 35, -0.72);
        oval(dye, 51, -34, 60, 31, -0.72);
        oval(ink, 43, 38, 47, 32, 0.68);
        oval(edge, 43, 38, 42, 28, 0.68);
        for (let j = 0; j < 3; j++)
          petal(6, 5, -0.43 - j * 0.31, 68 - j * 6, 17, j === 1 ? edge : weft, false);
        oval(ink, 71, -52, 19, 15, -0.61);
        oval(pearl, 71, -52, 11);
        oval(weft, 70, -51, 7);
        star(warp, 47, 39, 20, count);
        oval(pearl, 47, 39, 7);
        if (detail) line(pearl, 2, [2, -44, 13, -80, 35, -93], 4);
        end();
      }
      oval(ink, 0, 0, 10, 68);
      oval(edge, 0, -44, 7);
      each(7, (j) => line(edge, 2.5, [-6, -29 + j * 10, 6, -29 + j * 10]));
    } else {
      star(edge, 0, 0, 102, count, 0, 0.36);
      star(dye, 0, 0, 70, count, PI / count, 0.51);
      if (detail)
        each(count, (_, z) => {
          start(0, 0, tau * z);
          line(pearl, 2, [20, 0, 89, 0], 5);
          end();
        });
      oval(ink, 0, 0, 29);
      ring(pearl, 2, 23, 23, 5);
      if (variant === 3) {
        oval(edge, 0, 0, 17);
        oval(ink, 6, -5, 14);
      } else star(pearl, 0, 0, 16, 4, t * 0.23);
    }
    end();
  };
  const spindle = (x: number, y: number, r: number, a: number, col: string) => {
    start(x, y, a, r / 80);
    box(shadow, -72, -109, 176, 257, 21);
    box(gradient(-80, 84, [warp, edge, pearl, edge, warp], true), -82, -119, 164, 238, 13);
    box(gradient(-73, 70, [ink, col, pearl, col, warp], true), -71, -93, 142, 186, 11);
    for (let i = 0; i < 25; i++) {
      const Y = i * 6.8 - 83;
      line(i % 3 ? shadow : glint, 1.9, [-69, Y, 69, Y + 8 * sin(i * 0.32 + t)]);
    }
    oval(ink, 0, -109, 29, 7);
    end();
  };
  const thread = (a: number, b: number, j: number, color: string, d: number) => {
    c.beginPath();
    c.moveTo(a, b);
    c.bezierCurveTo(
      a + 94 * cos(t + j),
      H * 0.54 + Y,
      0.4 * W * sin(j + t),
      -H * 0.64 + Y,
      X * 1.4 + 146 * cos(t + j),
      Y * 2 + 94 * sin(t + j),
    );
    stitch(shadow, d * 2.7);
    stitch(color, d);
    stitch(glint, d * 0.25, 7);
  };
  const background = (col: string = warp) => {
    box(gradient(-H, H, [ink, col, ink]), -W, -H, W * 2, H * 2);
    if (s.dye === 0) glow(weft, X, Y, H * 0.83);
  };
  const square = (x: number, y: number, a: number, r: number, j: number) => {
    start(x, y, a, r / 100);
    box(j % 2 ? warp : ink, -100, -100, 200, 200);
    for (let z = 0; z < 4; z++) {
      start(0, 0, z * PI * 0.5);
      poly(dyes[(j + z) % 4], [-99, -99, 0, -99, -49, -43]);
      poly(j % 2 ? dye : weft, [0, -99, 99, -99, 55, -43]);
      line(glint, 1.9, [-95, -95, 95, -95], 7);
      end();
    }
    star(j % 2 ? weft : edge, 0, 0, 96, 8, 0, 0.48);
    star(j % 3 ? dye : warp, 0, 0, 61, 8, PI / 8, 0.57);
    star(pearl, 0, 0, 22, 4);
    end();
  };
  const tassel = (x: number, y: number, d: number, a: number, col: string) => {
    start(x, y, a, d / 120);
    for (let j = -10; j <= 10; j++) {
      const q = j / 10;
      c.beginPath();
      c.moveTo(9 * q, 0);
      c.quadraticCurveTo(q * 21, 41, 35 * q + 9 * sin(t * 1.4 + j * 0.21), 114 + 5 * cos(q * 4));
      stitch(j % 3 !== 0 ? col : j % 2 ? warp : edge, 5);
    }
    oval(col, 0, -6, 19, 26);
    oval(glint, -5, -14, 6, 8);
    box(edge, -20, 9, 40, 12, 5);
    line(pearl, 2, [-16, 12, 14, 12]);
    end();
  };
  const sewnBorder = (x: number, y: number, a: number, b: number) => {
    for (const sign of [-1, 1]) {
      line(edge, 2, [x + sign * a, y - b, x + sign * a, y + b], 8);
      line(pearl, 2, [x - a, y + sign * b, x + a, y + sign * b], 8);
    }
  };
  // Warp and weft swap depth where the shuttle passes beneath a crossing.
  const weave = (skew: boolean) => {
    const d = 680 / (n + 3),
      width = d * (0.88 - pull * 0.24);
    const band = (j: number, along: boolean, end: number) => {
      const col = dyes[(j + (along ? 1 : 0)) % 4];
      const start = -340 + (j + 0.5) * d;
      const left = start - width / 2;
      box(
        gradient(left, left + width, [shadow, col, col, glint, col, ink], true),
        left,
        -370,
        width,
        end + 370,
        4,
      );
      line(glint, 2, [start - width * 0.26, -361, start - width * 0.26, end - 5], 8);
    };
    start(X * 0.6, Y * 0.5, twistNow * 0.44, 0.9);
    if (skew) c.transform(1, 0.26, -0.33, 1, 0, 0);
    each(n + 3, (j) => band(j, false, 373));
    start(0, 0, PI / 2);
    each(n + 3, (j) => {
      const end = 353 - 145 * (1 + sin((j + 1) * 0.54 + t));
      const y0 = -340 + j * d;
      band(j, true, end);
      for (let i = 0; i < n + 3; i++)
        if ((i + j) % 2 === 0) {
          const cy = -340 + d * i;
          if (cy < end) {
            const col = dyes[(n + 2 - i) % 4];
            box(
              gradient(cy, cy + width, [shadow, col, col, glint, col, ink]),
              y0 - 2,
              cy + (d - width) / 2,
              d + 4,
              width,
              2,
            );
          }
        }
    });
    end();
    end();
  };
  const ribbon = (j: number, horizontal: boolean) => {
    const num = n + 1;
    const pos = ((j - (num - 1) / 2) * 590) / num;
    const thick = (605 / num) * (0.44 + pull * 0.38);
    start(X * 0.5, Y * 0.48, horizontal ? PI / 2 : 0);
    const length = (horizontal ? W : H) + 99;
    const strand = (i: number): Pair => {
      const q = i / 37;
      const a = t * 1.17 + q * (4.3 + variant * 0.48) + j * 0.36;
      return [pos + (79 + 36 * pull) * sin(a) + 20 * cos(1.5 * a), length * (q * 2 - 1)];
    };
    const col = dyes[j % 4];
    for (let i = 0; i < 37; i++) {
      const [x, y] = strand(i),
        [a, b] = strand(i + 1);
      const angle = t * 1.7 + i * 0.27 + j * 0.39;
      const r = thick * (0.07 + abs(sin(angle)) * 0.45),
        q = thick * (0.07 + abs(sin(angle + 0.27)) * 0.45);
      const v = [x - r, y, a - q, b + 1, a + q, b + 1, x + r, y];
      poly(sin(angle) > 0 ? col : weft, v);
      c.save();
      c.globalAlpha = 0.04 + 0.54 * (0.5 + 0.5 * cos(angle * 2));
      poly(ink, v);
      c.restore();
      line(glint, 1.5, [x - r, y, a - q, b]);
    }
    end();
  };
  start(w / 2, h / 2, 0, scale);
  c.lineCap = "round";
  c.lineJoin = "round";
  background();
  if (k === 0) {
    each(n, (j, z) => {
      const a = tau * z + t * 0.29;
      const bx = 245 * cos(a) + X,
        by = 245 * sin(a) + Y;
      thread(bx, by, j, dyes[j % 4], 4);
      spindle(bx, by, 55 + 12 * cos(j + t), a + 0.63, dyes[j % 4]);
    });
    motif(X * 0.41, Y * 0.41, 121 + 9 * bob, twistNow);
  } else if (k === 1 || k === 19) {
    if (k === 1) {
      start(X, Y, twistNow);
      each(78, (i, z) => {
        c.beginPath();
        c.ellipse(
          0,
          0,
          311 - 112 * z + 27 * cos(z * 12 + t),
          132 + 111 * z - pull * 84,
          z * 3.1 + t * 0.32,
          0,
          tau,
        );
        stitch(dyes[floor(i / 8) % 4], 3);
      });
      end();
    } else {
      each(n + 1, (j) => ribbon(j, H > W));
    }
  } else if (k === 2) {
    const cols = W > H ? 5 : 3,
      rows = W > H ? 3 : 5;
    const d = min((2 * W) / cols, (2 * H) / rows);
    start(X * 0.36, Y * 0.31, twistNow * 0.18);
    each(rows, (j) => {
      const y = (j - (rows - 1) * 0.5) * d;
      box(ink, (-d * cols) / 2, y + d * 0.39, d * cols, d * 0.094);
      box(edge, (-d * cols) / 2, y + d * 0.39, d * cols, d * 0.019);
      each(cols, (i) =>
        spindle(
          (i - (cols - 1) * 0.5) * d,
          y - 0.1 * d * pull * (1 + cos(t + i * 1.1 + j)),
          d * 0.23,
          0.17 * sin(i + j + t),
          dyes[(i + 2 * j) % 4],
        ),
      );
    });
    end();
  } else if (k === 3) {
    start(X, Y, twistNow * 0.29);
    // Interleave front and reverse arcs of a four-strand braid.
    for (const front of [false, true])
      for (let j = 0; j < 4; j++) {
        const phase = t * 0.61 + j * PI * 0.5;
        const dist = H + 188;
        const m = floor(dist / 8);
        each(m, (i, z) => {
          const a = phase + i * 0.117;
          if (cos(a) > 0 !== front) return;
          const x = (133 + 61 * pull) * sin(a),
            y = (2 * z - 1) * dist,
            r = 67 + 9 * cos(a);
          oval(shadow, x + 4, y + 8, r, r * 0.92);
          oval(dyes[j], x, y, r, r * 0.86);
          oval(front ? glint : shadow, x - 4, y - 6, r * 0.78, r * 0.56);
          oval(ink + "35", x + 20, y + 2, r * 0.52, r * 0.47);
        });
      }
    end();
  } else if (k === 4 || k === 10) {
    weave(k === 10);
  } else if (k === 5) {
    box(weft, -W, -H, 2 * W, 2 * H);
    const pitch = 145 + 66 * pull;
    for (let j = 0; j < 2; j++) {
      start(X, Y, twistNow + (j * PI) / 2);
      c.globalAlpha = j ? 0.66 : 0.9;
      for (let i = -10; i < 11; i++) {
        const x = i * pitch + 47 * sin(t + j);
        box(dark, x, -1700, pitch * 0.45, 3400);
        box(dye, x + pitch * 0.143, -1700, pitch * 0.159, 3400);
        box(edge, x + pitch * 0.61, -1700, 5, 3400);
        box(pearl, x + pitch * 0.76, -1700, 3, 3400);
        for (let l = 0; l < 4; l++) box(shadow, x + pitch * 0.42 + l * 6, -1700, 3, 3400);
      }
      end();
    }
  } else if (k === 6) {
    start(X, Y, twistNow * 0.46);
    const d = 164 + n * 6;
    each(42, (j) => {
      const points: number[] = [];
      for (let i = -7; i < 8; i++) {
        const y =
          57 * j -
          1180 +
          (i % 2 === 0 ? -54 : 54) +
          38 * sin(t + j * 0.1 + i * 0.88) +
          pull * 21 * (i % 2);
        points.push(i * d * 0.76, y);
      }
      line(dyes[floor(j / 2) % 4], 49, points);
      line(dark, 5, points, 13);
    });
    end();
  } else if (k === 7) {
    box(dark, -W, -H, 2 * W, 2 * H);
    start(X, Y, twistNow * 0.17);
    const d = 178 + pull * 55;
    for (let j = -10; j < 12; j++)
      for (let i = -6; i <= 6; i++) {
        start(i * d + (j % 2) * 0.5 * d, j * d * 0.5);
        for (let l = 0; l < 6; l++) {
          c.beginPath();
          c.arc(0, 0, d * (0.49 - 0.078 * l), PI, 2 * PI);
          if (!l) {
            c.fillStyle = dark;
            c.fill();
          }
          stitch(l === 1 ? dye : l === 4 ? edge : pearl, 3 + 1.8 * sin(l * 0.72 + t + i * 0.4));
        }
        end();
      }
    end();
  } else if (k === 8 || k === 9) {
    const d = (193 + pull * 41) * s.scale;
    start(X, Y, k === 8 ? PI * 0.25 + twistNow * 0.33 : twistNow * 0.3);
    for (let j = -6; j <= 6; j++)
      for (let i = -6; i <= 6; i++) {
        if (k === 8) square(i * d, j * d, bob * 0.04, d * 0.5, 20 + j + i * 2);
        else {
          start(i * d, j * d, t * 0.14 + (i % 2 ? PI * 0.5 : 0));
          each(7, (_, z) =>
            oval(
              (i + j) % 2 ? weft : dye,
              d * 0.24 * cos(tau * z),
              d * 0.24 * sin(tau * z),
              d * 0.23,
              d * 0.088,
              tau * z,
            ),
          );
          star(edge, 0, 0, d * 0.19, 7);
          oval(pearl, 0, 0, d * 0.054);
          end();
        }
      }
    end();
  } else if (k === 11) {
    start(X * 0.6, Y * 0.67, twistNow);
    oval(ink, 14, 25, 330);
    oval(gradient(-315, 318, [ink, warp, weft]), 0, 0, 315);
    ring(gradient(-324, 310, [pearl, edge, dye, ink]), 24, 316);
    ring(edge, 3, 303);
    ring(glint, 3, 283, 283, 12);
    box(edge, -31, -351, 62, 50, 7);
    box(ink, -49, -362, 98, 18, 7);
    each(p.pins, (_, z) => {
      start(0, 0, tau * z + 0.12 * t);
      petal(211, 0, 0.29, 56, 23, edge, false);
      petal(213, 4, -0.47, 52, 19, weft, false);
      end();
    });
    motif(0, 0, 171 + 11 * breath, twistNow * 0.25);
    const a = t * 0.76,
      hx = 212 * cos(a),
      hy = 212 * sin(a);
    const tipX = 191 + 83 * pull,
      tipY = -147 - 87 * pull;
    c.beginPath();
    c.moveTo(hx, hy);
    c.quadraticCurveTo(hx - 120, 99 + 156 * sin(t), tipX, tipY);
    stitch(dye, 6);
    line(pearl, 8, [tipX, tipY, hx, hy]);
    oval(ink, tipX, tipY, 3, 4);
    end();
  } else if (k === 12) {
    box(edge, -W, -H, 2 * W, 2 * H);
    start(X, Y, t * 0.13 + twist);
    each(7, (j, z) => {
      const r = 758 - z * 638;
      star(j % 2 ? dye : ink, 0, 0, r, n + 1, 0.049 * t + 0.28 * j, 0.54 + pull * 0.14);
      stitch(pearl, 3, 6);
      for (let i = 0; i <= n; i++) {
        const a = (tau * i) / (n + 1) + 0.049 * t + 0.28 * j;
        oval(j % 2 ? edge : weft, 0.84 * r * cos(a), 0.84 * r * sin(a), 0.05 * r, 0.018 * r, a);
      }
    });
    motif(0, 0, 91 + 0.02 * X, twistNow);
    end();
  } else if (k === 13) {
    start(X * 0.46, Y * 0.46, twistNow * 0.22);
    const num = W > H ? 3 : 5;
    each(num, (j, z) => {
      const d = (H * 1.81) / num;
      const Y = (z - 0.5) * 1.81 * H + 0.22 * d;
      const path = (i: number) => Y + 49 * cos(i * PI + z + t * 0.41) - 42 * pull + 17 * bob;
      const pts = [];
      for (let i = 0; i <= 30; i++) pts.push(W * (i / 14 - 1.04), path(i / 30));
      line(edge, 7, pts);
      const count = W > H ? 5 : 3;
      each(count, (i) => {
        const q = (i + 0.5) / count;
        start(W * (q * 2 - 1), path(q), sin(t + i * 1.4 + z) * 0.21, d / 256);
        poly(dyes[(i + j) % 4], [-98, 0, 98, 0, 98, 108, 0, 216, -98, 108]);
        line(ink, 4, [-88, 7, 88, 7, 88, 103, 0, 204, -88, 103, -88, 7], 6);
        motif(0, 79, 62, 0, false);
        end();
      });
    });
    end();
  } else if (k === 14) {
    start(X, Y, t * 0.21);
    const R = n % 2 === 0 ? 323 : 289;
    oval(ink, 0, 0, R + 21);
    ring(edge, 5, R + 11);
    each(n, (j, z) => {
      start(0, 0, tau * z);
      const a = PI / n;
      poly(j % 2 ? warp : weft, [0, 0, R * cos(-a), R * sin(-a), R, 0, R * cos(a), R * sin(a)]);
      line(glint, 2, [0, 0, R * cos(a), R * sin(a)], 8);
      motif(222 + 23 * pull, 0, min(58, 548 / n), PI / 2, false);
      oval(pearl, R - 12, 0, 6);
      end();
    });
    oval(edge, 0, 0, 118);
    ring(pearl, 3, 105, 105, 6);
    star(ink, 0, 0, 98, 8, -t, 0.72);
    star(pearl, 0, 0, 70, 8, -t, 0.42);
    end();
  } else if (k === 15) {
    start(X, Y, twistNow * 0.26);
    box(weft, -242, -H - 82, 484, H * 2 + 164);
    for (let j = -4; j <= 4; j++) {
      const y = j * 218 + 134 * sin(t) + 97 * pull;
      motif(0, y, 91, 0.23, false);
      for (const i of [-1, 1]) {
        star(edge, i * 161, y + 73, 39, n, t * 0.14);
        star(pearl, i * 188, y - 25, 17, 4);
        line(glint, 4, [i * 225, y - 116, i * 225, y + 113], 10);
      }
    }
    for (const sign of [-1, 1]) {
      start(0, 234 * sign);
      box(ink, -351, -18, 702, 42, 12);
      box(gradient(-80, 81, [ink, edge, pearl, edge, warp, ink]), -288, -80, 576, 160, 12);
      for (let j = 0; j < 20; j++) {
        const a = j * 58 + 52 * bob - 625;
        if (abs(a) < 263) line(shadow, 3, [a, -67, a + 21, 71]);
      }
      end();
    }
    end();
  } else if (k === 16) {
    start(X * 0.48, Y * 0.52, twistNow * 0.13);
    for (let i = 0; i < 7; i++) {
      const d = 192 + i * 19;
      const y = -H + H * 0.308 * i + 28 * cos(t + 0.7 * i) - pull * 56;
      const col = dyes[(i + index) % 4];
      box(col, -W - 121, y - 83, 2 * W + 242, 105);
      for (let j = -5; j <= 5; j++) {
        start(j * d + (i % 2) * d * 0.5 + 27 * sin(t + j * 0.31), y);
        oval(col, 0, 0, d * 0.55);
        ring(dark, 5, d * 0.47, d * 0.47, 9);
        star(j % 2 ? warp : dye, 0, 0, d * 0.34, n, t * 0.13, 0.58);
        star(pearl, 0, 0, d * 0.21, n, t * 0.13, 0.59);
        end();
      }
    }
    end();
  } else if (k === 17) {
    start(X * 0.73, Y * 0.74, twistNow);
    for (let i = 0; i < 4; i++) {
      start(0, 0, (i * PI) / 2);
      const l = 313;
      line(edge, 3, [-l, -l, l, -l], 7);
      for (let j = 0; j < 9; j++) {
        const x = (j - 4) * 64;
        const a = 0.17 * sin(t + j * 0.42) + 0.23 * pull;
        petal(x, -l, 0.95 + a, 102, 36, j % 2 ? edge : weft, true);
        petal(x, -l, 2.21 - a, 75, 25, j % 2 ? pearl : dye, true);
        oval(dye, x, -l, 7);
      }
      end();
    }
    motif(0, 0, 185 + 24 * sin(t), 0.14 * bob);
    end();
  } else if (k === 18) {
    const d = (W * 2) / (n + 1);
    each(n + 1, (j, z) => {
      const x = W * (2 * z - 1) + d * 0.5 + 0.18 * X;
      const y = H * (0.09 + 0.43 * cos(t * 0.37 + z * 6.2)) + Y - 82 * pull;
      const a = 0.21 * cos(t + j * 0.52);
      line(dyes[j % 4], 7, [x - x * 0.22, -H, x, y]);
      const R = min(165, d * 0.93);
      for (let i = 0; i < 4; i++) {
        const x2 = x + x * 0.22 * (-0.43 + 0.091 * i);
        oval(i % 2 ? pearl : weft, x2, y - (y + H) * (0.43 - 0.091 * i), R * 0.19, R * 0.24);
      }
      tassel(x, y, R * 1.55, a, dyes[j % 4]);
    });
  } else if (k === 20) {
    start(X * 0.59, Y * 0.49, twistNow * 0.53 + t * 0.23);
    const radius = 334 - 88 * pull + 19 * bob;
    const count = 2 * (5 + variant);
    const a = PI / count;
    oval(ink, 13, 28, radius);
    each(count, (j, z) => {
      start(0, 0, z * tau);
      const q = radius * cos(a),
        l = radius * sin(a);
      poly(j % 2 ? warp : weft, [0, 0, q, -l, radius + 15, 0, q, l]);
      poly(j % 2 ? dye : edge, [39, 0, q, -l, radius + 15, 0]);
      line(pearl, 2, [45, 0, radius + 14, 0], 9);
      line(edge, 3, [q, -l, radius + 15, 0, q, l]);
      oval(pearl, radius + 15, 0, 5);
      star(j % 2 ? edge : pearl, 0.773 * radius, 0, 18, 6, 0.4);
      end();
    });
    oval(ink, 0, 0, radius * 0.52);
    ring(edge, 5, radius * 0.51);
    ring(pearl, 2, radius * 0.49, radius * 0.49, 8);
    motif(0, 0, radius * 0.406, -t * 0.21);
    end();
  } else if (k === 21) {
    box(gradient(-H, H, [ink, weft, warp]), -W, -H, W * 2, H * 2);
    for (let i = 0; i < 20; i++) {
      const q = (random(i) + u * 0.32) % 1;
      oval(glint, q * W * 2.2 - W * 1.1, H * (random(i + 44) * 2 - 1), random(i + 33) * 82 + 22, 3);
    }
    const count = W > H ? 3 : 2;
    each(count, (i, z) => {
      const x = (z * 2 - 1 + 1 / count) * W * 0.86 + X * 0.46;
      const d = min(345, (2 * W * 0.72) / count);
      start(x, Y * 0.26, twistNow * 0.19);
      const b = (dy: number) => sin(t + dy * 0.008 + i) * 33;
      const col = i % 2 === 0 ? dye : weft;
      box(edge, -d * 0.69, -323, d * 1.38, 16, 7);
      c.beginPath();
      c.moveTo(-d * 0.5, -317);
      for (let y = -317; y < 277; y += 8) c.lineTo(-d * 0.5 + b(y) * (y + 317) * 0.0017, y);
      c.lineTo(b(222), 201);
      for (let y = 275; y >= -317; y -= 8) c.lineTo(d * 0.5 + b(y) * (y + 317) * 0.0017, y);
      c.closePath();
      c.fillStyle = gradient(-304, 268, [ink, warp, col, dark, col]);
      c.fill();
      stitch(edge, 4);
      motif(b(-51) * 0.48, -51, d * 0.42, 0.11 * bob);
      for (let j = 0; j < 3; j++)
        star(pearl, (j - 1) * d * 0.26 + 21 * bob, 136, d * 0.077, n, t * 0.37);
      tassel(11 * bob, 209, 95, 0.11 * bob + pull * 0.55, edge);
      end();
    });
  } else if (k === 22) {
    start(X * 0.43, Y * 0.37, 0);
    const panels = W > H ? 6 : 4;
    const wd = min(217, (1.81 * W) / panels);
    for (let j = 0; j < panels; j++) {
      const x = (j - (panels - 1) / 2) * wd;
      const b = (j % 2 === 0 ? 1 : -1) * (0.14 + 0.07 * bob + 0.18 * pull);
      start(x, 0);
      c.transform(1, b, 0, 1, 0, 0);
      box(ink, -wd / 2, -306, wd + 1, 612, 5);
      box(gradient(-289, 288, [warp, weft, ink]), -wd / 2 + 8, -292, wd - 16, 584);
      sewnBorder(0, 0, wd / 2 - 19, 276);
      for (let i = 0; i < 4; i++)
        petal(
          -wd / 2 + 17,
          -212 + i * 119,
          -0.31 + 0.48 * sin(t + i * 0.42 + j),
          wd * 0.69,
          54,
          i % 2 ? edge : dye,
          true,
        );
      motif(0, 174, wd * 0.37, 0, false);
      if (j % 2) box(shadow, -wd / 2, -305, wd, 610);
      end();
    }
    end();
  } else if (k === 23) {
    start(X * 0.63, Y * 0.68, twistNow * 0.37);
    const d = 131;
    for (let j = -2; j <= 2; j++)
      for (let i = -2; i <= 2; i++) {
        start(i * d, j * d);
        if (i === 0 && j === 0) motif(0, 0, 65, twist);
        else square(0, 0, (0.045 + 0.36 * pull) * sin(t + i + j), 64, i + 2 * j + 12);
        end();
      }
    sewnBorder(0, 0, 338, 338);
    end();
  } else {
    // Sample a billowing scarf in material coordinates. Each colored strip has
    // both edges projected separately so the selvedge stays attached to the fold.
    start(X * 0.44, Y * 0.63, twistNow * 0.39);
    const m = 67;
    const vertex = (i: number, j: number): Pair => {
      const s = i / m,
        v = j / 12 - 0.5,
        ph = t + s * 8.79 + v * 0.39;
      const amp = 136 + 66 * pull;
      return [
        (s * 2 - 1) * 351 + v * (57 + 45 * cos(ph)),
        amp * sin(ph) + v * (243 + 62 * cos(ph)) + 35 * sin(s * 13.4 + t * 0.8),
      ];
    };
    for (let j = 0; j < 12; j++) {
      for (let i = 0; i < m; i++) {
        const a = vertex(i, j),
          b = vertex(i + 1, j),
          d = vertex(i + 1, j + 1),
          e = vertex(i, j + 1);
        const col = j === 0 || j === 11 ? edge : j % 4 === 1 ? weft : j % 4 === 2 ? dye : pearl;
        const quad = [...a, ...b, ...d, ...e];
        poly(col, quad);
        stitch(col, 1.3);
        c.save();
        c.globalAlpha = 0.6 * (0.5 + 0.5 * sin((i / m) * 8.79 + t + j * 0.02));
        poly(ink, quad);
        stitch(ink, 1.3);
        c.restore();
        if (j === 0 || j === 11) line(glint, 1, [...a, ...b]);
      }
    }
    each(9, (j) => {
      const [x, y] = vertex(4 + j * 7, 6);
      star(ink, x, y, 23, n, twist);
      star(edge, x, y, 17, n, twist);
    });
    const mid = vertex(33, 6);
    motif(mid[0], mid[1], 57, twist);
    end();
  }
  // Fine singles catch the directional light across the fabric.
  if (k !== 19 && k !== 24) {
    c.save();
    c.globalAlpha = 0.061;
    for (let j = 0; j < 142; j++) {
      const q = H * (j / 71 - 1);
      line(j % 2 ? pearl : ink, 1.3, [-W, q, W, q + twist * 84]);
    }
    c.restore();
  }
  end();
};
