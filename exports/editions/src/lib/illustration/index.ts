import type { Draw } from "../spec";
const { sin, cos, PI, floor, max, min } = Math;
const tau = 2 * PI,
  signs = [-1, 1];
const paths = new Map<string, Path2D>();
const outline = (s: string) => {
  let p = paths.get(s);
  if (!p) {
    p = new Path2D(s);
    paths.set(s, p);
  }
  return p;
};
export const draw: Draw = (c, w, h, project, shot, u, x, y, a) => {
  const { family: f, location: L, design: d, subject: m, colors, style } = project;
  const { frame, act, focus, zoom, pitch } = shot;
  const [ink, paper, red, deep, gold, mint] = colors;
  const scale = min(w, h) / 1000,
    W = w / (scale * 2),
    H = h / (scale * 2);
  const t = (act + u) * tau * pitch,
    breeze = sin(t * 0.64),
    dx = x - 0.5,
    dy = y - 0.5;
  const dark = (style + act * 2 + frame) % 4 < 2;
  const back = dark
    ? style % 2
      ? deep
      : ink
    : [paper, mint, gold, paper, red, mint, paper][style];
  const light = dark ? paper : ink;
  const key = (j: number) => [red, mint, gold, paper, deep][(j + m + L) % 5];
  let seed = shot.seed;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  c.save();
  c.translate(w / 2, h / 2);
  c.scale(scale, scale);
  c.lineCap = "round";
  c.lineJoin = "round";
  const dot = (fill: string, X: number, Y: number, r: number, b = r, angle = 0) => {
    c.fillStyle = fill;
    c.beginPath();
    c.ellipse(X, Y, r, b, angle, 0, tau);
    c.fill();
  };
  const box = (fill: string, X: number, Y: number, V: number, D: number) => {
    c.fillStyle = fill;
    c.fillRect(X, Y, V, D);
  };
  const line = (col: string, r: number, X: number, Y: number, i: number, j: number) => {
    c.strokeStyle = col;
    c.lineWidth = r;
    c.beginPath();
    c.moveTo(X, Y);
    c.lineTo(i, j);
    c.stroke();
  };
  const ring = (col: string, r: number, X: number, Y: number, size: number, b = size) => {
    c.strokeStyle = col;
    c.lineWidth = r;
    c.beginPath();
    c.ellipse(X, Y, size, b, 0, 0, tau);
    c.stroke();
  };
  const path = (fill: string, s: string, stroke = "", width = 1) => {
    const k = outline(s);
    if (fill) {
      c.fillStyle = fill;
      c.fill(k);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(k);
    }
  };
  const poly = (fill: string, ...pts: number[]) => {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let j = 2; j < pts.length; j += 2) c.lineTo(pts[j], pts[j + 1]);
    c.closePath();
    c.fill();
  };
  const at = (X: number, Y: number, z = 1, rot = 0, b = z) => {
    c.save();
    c.translate(X, Y);
    if (rot) c.rotate(rot);
    c.scale(z, b);
  };
  const end = () => c.restore();
  const star = (fill: string, X: number, Y: number, r: number, rot = 0) => {
    at(X, Y, r, rot);
    path(fill, "M0 -1Q.10 -.1 .77 0Q.10 .1 0 1Q-.1 .1 -.77 0Q-.1 -.1 0 -1");
    end();
  };
  const seal = (X: number, Y: number, r: number, b: number, border = ink) => {
    dot(border, X, Y, r);
    dot(gold, X, Y, 0.82 * r);
    dot(red, X, Y, 0.63 * r);
    star(paper, X, Y, r * 0.57, b);
  };
  const fringe = (n: number, r: number, Z: number, size: number, clr: string) => {
    for (let i = 0; i < n; i++) {
      const b = (tau * i) / n + Z;
      dot(clr, r * cos(b), r * sin(b), size, 0.6 * size, b);
    }
  };
  const sprig = (X: number, Y: number, S: number, rot: number, r: number) => {
    at(X, Y, S, rot);
    path("", "M0 0Q-7 -60 0 -110", key(r), 2);
    for (let j = 0; j < 7; j++) {
      const s = j % 2 ? 1 : -1;
      dot(key(r + 1 + (j % 2)), -3 + s * 13, -14 - j * 13, 20 - j * 0.8, 5 + j * 0.42, -0.69 * s);
      line(key(r), 0.9, -3, -7 - j * 13, s * 16 - 3, -17 - j * 13);
    }
    dot(key(r + 2), 0, -112, 5, 10);
    end();
  };
  const eye = (X: number, Y: number, r: number, blink = 1) => {
    at(X, Y, r / 10, 0, (r * blink) / 10);
    dot(ink, 0, 0, 11);
    dot(paper, 0, 0, 9);
    dot(ink, dx * 6, dy * 6, 6);
    dot(paper, dx * 6 + 1.9, dy * 6 - 2.5, 1.85);
    end();
  };
  // Strong silhouettes retain their negative spaces across portrait and widescreen layouts.
  function specimen(v: number, kind: number, variant: number) {
    const primary = [red, gold, mint, red, paper][(m + variant) % 5],
      secondary = [gold, red, deep, mint, red][(m + variant) % 5];
    const flick = sin(v * 2.3),
      slow = sin(v * 0.67);
    if (f === 0) {
      for (const s of signs) {
        at(0, 0, s, 0, 1);
        for (let i = 0; i < 3; i++) {
          const b = i * 38 - 50;
          at(10, b, 0.9, slow * 0.08);
          path("", "M0 0L28 -10L47 18L59 19", ink, 3);
          end();
        }
        path("", "M3 -55Q14 -76 33 -79", ink, 2);
        dot(primary, 33, -79, 3, 5, 0.85);
        at(7, -26, (kind % 2 ? 0.85 : 0.66) + a * 0.22 + flick * 0.055, 0.1 * slow + 0.24 * a, 1);
        if (kind % 3 === 0) {
          path(primary, "M0 -6C72 -45 78 63 5 101Q-3 76 0 -6", ink, 3);
          for (let j = 0; j < 5; j++) line(ink, 0.85, 9 + j * 7, -3, 7 + j * 3, 85 - j * 6);
          for (let j = 0; j < 5; j++) dot(ink, 20 + 9 * cos(j), 9 + j * 14, 6 - j * 0.54);
        } else {
          path(secondary, "M0 23C101 -7 83 95 45 90Q28 88 0 23", ink, 3);
          seal(46, 61, 16, slow);
          path(
            primary,
            kind % 2
              ? "M0 44C12 -47 116 -69 98 -20Q88 29 0 44"
              : "M0 44Q44 -48 118 -39Q101 30 0 44",
            ink,
            3,
          );
          for (let j = 0; j < 10; j++) line(ink, 0.84, 5, 37, 53 + j * 4, -27 + j * j * 0.55);
          for (let j = 0; j < 6; j++) dot(secondary, 36 + j * 9, 17 - j * 6, 3.8);
          seal(68, -8, 13 + d[1] * 7, v * 0.3);
        }
        end();
        end();
      }
      dot(ink, 0, -7, 12, 68);
      dot(deep, 0, -34, 20, 16);
      dot(gold, 0, -45, 8, 2);
      for (let j = 0; j < 9; j++) box(j % 3 ? gold : primary, -6, j * 8 - 10, 12, 4);
      dot(primary, 0, -69, 5);
    } else if (f === 1) {
      for (const s of signs) {
        at(14 * s, 22, 1, 0.13 * flick);
        line(ink, 2, 0, 0, 0, 36);
        line(ink, 2, -6, 36, 10, 36);
        end();
      }
      at(-32, 11, 1, 0.17 * slow);
      for (let j = 0; j < 5; j++) {
        at(0, 0, 1, -0.22 - j * 0.17);
        dot(j % 2 ? deep : ink, -36, 0, 40 + kind, 8);
        box(j % 2 ? red : gold, -63 - kind, -5, 6, 10);
        end();
      }
      end();
      path(primary, "M-68 6Q-24 -62 46 -36C78 34 -6 83 -68 6", ink, 2.1);
      for (let j = 0; j < 6; j++) dot(secondary, 18 + j * 4, 32 - 3 * j, 1.6, 4, 0.4);
      at(35, -29, 1, 0.18 * slow);
      poly(gold, 10, -9, 59 + kind * 2.1, 0, 13, 11);
      line(ink, 1.4, 14, 0, 59 + kind * 2.1, 0);
      dot(secondary, 0, 0, 30, 29);
      dot(ink, 2, -7, 25, 16, -0.1);
      if (kind % 3 === 0) for (let j = 0; j < 5; j++) dot(red, -9 - 4 * j, -23 - j, 13, 3, 0.72);
      eye(11, -9, 8);
      dot(paper, 1, 5, 7, 4);
      end();
      at(2, 5, 1, 0.24 + (0.17 + a * 0.43) * flick + a * 0.9);
      path(deep, "M-69 8Q-29 -41 13 -14C26 9 -19 36 -69 8", ink, 2);
      for (let j = 0; j < 8; j++) {
        dot(j % 2 ? mint : primary, -46 + j * 5, 13 - j * 4, 16, 3.4, -0.08);
      }
      dot(gold, 1, -7, 9, 10);
      end();
    } else if (f === 2) {
      const levels = 3 + (kind % 4),
        r = 29 + kind * 1.5;
      for (const s of signs) {
        const peak = 22 + d[2] * 55;
        box(s > 0 ? ink : deep, s * 45 - 15, 67 - peak, 30, peak);
        poly(secondary, s * 45 - 17, 67 - peak, s * 45, 34 - peak, s * 45 + 17, 67 - peak);
        for (let i = 0; i < 3; i++) box(gold, s * 45 - 3, 70 - peak + 8 * i, 6, 4);
      }
      box(primary, -r, -43, r * 2, 119);
      box(deep, -r, -43, r * 0.34, 119);
      for (let j = 0; j < levels; j++) {
        const py = (j * 78) / levels - 29;
        box(ink, -r - 3, py, r * 2 + 6, 3.6);
        for (let i = 0; i < 4; i++) {
          const X = -r * 0.66 + 0.46 * r * i;
          box(ink, X - 3, py + 6, 6, 8);
          c.globalAlpha = 0.27 + 0.73 * max(a, 0.5 + 0.5 * sin(v + j + i * 2));
          box(paper, X - 2 - a * 2, py + 6 - a, 4 + 4 * a, 7 + 2 * a);
          c.globalAlpha = 1;
        }
      }
      dot(ink, 0, 61, 10);
      box(ink, -10, 60, 20, 16);
      line(gold, 1, 0, 51, 0, 76);
      if (kind % 3 === 0) dot(secondary, 0, -43, r + 3, 27);
      else poly(secondary, -r - 6, -43, 0, -85, r + 6, -43);
      box(ink, -r - 7, -45, 2 * r + 14, 6);
      dot(ink, 0, -33, 15);
      dot(paper, 0, -33, 12);
      if (a > 0) {
        c.save();
        c.globalAlpha = a;
        dot(gold, 0, -33, 12);
        dot(paper, 0, -33, 8);
        for (let j = 0; j < 8; j++) {
          const q = (j * tau) / 8 + v * 0.15;
          star(gold, 26 * cos(q), 26 * sin(q) - 33, 7 + a * 2, q);
        }
        box(gold, -8, 60, 16, 15);
        dot(gold, 0, 60, 8);
        for (const s of signs) {
          dot(gold, s * 45, 53, 7);
          box(gold, s * 45 - 7, 53, 14, 20);
          star(paper, s * 45, 54, 7, v * 0.15);
        }
        c.restore();
      }
      line(ink, 2, 0, -33, 0, -41);
      line(ink, 1.7, 0, -33, 9 * sin(v), -33 + 9 * cos(v));
      line(ink, 2, 0, -70, 0, -97);
      poly(red, 0, -96, 20, -91 + slow * 3, 0, -86);
      box(ink, -67, 75, 134, 6);
    } else if (f === 3) {
      const tall = kind % 3;
      at(0, 0, 1, 0.045 * slow);
      path(ink, "M-84 30L89 22L50 54L-57 54Z");
      path(red, "M-68 45L64 41L53 51L-59 51Z");
      line(gold, 2, -85, 29, 95, 21);
      for (let i = 0; i < 10; i++) dot(paper, i * 13 - 59, 35 - i * 0.46, 1.9);
      for (let j = 0; j < 2 + tall; j++) {
        const X = -27 + (j * 99) / (2 + tall),
          py = -89 + (30 * j) / (1 + tall);
        at(X, 22, 1.14 / (1 + tall * 0.27), 0, 1 - j * 0.12);
        line(ink, 2, 0, 2, 0, py - 9);
        poly(red, 0, py - 8, 28, py - 2 + 3 * flick, 0, py + 1);
        at(0, 0, 1 + a * 0.15 + slow * 0.054, 0, 1);
        path(j % 2 ? secondary : paper, "M2 -83Q42 -51 43 -5L3 -3Q16 -43 2 -83", ink, 1.4);
        if (j === 0) path(primary, "M-2 -80L-45 -2Q-15 -10 -3 -4Z", ink, 1);
        for (let i = 0; i < 5; i++) line(deep, 0.84, 10, -19 - i * 10, 39 - i * 4, -20 - i * 10);
        end();
        end();
      }
      end();
      for (let j = 0; j < 5; j++) {
        const r = 40 + 30 * sin(56 * j);
        line(j % 2 ? paper : mint, 2.3, -r + slow * 16, j * 6 + 57, r + slow * 12, j * 6 + 57);
      }
    } else if (f === 4) {
      path("", "M3 87Q-13 19 0 -22", deep, 5);
      for (const s of signs) {
        at(-3, s * 15 + 40, s, 0.33 * slow, 1);
        path(deep, "M0 8Q15 -34 56 -26Q38 10 0 8");
        line(mint, 1.4, 0, 6, 50, -23);
        end();
      }
      at(0, -22, 1 + t * 0.0001, slow * 0.15);
      const count = 5 + kind;
      for (let k = 0; k < count; k++) {
        const b = (k * tau) / count;
        at(0, 0, 1, b);
        dot(ink, 0, -37, 12 + d[4] * 13, 25 + flick * 3 + a * 8);
        dot(primary, 0, -37, 11 + d[4] * 13, 24 + flick * 3 + a * 8);
        path(secondary, "M0 -59Q-8 -25 0 -8Q8 -25 0 -59");
        line(ink, 0.9, 0, -14, 0, -39);
        end();
      }
      dot(gold, 0, 0, 25);
      dot(ink, 0, 0, 17);
      fringe(16, 19, v * 0.18, 2.6, ink);
      for (let j = 0; j < 21; j++)
        dot(gold, 3.2 * Math.sqrt(j) * cos(j * 2.4), 3.2 * Math.sqrt(j) * sin(j * 2.4), 1.2);
      end();
    } else if (f === 5) {
      const shade = kind === 2 ? mint : kind === 5 ? gold : kind === 1 ? deep : primary;
      const wide = kind === 1 || kind === 8 || kind === 5;
      for (const s of signs) {
        at(46 * s, -35, s, 0.069 * slow, 1);
        if (wide) {
          dot(ink, 0, -8, 25);
          dot(secondary, 0, -8, 18);
        } else if (kind === 9 || kind === 7) {
          path("", "M0 14Q37 -38 31 -60M16 -16Q2 -33 6 -47M24 -32Q46 -27 49 -51", ink, 6);
          dot(shade, 5, 5, 28, 14, -0.42);
        } else {
          at(0, 0, 1, 0.16 * flick, kind === 2 ? 1.55 : 0.85);
          path(shade, "M-24 -1Q10 -64 20 -58Q29 -51 10 27Z", ink, 2.8);
          poly(secondary, -10, 7, 16, -48, 9, 13);
          end();
        }
        end();
      }
      path(
        shade,
        "M0 -56Q58 -58 69 -2L84 16Q51 27 0 69Q-46 32 -84 16L-69 -2Q-58 -58 0 -56Z",
        ink,
        3,
      );
      for (const s of signs) {
        at(0, 0, s, 0, 1);
        path(paper, "M0 52Q1 4 47 14L73 17Q39 31 0 63Z");
        if (kind === 6 || kind === 5) dot(deep, 31, 1, 28, 17, -0.28);
        eye(27, 1, 14, max(0.09, 1 - 0.85 * a - max(0, flick - 0.9) * 9));
        for (let i = 0; i < 3; i++) line(ink, 1.4, 29, 24, 81, 18 + 10 * i);
        for (let i = 0; i < 5; i++) dot(ink, 16 + 5 * i, -23 - 6 * sin(i * 0.75), 3, 6, 0.3);
        end();
      }
      path(ink, "M-13 30L13 30Q0 58 -13 30");
      seal(0, -34, 10, 0.36 * slow);
      path("", "M-9 48Q0 55 9 48", ink, 1.6);
    } else if (f === 6) {
      const bulge = [1, 1.6, 1, 0.8, 1.1, 0.98, 0.46, 1.77, 1, 0.78][kind];
      at(-41, 0, 1, flick * 0.26, 1 + a * 0.42);
      path(secondary, "M0 0Q-32 -24 -58 -31L-43 0L-58 32Q-32 24 0 0", ink, 2);
      for (let j = 0; j < 7; j++) line(ink, 0.95, -8, 0, -45, 7 * j - 21);
      end();
      at(0, 0, 1, 0, bulge);
      poly(secondary, -38, -24, -7, -51 - a * 8, 30, -21);
      poly(secondary, -36, 24, -19, 42, 9, 24);
      path(primary, "M-60 0Q16 -74 79 -2Q26 66 -60 0", ink, 2);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 7; i++)
          dot((i + j) % 3 === 0 ? gold : secondary, i * 9 - 29, 10 * j - 14 + (i % 2) * 3, 3.6, 4);
      path(secondary, "M38 -29Q6 0 38 23Q62 15 79 -2Q59 -22 38 -29");
      eye(51, -5, 8);
      path("", "M62 3Q65 8 75 1", ink, 1.4);
      end();
      at(21, 8, 1, -0.18 + flick * 0.31);
      path(deep, "M0 0Q-18 36 -39 31Q-33 0 0 0", ink, 1.4);
      line(paper, 1, -4, 3, -35, 27);
      end();
    } else if (f === 7) {
      const size = kind % 3,
        width = 36 + 3 * (kind % 6);
      const shape = [
        "M-13 -42Q-14 -24 -45 -12Q-65 5 -46 58Q-44 69 0 69Q44 69 46 58Q65 5 45 -12Q14 -24 13 -42Z",
        "M-13 -42L-13 -35L-45 -24L-45 65Q0 72 45 65L45 -24L13 -35L13 -42Z",
        "M-13 -42Q-8 -22 -48 16Q-62 35 -32 67L32 67Q62 35 48 16Q8 -22 13 -42Z",
      ][size];
      at(0, 0, width / 42, 0, 1);
      path(mint, shape, ink, 3);
      c.save();
      c.clip(outline(shape));
      at(0, 7 - 15 * d[6], 1, flick * 0.08);
      box(primary, -70, 0, 140, 95);
      line(paper, 2, -63, 0, 64, 0);
      end();
      for (let j = 0; j < 14; j++)
        dot(paper, 32 * sin(j * 54), 60 - ((u * 35 + j * 19) % 53), 0.7 + (j % 3) * 0.6);
      box(paper, -42, -32, 3, 89);
      box(paper, 32, -20, 1.5, 78);
      end();
      box(ink, -18, -54, 36, 13);
      box(gold, -17, -51, 34, 6);
      at(0, -62 - a * 30 + flick * 2, 1, a * 0.36);
      dot(secondary, 0, -5, 20, 17);
      ring(ink, 2, 0, -5, 20, 17);
      star(paper, -6, -8, 7);
      end();
      seal(0, 21, 25, slow * 0.35);
      for (let j = 0; j < 4; j++) box(gold, -13 + 7 * j, 52, 4, 3);
      end();
      for (let j = 0; j < 7; j++)
        star(paper, 32 * sin(j + v), -50 - ((u * 48 + j * 11) % 48), (a + 0.1) * 5);
    } else if (f === 8) {
      for (const s of signs) {
        line(ink, 1.7, s * 24, 19, s * 11, 66);
        line(ink, 1.7, s * 11, 25, 0, 66);
        poly(red, s * 24, 26, s * 37, 31, s * 20, 35);
      }
      dot(red, 0, 52, 4.8, 5 + flick * 2 + a * 6);
      dot(gold, 0, 51, 2.94, 4 + flick * 2 + a * 4);
      poly(deep, -14, 64, 14, 64, 9, 82, -9, 82);
      box(gold, -14, 65, 28, 4);
      for (let j = 0; j < 4; j++) line(gold, 0.78, j * 6 - 9, 65, j * 5 - 7.5, 80);
      at(0, 0, 1 + d[9] * 0.29, 0, 1);
      const bulb = "M0 -85C-72 -85 -60 -9 -21 24H21C60 -9 72 -85 0 -85Z";
      path(primary, bulb, ink, 2.7);
      for (let j = 0; j < 5; j++) {
        at(0, 0, 1 - j * 0.2, 0, 1);
        path(j % 2 ? secondary : primary, bulb, ink, 1.4);
        end();
      }
      path(gold, "M-47 -30Q0 -11 47 -30L44 -20Q0 -4 -44 -20Z", ink, 1);
      for (let j = 0; j < 7; j++) dot(red, -37 + 12 * j, -21 + 5 * sin(j * 0.51), 2);
      box(ink, -21, 23, 42, 8);
      line(gold, 2, -20, 26, 19, 26);
      end();
      if (kind % 2) seal(0, -37, 14, v * 0.2);
    } else {
      at(0, 0, 1.03, v * 0.12 + a);
      const N = 12 + 2 * kind;
      for (let j = 0; j < N; j++) {
        at(0, 0, 1, (j * tau) / N);
        box(gold, -5, -90, 10, 20);
        end();
      }
      dot(ink, 0, 0, 82);
      ring(gold, 5, 0, 0, 80);
      ring(mint, 1.25, 0, 0, 74);
      for (let j = 0; j < 60; j++) {
        at(0, 0, 1, (j * tau) / 60);
        line(j % 5 ? paper : gold, j % 5 ? 1 : 2.6, 0, -70, 0, j % 5 ? -67 : -60);
        end();
      }
      ring(secondary, 2, 0, 0, 54);
      fringe(10, 45, -v * 0.21, 5, gold);
      for (let i = 0; i < 5; i++) {
        at(0, 0, 1, i * 1.2566 - v * 0.21);
        ring(secondary, 1, 0, -31, 21);
        dot(mint, 12 * sin(v * 1.37), -31 + 12 * cos(v * 1.37), 4);
        end();
      }
      at(0, 0, 1, v * 0.39 + a * 2);
      poly(red, -4, 6, 0, -69, 4, 6);
      poly(paper, -44, -12, 0, 4, 4, -4);
      seal(0, 0, 11, 0);
      end();
      end();
    }
  }

  const horizontal = W > H * 1.1;
  const sweep = (i: number, n: number, X: number) => -X + (2 * X * i) / n;
  const move = (p: number) => p - floor(p);
  // Place-specific scenery. Individual layers have different travel distances.
  box(back, -W, -H, W * 2, H * 2);
  const band = (level: number, height: number, rate: number, color: string, off: number) => {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(-W, H);
    for (let j = 0; j <= 80; j++) {
      const X = sweep(j, 80, W);
      const q = X * 0.01 * rate + off;
      c.lineTo(X, level + height * (sin(q) + sin(q * 1.73) * 0.47 + 0.13 * sin(5 * q)));
    }
    c.lineTo(W, H);
    c.fill();
  };
  const X = focus * (0.16 + d[4] * 0.49) * W + dx * 64,
    Y = H * (-0.48 + 0.16 * sin(0.55 * t)) + dy * 39;
  const circleColor = back === red ? gold : dark ? gold : red;
  if (L === 1 || L === 8 || L === 16 || L === 23) {
    dot(circleColor, X, Y, 155 + d[3] * 124);
    for (let i = 0; i < 5; i++)
      ring(light, 1.45, X, Y, 170 + d[3] * 124 + i * 11 + 8 * sin(t - i * 0.4));
  } else if (L === 6 || L === 19 || L === 12) {
    for (let j = 0; j < 11; j++) {
      const px = sweep(j, 10, W);
      const ceil = H * (-0.27 + 0.14 * sin(j * 0.73 + t * 0.27));
      const col = j % 2 === 0 ? (dark ? ink : deep) : mint;
      dot(col, px, ceil, 0.108 * W);
      box(col, px - 0.108 * W, ceil, 0.216 * W, H - ceil);
      dot(back, px, ceil + 43, 0.067 * W);
      box(back, px - 0.067 * W, ceil + 43, 0.134 * W, H - ceil);
    }
  } else if (L === 0 || L === 7 || L === 15 || L === 20 || L === 22) {
    for (let j = 0; j < 19; j++) {
      const px = sweep(j, 18, W);
      sprig(px, H, 2 + rand() * (H / 100), 0.13 * (sin(7 * j) + breeze), j);
      if (L === 20 || L === 22 || L === 7)
        seal(px, 0.54 * H * sin(19 * j + t * 0.18), 22 + rand() * 22, t + 2 * j);
    }
  } else if (L === 4 || L === 10 || L === 5) {
    for (let j = 0; j < 22; j++) {
      const px = sweep(j, 21, W);
      const y0 = H * (rand() * 0.79 - 0.5);
      const color = j % 3 ? deep : ink;
      const wid = W / 10;
      box(color, px, y0, wid, H - y0);
      poly(
        color,
        px - wid * 0.07,
        y0 + 1,
        px + wid * 0.5,
        y0 - rand() * 122,
        px + wid * 1.07,
        y0 + 1,
      );
      for (let k = 0; k < 12; k++) {
        if (rand() < 0.27) continue;
        c.globalAlpha = 0.55 + 0.43 * sin(j + vtime() + k);
        box(
          j % 2 ? gold : paper,
          px + 0.18 * wid + 0.38 * wid * (k % 2),
          y0 + 9 + floor(k * 0.5) * 21,
          wid * 0.18,
          12,
        );
        c.globalAlpha = 1;
      }
    }
  } else if (L === 17 || L === 24) {
    for (let j = 0; j < 13; j++) {
      const px = sweep(j, 12, W);
      at(px, 0, 1, 0.22 * sin(0.4 * t));
      ring(light, 1.2, 0, 0, 94, H * 0.85);
      const b = t * 0.3 + j;
      dot(circleColor, 94 * cos(b), H * 0.85 * sin(b), 6 + 4 * (j % 3));
      end();
    }
  } else if (L === 11 || L === 21) {
    for (let i = 0; i < 156; i++) {
      const px = W * (rand() * 2.6 - 1.3);
      const py = H * (2 * move(rand() + u * (0.5 + rand() * 1.4)) - 1);
      line(i % 4 ? mint : gold, (i % 3) + 1, px, py, px - 14, py + 46);
      if (L === 21) poly(paper, px, py, px + 8, py + 7, px, py + 18, px - 7, py + 7);
    }
  } else {
    for (let i = 0; i < 5; i++) {
      const y0 = H * (-0.5 + i * 0.26);
      if (L === 3 || L === 13 || L === 18) {
        const b = 0.12 * W * sin(0.22 * t + i);
        for (let j = -1; j < 10; j++) {
          const px = sweep(j, 8, W) + b,
            py = y0 - 145 * rand();
          poly(key(i), px - 0.34 * W, y0 + 270, px, py, px + 0.3 * W, y0 + 270);
          poly(j % 2 ? gold : mint, px - 0.06 * W, py + 50, px, py, px + 0.05 * W, py + 50);
        }
      } else band(y0, 42 + i * 8, 0.5 + 0.04 * i, key(i), t * 0.14 + i * 0.34);
    }
  }
  function vtime() {
    return t * 0.36;
  }
  // One location motif per destination: snowfall, rain, seed heads, star points or dust.
  for (let j = 0; j < 66; j++) {
    const speed = 0.02 + rand() * 0.17;
    const i = (move(rand() + u * speed * focus) * 2 - 1) * W;
    const k = (move(rand() + u * speed * ((L % 3) - 1)) * 2 - 1) * H;
    const R = 1 + rand() * 4;
    if ((L === 8 || L === 24 || L === 17 || j % 5 === 0) && f !== 6)
      star(j % 3 ? paper : gold, i, k, R * (2.6 + sin(t + j)), 0.15 * slowWave(j));
    else if (f === 6) ring(j % 2 ? paper : mint, 1.35, i, k, R * 2.1);
    else dot(j % 4 ? paper : gold, i, k, L === 9 ? 2 * R : R);
  }
  function slowWave(z: number) {
    return sin(t * 0.27 + z);
  }
  // Midground, illuminated by focal type rather than a fixed backdrop.
  const drift = sin(0.5 * t + d[3]) * 24,
    angle = focus * (0.18 + dx * 0.33);
  const tint = back === paper ? ink : paper;
  function paperCut(X: number, Y: number, r: number, fill: string, style: number) {
    at(X, Y, r / 200);
    if (style === 1) {
      dot(fill, 0, -90, 185);
      box(fill, -185, -90, 370, 315);
      box(ink, -185, 189, 370, 14);
    } else if (style === 2) {
      for (let j = 0; j < 16; j++)
        dot(fill, 170 * sin((j * tau) / 16), 170 * cos((j * tau) / 16), 50);
      dot(fill, 0, 0, 168);
      ring(tint, 1.35, 0, 0, 175);
    } else if (style === 3) {
      at(0, 0, 1, 0.7854);
      box(fill, -169, -169, 338, 338);
      end();
    } else if (style === 4) {
      for (let j = 0; j < 19; j++) {
        const b = -203 + j * 22;
        box(fill, -210 + 22 * sin(t * 0.26 + j * 0.39), b, 420, 20);
      }
    } else {
      dot(fill, 0, 0, 200);
      ring(tint, 1.77, 0, 0, 206);
      ring(tint, 0.78, 0, 0, 212);
    }
    end();
  }
  function actor(px: number, py: number, z: number, index: number, turn = 0) {
    const v = t + index * 1.49;
    const k = (m + index) % 10;
    const S = z * zoom * (1 + 0.023 * sin(t + index));
    const side = f === 1 || f === 6 || f === 3 ? focus : 1;
    const bob = (f === 2 || f === 4 || f === 9 ? 0 : sin(v) * 5) * (1 + a);
    const flex = [0.12, 0.13, 0, 0.07, 0.054, 0.082, 0.15, 0.021, 0.07, 0.04][f];
    const ang = turn + flex * sin(v * 0.74) + dx * 0.13;
    const X = px + dx * 40 + S * (f === 6 || f === 8 ? 8 * cos(v) : 0);
    const Y = py + dy * 42 + S * (bob - (f === 1 ? a * 23 : 0));
    // Printing a second inky silhouette outside the key line gives the cutout depth.
    if (f === 5 || f === 9 || f === 7 || f === 0) {
      c.save();
      c.globalAlpha = 0.17;
      dot(ink, X + 6, Y + S * 81, S * (f === 7 ? 45 : 65), 6 * S);
      c.restore();
    }
    at(X, Y, S * side, ang, S);
    specimen(v, k, index);
    end();
  }
  const frameColor = style % 3 === 0 && back !== gold ? gold : dark ? mint : paper;
  const horizontalStep = horizontal ? W / 500 : 1;
  // The same weather follows the subject across all five changes of scale.
  const direction = L % 2 === 0 ? 1 : -1;
  if (f === 6 || f === 3) {
    const wave = H * (frame === 0 ? 0.58 : 0.76);
    for (let i = 0; i < 5; i++) {
      band(wave + 57 * i, 13, 1.12, key(i + 1), direction * t * 0.69 + 0.47 * i);
      for (let k = 0; k < 12; k++) {
        const pos = (move(0.136 * k + u * 0.19 * direction) * 2 - 1) * W;
        line(key(i + 2), 2.8, pos, wave + i * 57 + 15, pos + 25 + 30 * rand(), wave + i * 57 + 15);
      }
    }
  } else if (f === 8 || f === 1) {
    for (let j = 0; j < 5; j++) {
      const px = W * (2 * move(j * 0.41 + u * 0.21 * direction) - 1);
      const py = H * (1.32 * rand() - 0.9);
      at(px, py, 0.82 + rand() * 1.15);
      path(paper, "M-91 1Q-80 -28 -40 -23C-25 -70 31 -53 39 -19Q88 -25 90 1Z");
      line(mint, 2, -46, 8, 60, 8);
      line(mint, 2, -30, 17, 34, 17);
      end();
    }
  } else if (f === 9 || f === 7) {
    const span = 0.6 + 0.08 * sin(t * 0.62);
    for (let i = 0; i < 12; i++) {
      const b = (tau * i) / 12 + 0.14 * t;
      const px = W * span * cos(b),
        py = H * span * sin(b);
      ring(light, 1.7, px, py, 31 + i * 2);
      ring(light, 1.3, px, py, 28 + i * 2);
      star(circleColor, px, py, 15 + 8 * sin(t + i), b);
    }
  } else if (f === 2) {
    for (let j = 0; j < 12; j++) {
      const px = W * (2 * move(j * 0.118 + u * 0.23 * direction) - 1);
      const py = H * (-0.61 + 0.17 * sin(j + t * 0.54));
      at(px, py, 0.57 + rand() * 0.6, 0, 1 + 0.64 * sin(j + t * 5));
      path("", "M-20 -9Q-4 -8 0 4Q4 -8 20 -9", light, 2.8);
      end();
    }
  } else if (f === 4 || f === 0) {
    for (let j = 0; j < 31; j++) {
      const px = W * (2 * move(j * 0.191 + u * 0.17 * direction) - 1);
      const py = H * (2 * move(rand() - 0.19 * u) - 1);
      dot(key(j), px, py, 6, 18, 0.72 * sin(j + t) + 0.58);
    }
  }

  switch (frame) {
    case 0: {
      const z = 3.45 + 0.39 * d[0] + 0.13 * breeze;
      if (style !== 5) paperCut(0, 0, 358, frameColor, (m + L + f) % 4);
      for (const side of signs) {
        for (let j = 0; j < 4; j++) {
          sprig(
            side * min(450 * horizontalStep, W * 0.83),
            H * 0.42 - j * H * 0.29,
            1.6 + d[6],
            -side * 0.4 + sin(t + j) * 0.19,
            j + f,
          );
        }
      }
      actor(0, drift, z, 0);
      break;
    }
    case 1: {
      const X = -focus * (horizontal ? W * 0.235 : 0);
      const Y = horizontal ? 0 : -H * 0.19;
      paperCut(-X * 0.65, -Y * 0.65, 340, circleColor, style % 4);
      if (horizontal) {
        for (let j = 0; j < 5; j++)
          sprig(-X * 2.3, H * 0.81, 3 + j * 0.58, 0.16 * j - 0.41 + sin(t + j) * 0.15, j);
      }
      if (f === 3 || f === 6) {
        for (let j = 0; j < 5; j++) band(H * 0.38 + 59 * j, 18, 0.85, key(j), t + j);
      }
      const S = (f === 5 && m === 2 ? 3.5 : 4.28) + sin(t * 0.55) * 0.34;
      actor(X + focus * 150 * (u - 0.5), Y, S, 0, f === 0 ? 0.26 * focus : (d[7] - 0.5) * 0.45);
      break;
    }
    case 2: {
      const n = 5 + 2 * (m % 2);
      for (let j = 0; j < n; j++) {
        const X = 2 * ((j + 0.5) / n - 0.5);
        const phase = j * 0.8 + vtime() * 1.9;
        const jet = j === floor(n / 2);
        const base = 100 * sin(phase) + 110 * X * (2 * d[8] - 1);
        const px = horizontal ? W * X + drift : base;
        const py = horizontal ? base : H * X + drift;
        line(tint, 1.3, px, py, px, horizontal ? -H : H);
        const S = min(1.65, ((horizontal ? W : H) / n) * 0.0102);
        if (jet) paperCut(px, py, S * 130, frameColor, L % 5);
        actor(px, py, jet ? S * 1.16 : S * 0.83, jet ? 0 : j + 1, 0.04 * sin(phase));
      }
      break;
    }
    case 3: {
      const Y = sin(vtime()) * 129;
      const radius = horizontal ? min(W * 0.5, 430) : min(H * 0.48, 420);
      ring(tint, 1.7, 0, 0, radius + 72);
      for (const s of signs) {
        const X = horizontal ? radius * s : Y * s;
        const py = horizontal ? Y * s : radius * s;
        if (style % 2 === 1) paperCut(X, py, 260, s > 0 ? deep : mint, (m + 2) % 4);
        actor(X, py, 2.7 + sin(t + s) * 0.095, s > 0 ? 0 : 3, s * angle);
      }
      seal(0, 0, 35, slowWave(0));
      break;
    }
    case 4: {
      const n = 3 + 2 * (m % 2),
        nx = horizontal ? n : 3,
        ny = horizontal ? 3 : n;
      const rw = (2 * W) / nx,
        rh = (2 * H) / ny;
      for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++) {
          const mid = i === floor(nx / 2) && j === floor(ny / 2);
          const px = -W + rw * (i + 0.5);
          const py = -H + rh * (j + 0.5);
          const b = j * nx + i;
          if (!mid && b % 2 === 0) {
            const R = 0.38 * min(rw, rh);
            if (style % 2) paperCut(px, py, R, key(b), b % 4);
            at(px, py);
            fringe(12, 0.78 * R, t * 0.28, R * 0.14, tint);
            seal(0, 0, 0.56 * R, vtime() + b);
            end();
          } else {
            box(
              mid ? frameColor : key(b),
              px - rw * 0.486,
              py - rh * 0.484,
              rw * 0.972,
              rh * 0.968,
            );
            actor(px, py, 0.0042 * min(rw, rh), mid ? 0 : b, 0.085 * sin(b + t));
          }
        }
      break;
    }
    case 5: {
      const N = 7 + (m % 4);
      const rx = W * 0.79,
        ry = H * 0.73;
      paperCut(0, 0, 266 + 12 * sin(t), frameColor, style % 4);
      for (let j = 0; j < N; j++) {
        const b = (tau * j) / N + t * 0.19;
        const px = rx * cos(b),
          py = ry * sin(b);
        if (j % 2) seal(px, py, 24 + d[4] * 22, b);
        else actor(px, py, 0.81, j + 1, b + 0.5 * PI);
      }
      actor(0, 0, 2.85 + 0.13 * breeze, 0);
      break;
    }
  }
  if ((L + frame) % 3 === 1) {
    c.strokeStyle = light;
    c.lineWidth = 2;
    c.strokeRect(-W + 18, -H + 18, 2 * W - 36, 2 * H - 36);
    for (const s of signs) for (const k of signs) seal(s * (W - 18), k * (H - 18), 12, t);
  }
  // Fine paper tooth, independent of time for stable animation.
  c.globalAlpha = 0.14;
  for (let j = 0; j < 400; j++)
    box(j % 2 ? ink : paper, (rand() * 2 - 1) * W, (rand() * 2 - 1) * H, rand() * 6 + 1, 1.36);
  c.restore();
};
