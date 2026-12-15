const { PI, cos, sin } = Math;
const tau = 2 * PI;
const paths = new Map<string, Path2D>();
export function tools(c: CanvasRenderingContext2D) {
  const disc = (f: string, x: number, y: number, r: number, b = r, a = 0) => {
    c.beginPath();
    c.ellipse(x, y, r, b, a, 0, tau);
    c.fillStyle = f;
    c.fill();
  };
  const rect = (f: string, x: number, y: number, w: number, h: number) => {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
  };
  const stroke = (f: string, n: number, x: number, y: number, u: number, v: number) => {
    c.strokeStyle = f;
    c.lineWidth = n;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  };
  const line = (f: string, n: number, xy: number[]) => {
    c.strokeStyle = f;
    c.lineWidth = n;
    c.beginPath();
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
    c.stroke();
  };
  const poly = (f: string, xy: number[]) => {
    c.fillStyle = f;
    c.beginPath();
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
    c.fill();
  };
  const path = (f: string, d: string, ink = "", n = 0) => {
    let p = paths.get(d);
    if (!p) {
      p = new Path2D(d);
      paths.set(d, p);
    }
    if (f) {
      c.fillStyle = f;
      c.fill(p);
    }
    if (ink) {
      c.strokeStyle = ink;
      c.lineWidth = n;
      c.stroke(p);
    }
  };
  const ring = (f: string, n: number, x: number, y: number, r: number) => {
    c.strokeStyle = f;
    c.lineWidth = n;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.stroke();
  };
  const star = (f: string, x: number, y: number, r: number, tips = 4, angle = 0, inner = 0.31) => {
    c.beginPath();
    c.fillStyle = f;
    for (let i = 0; i < 2 * tips; i++) {
      const a = (i * PI) / tips + angle,
        l = i % 2 ? r * inner : r;
      c.lineTo(x + l * cos(a), y + l * sin(a));
    }
    c.fill();
  };
  const glow = (f: string, x: number, y: number, r: number) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, f + "a0");
    g.addColorStop(0.45, f + "35");
    g.addColorStop(1, f + "00");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const tint = (f: string, b: string, x: number, y: number, X: number, Y: number) => {
    const g = c.createLinearGradient(x, y, X, Y);
    g.addColorStop(0, f);
    g.addColorStop(1, b);
    c.fillStyle = g;
  };
  const node = (x: number, y: number, a = 0, s = 1, v = s) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, v);
  };
  return { c, disc, rect, stroke, line, poly, path, ring, star, glow, tint, node };
}
export type Tools = ReturnType<typeof tools>;
export function scenery(
  to: Tools,
  W: number,
  H: number,
  stage: number,
  site: number,
  colors: string[],
  t: number,
  aim: number,
  lift: number,
  rand: (i: number) => number,
  offset: number,
) {
  const { c, disc, rect, stroke, line, poly, path, star, glow, tint, node } = to;
  const [ink, shade, cloth, sky, gold, jade, white] = colors;
  const day = [1, 2, 3, 5, 6, 8, 10, 12, 14, 16, 17, 18, 20, 21].includes(site);
  tint(day ? cloth : ink, day ? sky : cloth, 0, -H, 0, stage);
  c.fillRect(-W, -H, W * 2, H * 2);
  const sunX = (0.22 * sin(offset) + aim * 0.13) * W,
    sunY = stage - H * 0.82 - lift * 32;
  const lit = day ? white : gold;
  const floor = stage;
  node(0, 0);
  c.beginPath();
  c.rect(-W, -H, 2 * W, H + stage);
  c.clip();
  c.translate(aim * 31 + sin(0.46 * t) * 12, lift * 9);
  if ([2, 3, 5, 7, 10, 11, 15, 19, 20, 22].includes(site)) {
    glow(lit, sunX, sunY, 330);
    disc(lit, sunX, sunY, 139);
    if (site === 7 || site === 22) disc(shade, sunX + 35, sunY - 30, 124);
    for (let i = 0; i < 28; i++) {
      star(
        white + "c0",
        (2 * rand(i) - 1) * W,
        -H + rand(32 + i) * (stage + H),
        2 + 4 * rand(i + 65),
        4,
        0.4 * t + i,
      );
    }
  }
  // Each setting is an independently hinged flat or revolving cutout.
  switch (site) {
    case 0:
    case 14:
    case 24: {
      for (let j = -3; j <= 3; j++) {
        const x = j * 295,
          rise = stage - 300 - Math.abs(j) * 49;
        rect(shade, x - 147, -H - 90, 294, H + rise + 220);
        c.fillStyle = j % 2 ? sky : cloth;
        c.beginPath();
        c.arc(x, rise, 129, PI, tau);
        c.lineTo(x + 129, stage + 32);
        c.lineTo(x - 129, stage + 32);
        c.fill();
        c.beginPath();
        c.arc(x, rise, 136, PI, tau);
        c.strokeStyle = gold;
        c.lineWidth = 3;
        c.stroke();
        stroke(gold, 4, x - 130, rise, x - 130, stage);
        if (site === 14) {
          poly(white + "66", [
            x - 126,
            rise + 121,
            x + 102,
            rise - 79,
            x + 127,
            rise - 30,
            x - 126,
            rise + 190,
          ]);
          rect(jade, x - 112, rise + 145, 224, 9);
          for (let n = -1; n <= 1; n++) star(white, x + n * 74, rise - 6, 14 + 8 * sin(t + j + n));
        }
        if (site === 24) {
          for (let i = -1; i <= 1; i++) {
            disc(ink, x + 72 * i, rise + 98, 23);
            disc(ink, x + 72 * i, rise + 157, 39, 53);
            disc(gold, x + 72 * i, rise + 162, 12);
          }
        }
        star(gold, x, rise - 166, 20, 6, t * 0.22);
      }
      for (let j = 0; j < 5; j++) {
        const l = W - j * (site === 0 ? 105 : 16);
        rect(j % 2 ? ink : shade, -l - 72, stage - 120 + j * 27, 2 * l + 144, 28);
        rect(gold, -l - 72, stage - 120 + j * 27, 2 * l + 144, 3);
      }
      break;
    }
    case 1:
    case 8:
    case 17: {
      for (let k = 0; k < 18; k++) {
        const x = -W - 80 + (2 * (W + 80) * k) / 17,
          b = rand(k + 60);
        const end = site === 1 ? -H + (H + stage) * (0.18 + 0.68 * b) : stage + 35;
        c.beginPath();
        c.moveTo(x, -H - 80);
        c.bezierCurveTo(x + 75, -H * 0.6, x - 108, -90, x, end);
        c.strokeStyle = shade;
        c.lineWidth = site === 1 ? 4 : 19;
        c.stroke();
        for (let j = 0; j < 6; j++) {
          const h = end - ((end + H) * j) / 6,
            X = x + sin(t * 0.63 + k) * 14;
          node(X, h, sin(k + j + t * 0.4) * 0.3, 1.05 - (0.39 * j) / 6);
          if (site === 17) {
            for (let i = 0; i < 9; i++) {
              c.rotate(tau / 9);
              disc((j + k) % 2 ? jade : cloth, 0, -29, 14, 34);
            }
            disc(gold, 0, 0, 16);
          } else {
            disc(j % 2 ? ink : shade, 28, -18, 45, 14, -0.5);
            disc(cloth, -28, -17, 40, 18, 0.45);
            if (site === 8) {
              disc(gold, -13, 18, 24, 30, -0.2);
              disc(white, -21, 6, 4, 8, 0.3);
            }
          }
          c.restore();
        }
      }
      break;
    }
    case 2:
    case 6:
    case 21: {
      for (let i = 0; i < 7; i++) {
        const y = stage - 290 + i * 49;
        if (site === 2 && i === 1) {
          for (let j = -2; j <= 2; j++) {
            node(j * 344 + 50 * sin(t * 0.52 + j), y + 14 * sin(j + t), 0.11 * sin(t + j));
            path(shade, "M-88 0 L93 -3 L37 45 L-42 45Z");
            stroke(ink, 6, 0, 8, 0, -160);
            poly(white, [-6, -148, -92, -14, -6, -14]);
            poly(jade, [9, -100, 75, -16, 9, -16]);
            c.restore();
          }
        }
        if (site === 21 && i < 3) {
          for (let j = -2; j <= 2; j++) {
            node(j * 434, y, 0, 1 - i * 0.15);
            rect(shade, -21, -42, 42, 96);
            disc(white, 0, -50, 96, 17);
            for (let k = -3; k <= 3; k++) {
              const z = k * 48;
              c.beginPath();
              c.moveTo(0, -51);
              c.quadraticCurveTo(z * 0.2, -368 + 35 * Math.abs(k), z, 7);
              c.strokeStyle = white + "cb";
              c.lineWidth = 4;
              c.stroke();
              const u = (t * 0.25 + 5 + k * 0.38) % 1;
              disc(
                white,
                z * (0.4 * u + 0.6 * u * u),
                -50 + 60 * u - 2 * u * (1 - u) * (310 - 35 * Math.abs(k)),
                6,
              );
            }
            c.restore();
          }
        }
        const zig = site === 6 ? 130 : 74;
        c.beginPath();
        for (let j = -9; j < 10; j++) {
          const x = zig * j + 44 * sin(t * 0.53 + i);
          c.lineTo(x - zig * 0.5, y);
          c.quadraticCurveTo(x, y - zig * 0.39 + 18 * sin(i + t * 0.7 + j), x + zig * 0.5, y);
        }
        c.lineTo(W + 140, stage + 40);
        c.lineTo(-W - 140, stage + 40);
        c.fillStyle = [cloth, shade, ink][i % 3];
        c.fill();
        c.strokeStyle = white + "99";
        c.lineWidth = 3;
        c.stroke();
        if (site === 6)
          for (let j = -6; j <= 6; j++) {
            const x = j * 211 + 64 * sin(i);
            for (let k = -3; k <= 3; k++) disc(jade + "ab", x + k * 14, y - 17, 11, 32, k * 0.24);
          }
      }
      break;
    }
    case 3:
    case 11:
    case 23: {
      for (let j = 0; j < 2; j++) {
        for (let i = -13; i <= 13; i++) {
          const k = (i + 14) * 9 + j,
            x = i * 98 + 63 * j;
          const y = stage - 72 - rand(k) * (j ? 143 : 321);
          rect(j ? shade : cloth, x, y, 108, stage - y + 31);
          poly(j ? ink : shade, [x - 9, y, x + 55, y - 25 - rand(k + 3) * 66, x + 114, y]);
          for (let a = 0; a < 3; a++)
            for (let b = 0; b < 4; b++)
              if (rand(k + 2 * a + 17 * b) > 0.41)
                rect(gold + "ae", x + 17 + a * 28, y + 16 + b * 31, 11, 17);
        }
      }
      if (site === 11) {
        for (let i = -3; i <= 3; i++) {
          const x = i * 305;
          stroke(ink, 26, x, -H, x, stage);
          line(ink, 16, [x, -305, x + 105, -420, x - 105, -420, x, -305]);
        }
        node(((t * 61) % (W * 4)) - W, stage - 98);
        for (let i = -7; i <= 7; i++) {
          rect(ink, i * 251, -50, 242, 141);
          rect(jade, i * 251, -61, 242, 17);
          rect(gold, i * 251, 36, 242, 8);
          for (let j = 0; j < 4; j++) rect(white, i * 251 + 16 + 55 * j, -27, 42, 44);
        }
        c.restore();
      }
      if (site === 23) {
        for (const sign of [-1, 1]) {
          node(sign * W * 0.48, stage - H * 0.78);
          rect(shade, -105, -75, 210, 970);
          poly(ink, [-148, -74, 0, -257, 149, -74]);
          disc(gold, 0, 44, 86);
          disc(ink, 0, 44, 74);
          for (let j = 0; j < 12; j++)
            disc(white, 62 * cos((PI / 6) * j), 44 + 62 * sin((PI / 6) * j), 4);
          stroke(white, 6, 0, 44, 46 * sin(t), 44 - 46 * cos(t));
          stroke(gold, 5, 0, 44, -27, -1);
          c.restore();
        }
      }
      break;
    }
    case 4: {
      node(-W - 200, -H - 200, 0);
      c.translate(80 * sin(t * 0.46), 0);
      for (let i = 0; i < 19; i++)
        for (let j = 0; j < 15; j++) {
          if ((i + j) % 2 === 0) rect(shade, i * 119, j * 119, 119, 119);
          else if ((i + 2 * j) % 4 === 1) star(gold, i * 119 + 60, j * 119 + 60, 37, 4, t * 0.26);
        }
      c.restore();
      break;
    }
    case 5:
    case 19:
    case 20:
    case 15: {
      for (let n = 0; n < 6; n++) {
        c.beginPath();
        for (let j = -13; j <= 13; j++) {
          const x = j * 93,
            y = stage - H * (0.91 - 0.158 * n) - rand(j * 31 + n + 60) * 0.35 * H;
          c.lineTo(x, y);
          if (site === 20) c.lineTo(x + 83, y);
          if (site === 15) c.quadraticCurveTo(x + 39, y + 105, x + 109, y + 42);
        }
        c.lineTo(W + 81, stage + 80);
        c.lineTo(-W - 81, stage + 80);
        c.fillStyle = [cloth, sky, cloth, shade, ink, shade][n];
        c.fill();
        c.strokeStyle = gold + "44";
        c.lineWidth = 4;
        c.stroke();
      }
      if (site === 5 || site === 19) {
        for (let j = -13; j <= 13; j++) {
          const h = 140 + rand(j + 22) * 320,
            x = j * 97 + 12;
          for (let n = 0; n < 4; n++) {
            poly(n === 3 ? ink : shade, [
              x - 79,
              stage - 65 * n,
              x,
              stage - h * 0.45 - 65 * n,
              x + 79,
              stage - 65 * n,
            ]);
            if (site === 19)
              poly(white, [
                x - 26,
                stage - h * 0.45 - 65 * n + 59,
                x,
                stage - h * 0.45 - 65 * n,
                x + 32,
                stage - h * 0.45 - 65 * n + 70,
              ]);
          }
        }
        for (let i = 0; i < 42; i++) {
          disc(
            white,
            2 * W * rand(i) - W + 12 * sin(t + i),
            -H + ((22 + rand(i + 21) + t * 0.053) % 1) * (stage + H),
            2 + 4 * rand(i + 59),
          );
        }
      }
      break;
    }
    case 7:
    case 22: {
      for (let i = 0; i < 7; i++) {
        node(sunX, sunY, 0.24 * i);
        const R = 154 + 66 * i;
        c.beginPath();
        c.ellipse(0, 0, R, R * 0.58, 0, 0, tau);
        c.strokeStyle = lit + "64";
        c.lineWidth = 2;
        c.stroke();
        const a = i * 2.1 + (t * 0.54) / (i + 1),
          X = R * cos(a),
          Y = R * 0.58 * sin(a);
        if (site === 22) {
          poly(gold + "96", [X - 164, Y - 48, X, Y + 13, X, Y - 7]);
          star(white, X, Y, 35, 5, t);
        } else {
          disc(i % 2 ? jade : gold, X, Y, 12 + 4 * i);
          disc(ink + "8e", X - 6, Y, 11 + 3 * i);
        }
        c.restore();
      }
      break;
    }
    case 9:
    case 18: {
      for (let j = -5; j <= 5; j++) {
        const x = j * 191;
        node(x, -H + rand(j + 12) * H * 0.77 + 113, 0.17 * sin(t * 0.41 + j));
        stroke(ink, 4, 0, -H, 0, 10);
        if (site === 9) {
          glow(gold, 0, 0, 129);
          disc(j % 2 ? jade : gold, 0, 0, 66, 85);
          for (let k = -2; k < 3; k++) disc(white + "4a", 21 * k, 0, 5, 77 - 7 * k * k);
          for (const sign of [-1, 1]) rect(ink, -34, sign * 79 - 5, 68, 10);
          stroke(gold, 4, 0, 85, 0, 139);
          poly(jade, [-9, 166, 0, 120, 9, 166]);
        } else {
          c.rotate(t * 0.23);
          disc(j % 2 ? gold : cloth, 0, 0, 130);
          for (let k = 0; k < 16; k++) {
            c.rotate(PI / 8);
            stroke(ink + "99", 3, 0, 0, 130, 0);
            star(white, 88, 13, 13);
          }
          disc(ink, 0, 0, 21);
        }
        c.restore();
      }
      break;
    }
    case 10: {
      for (let j = -3; j <= 3; j++) {
        const x = 302 * j,
          y = stage - 245 - rand(j + 9) * 183;
        poly(white, [x - 56, y, x + 56, y, x + 106, stage + 35, x - 106, stage + 35]);
        poly(shade, [x - 82, y, x, y - 81, x + 82, y]);
        rect(cloth, x - 23, stage - 88, 46, 88);
        node(x, y, t * 0.57 + j);
        for (let i = 0; i < 4; i++) {
          c.rotate(PI / 2);
          stroke(ink, 7, 0, 0, 156, 0);
          rect(jade, 47, 1, 105, 31);
        }
        disc(gold, 0, 0, 19);
        c.restore();
      }
      break;
    }
    case 12: {
      for (let i = -5; i <= 5; i++) {
        const x = i * 207;
        stroke(shade, 11, x, stage, x * 0.73, -H - 20);
        for (let j = 0; j < 6; j++) {
          const y = stage - j * 75;
          disc(j % 2 ? shade : cloth, x + j * 14, y, 89, 26, 0.58 * sin(i * 3 + t * 0.24 + j));
          stroke(gold + "77", 2, x - 34, y - 10, x + 72, y + 23);
        }
      }
      for (let i = 0; i < 4; i++) stroke(shade, 14, -W - 56, -H + 157 * i, W + 56, -H + 157 * i);
      break;
    }
    case 13: {
      for (let i = -12; i <= 12; i++) {
        const x = i * 84,
          y = stage - H * (0.8 + 0.28 * sin(i * 0.48 + t * 0.35));
        tint(shade, gold, x - 34, 0, x + 21, 0);
        c.fillRect(x - 36, y, 72, stage - y + 28);
        disc(ink, x, y, 36, 10);
        rect(ink, x - 29, y + 101, 58, 21);
        rect(gold, x - 36, stage - 117, 72, 17);
      }
      break;
    }
    default: {
      for (let i = -7; i <= 7; i++)
        for (let j = -6; j < 5; j++) {
          const x = i * 137,
            y = j * 148 + (i % 2) * 74;
          star((i + j) % 2 ? shade : cloth, x, y, 86, 6, 0, 0.866);
          star(gold + "80", x, y, 73, 6, 0, 0.866);
          star((i + j) % 3 ? ink : sky, x, y, 59, 6, 0, 0.866);
          star(white, x, y, 12 + 9 * sin(t + i + j), 4, t);
        }
    }
  }
  c.restore();
  // Stage under the flats and narrow footlights
  tint(ink, shade, 0, floor, 0, H);
  c.fillRect(-W, floor, 2 * W, H - floor);
  stroke(gold, 5, -W, floor, W, floor);
  for (let j = -10; j <= 10; j++) stroke(ink, 3, j * 114, floor, j * 192, H);
  for (let j = -8; j <= 8; j++) disc(gold, j * 124, H - 28, 21, 7);
}
