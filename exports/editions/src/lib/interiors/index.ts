import type { Draw } from "../spec";
const { PI, min, max, sin, cos, abs, floor, sqrt } = Math;
const TAU = PI * 2;
type Pigment = string | CanvasGradient;
type Pt = [number, number];
function mix(a: string, b: string, f: number) {
  const t = min(1, max(f, 0));
  return (
    "#" +
    [1, 3, 5]
      .map((k) =>
        Math.round(parseInt(a.slice(k, k + 2), 16) * (1 - t) + parseInt(b.slice(k, k + 2), 16) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const H = 1000,
    W = (H * w) / h,
    L = min(W, H),
    t = u * TAU * s.drift + s.a;
  const k = s.kind,
    plan = p.plan;
  const [dark, shade, wood, plaster, cream, accent, gold] = p.colors;
  const dim = s.sky * 0.53 + action * 0.32;
  const wall = mix(cream, shade, dim);
  const oak = mix(wood, dark, dim * 0.7);
  const light = mix(cream, "#ffbd65", dim);
  const ink = mix(dark, "#070712", dim * 0.56);
  const aim = x - 0.5,
    look = y - 0.5;
  const phase = p.seed * 2.17;
  const random = (a: number) => {
    const v = sin(phase + a * 53.22) * 714.125;
    return v - floor(v);
  };
  const rect = (f: Pigment, X: number, Y: number, l: number, d: number) => {
    c.fillStyle = f;
    c.fillRect(X, Y, l, d);
  };
  const path = (f: Pigment, ...points: number[]) => {
    c.beginPath();
    for (let j = 0; j < points.length; j += 2) c.lineTo(points[j], points[j + 1]);
    c.closePath();
    c.fillStyle = f;
    c.fill();
  };
  const line = (f: Pigment, d: number, ...points: number[]) => {
    c.beginPath();
    for (let j = 0; j < points.length; j += 2) c.lineTo(points[j], points[j + 1]);
    c.strokeStyle = f;
    c.lineWidth = d;
    c.stroke();
  };
  const oval = (f: Pigment, X: number, Y: number, r: number, b = r, a = 0) => {
    c.beginPath();
    c.ellipse(X, Y, r, b, a, 0, TAU);
    c.fillStyle = f;
    c.fill();
  };
  const gradient = (X: number, Y: number, U: number, V: number, ...colors: string[]) => {
    const g = c.createLinearGradient(X, Y, U, V);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  };
  const glow = (f: string, X: number, Y: number, r: number) => {
    const g = c.createRadialGradient(X, Y, 0, X, Y, r);
    g.addColorStop(0, f + "e1");
    g.addColorStop(0.28, f + "60");
    g.addColorStop(1, f + "00");
    rect(g, X - r, Y - r, 2 * r, 2 * r);
  };
  const pose = (X: number, Y: number, scale = 1, a = 0) => {
    c.save();
    c.translate(X, Y);
    c.rotate(a);
    c.scale(scale, scale);
  };
  const done = () => c.restore();
  const arch = (X: number, Y: number, width: number, height: number, type = p.frame) => {
    c.beginPath();
    if (type === 0) c.rect(X, Y, width, height);
    else if (type === 1) {
      const r = min(width * 0.5, height * 0.66);
      c.moveTo(X, Y + height);
      c.lineTo(X, Y + r);
      c.ellipse(X + width / 2, Y + r, width / 2, r, 0, PI, TAU);
      c.lineTo(X + width, Y + height);
    } else if (type === 2) {
      c.ellipse(X + width / 2, Y + height / 2, width / 2, height / 2, 0, 0, TAU);
    } else {
      const r = 0.22 * min(width, height);
      c.moveTo(X, Y + height);
      c.lineTo(X, Y + r);
      c.lineTo(X + r, Y);
      c.lineTo(X + width - r, Y);
      c.lineTo(X + width, Y + r);
      c.lineTo(X + width, Y + height);
    }
    c.closePath();
  };
  const outside = (width: number, height: number, skyOnly = false) => {
    const high = mix("#6cacc2", "#182644", s.sky);
    const sky = mix("#ffdfad", "#f49267", s.sky);
    rect(gradient(0, 0, 0, height, high, mix(high, cream, 0.53), sky, light), 0, 0, width, height);
    const sunX = width * (0.24 + 0.47 * random(25) + aim * 0.17 + 0.057 * cos(0.42 * t)),
      sunY = height * (0.24 + 0.25 * s.sky + 0.089 * sin(t * 0.46)) + look * 30;
    glow(sky, sunX, sunY, height * 0.46);
    oval("#fff4d6", sunX, sunY, height * (0.078 + random(3) * 0.04));
    for (let i = 0; i < 13; i++) {
      const xx = (random(i + 92) + 0.12 * u - 0.06) * width,
        yy = height * random(i + 71) * 0.6;
      const size = width * (0.066 + 0.18 * random(i + 52));
      oval("#ffebbf40", xx, yy, size, 2 + 7 * random(i + 42), -0.02);
    }
    for (let i = 0; i < 8; i++) {
      const xx = width * (0.3 + 0.3 * random(i) + 0.25 * u + 0.031 * i),
        yy = height * (0.23 + 0.17 * random(i + 5) - 0.072 * u);
      const z = height * 0.012;
      const flap = z * sin(t * 2.3 + i * 0.43);
      line(ink + "ad", height * 0.0025, xx - z, yy + flap, xx, yy, xx + z, yy + flap);
    }
    if (skyOnly) return;
    for (let row = 0; row < p.mountains; row++) {
      const points = [0, height];
      const tone = mix(mix(high, light, 0.58), shade, (row + 1) / (p.mountains + 1));
      for (let j = -3; j <= 53; j++) {
        const f = j / 50;
        const offset = aim * 0.018 * row;
        const z =
          0.49 +
          row * 0.073 +
          0.094 * sin(f * 12 + phase + row * 2) +
          0.09 * cos(f * 4 - row) +
          0.044 * random(j + 53 * row);
        points.push((f + offset) * width, z * height);
      }
      path(tone, ...points, width, height);
    }
    if (p.town === 1)
      for (let j = -1; j < 42; j++) {
        const cx = (j * 0.025 + 0.012 * aim) * width;
        const roof = height * (0.54 + 0.28 * random(j + 14));
        rect(j % 2 ? oak : shade, cx, roof, width * 0.031, height - roof);
        for (let m = 0; m < 6; m++)
          if (random(j + m) > 0.44) rect(light, cx + 2, roof + 6 + m * 12, 3, 5);
      }
    if (p.town === 0) {
      const floorY = height * 0.74;
      rect(
        gradient(0, floorY, 0, height, mix(sky, high, 0.42), mix(shade, high, 0.4)),
        0,
        floorY,
        width,
        height - floorY,
      );
      for (let j = 0; j < 45; j++) {
        const xx = j % 2 ? width * random(j) : sunX + cos(1.21 * t + j) * height * 0.056;
        const yy = floorY + height * 0.247 * random(j + 14);
        rect(
          j % 2 ? ink + "35" : "#ffe7b5a0",
          xx,
          yy,
          width * (0.012 + 0.028 * random(j - 1)),
          1.9,
        );
      }
    }
    if (p.town === 2)
      for (let j = 0; j < 22; j++) {
        const cx = width * (j / 22 - aim * 0.05),
          heightTree = height * (0.15 + 0.33 * random(j + 45));
        oval(
          j % 3 ? shade : ink,
          cx,
          height - heightTree / 2,
          height * 0.022,
          heightTree / 2,
          0.04 * sin(t + j),
        );
      }
  };
  const windows = (width: number, height: number, count: number, frame = p.frame) => {
    rect(gradient(0, 0, width, height, wood, wall, mix(plaster, shade, dim)), 0, 0, width, height);
    const pitch = width / count,
      margin = min(36, pitch * 0.095),
      top = height * 0.071,
      wh = height * 0.858;
    for (let i = 0; i < count; i++) {
      const j = i * pitch + margin;
      const ww = pitch - 2 * margin;
      arch(j - 9, top - 9, ww + 18, wh + 18, frame);
      c.fillStyle = oak;
      c.fill();
      arch(j, top, ww, wh, frame);
      c.save();
      c.clip();
      outside(width, height);
      if (frame === 0 || frame === 3 || ww > 450) {
        for (let m = 1; m <= floor(ww / 176); m++)
          rect(shade, j + (m * ww) / (floor(ww / 176) + 1), top, 6, wh);
        rect(ink, j, top + wh * 0.22, ww, 6);
      }
      for (let j = 0; j < 16; j++) {
        const ht = (action * wh) / 16;
        rect(wood + "df", i * pitch, top + j * ht, pitch, ht * 0.89);
        rect(ink + "ae", i * pitch, top + (j + 0.71) * ht, pitch, ht * 0.2);
      }
      if (frame !== 2) rect(ink, j, top + wh * 0.97, ww, wh * 0.03);
      rect(gradient(0, top, 0, top + wh, ink + "6a", cream + "00", ink + "22"), j, top, ww, wh);
      c.restore();
      arch(j, top, ww, wh, frame);
      c.strokeStyle = ink;
      c.lineWidth = 6;
      c.stroke();
      if (frame !== 2) {
        rect(gradient(j, 0, j + ww, 0, wood, cream, oak), j - 16, top + wh + 2, ww + 32, 10);
        rect(ink + "5a", j - 5, top + wh + 12, ww + 10, 8);
      }
    }
  };
  const tile = (r: number) => {
    const b = [ink, shade, wood, wall, cream, gold, accent];
    const n = p.tile;
    rect(n % 2 ? wall : shade, -r, -r, r * 2, r * 2);
    for (let i = 0; i < 4; i++) {
      c.rotate(PI / 2);
      if (n === 0) {
        path(gold, 0, 0, r, -r, r, -r * 0.3);
        path(wall, 0, 0, r, -r * 0.3, r, 0);
      }
      if (n === 1) {
        oval(wood, 0, -r * 0.48, r * 0.34, r * 0.46);
        oval(light, 0, -r * 0.48, r * 0.17, r * 0.21);
      }
      if (n === 2) {
        path(b[(i % 2) + 4], 0, -r, r, -r, r, 0);
        oval(ink, r * 0.67, -r * 0.67, r * 0.13);
      }
      if (n === 3) {
        path(ink, r * 0.5, -r, r, -r, r, -r * 0.5);
        path(accent, 0, 0, -r * 0.5, -r, r * 0.5, -r);
      }
      if (n === 4) {
        line(gold, r * 0.066, -r, -r * 0.33, 0, -r * 0.67, r, -r * 0.33);
        oval(wall, -r * 0.63, -r * 0.63, r * 0.16);
      }
    }
    oval(n % 2 ? ink : gold, 0, 0, r * 0.17);
  };
  const picture = (id: number) => {
    rect(ink + "5f", -134, -173, 290, 390);
    rect(gradient(-130, -180, 120, 145, shade, gold, ink), -145, -188, 290, 376);
    rect(cream, -137, -180, 274, 360);
    c.save();
    c.beginPath();
    c.rect(-119, -163, 238, 326);
    c.clip();
    rect(wall, -120, -165, 240, 330);
    if (id === 0) {
      oval(accent, 42, -78, 59);
      for (let i = 0; i < 5; i++)
        oval(i % 2 ? oak : ink, (i % 2 ? 1 : -1) * 97, 93 + i * 37, 196, 123, (-1) ** i * 0.18);
    } else if (id === 1) {
      for (let j = 0; j < 16; j++) {
        const a = (j * TAU) / 16 + t * 0.036;
        oval(j % 2 ? accent : oak, 58 * cos(a), 58 * sin(a), 62, 14, a);
      }
      oval(gold, 0, 0, 28);
    } else if (id === 2) {
      for (let i = 0; i < 30; i++)
        line(i % 3 ? shade : gold, 6, -120, -194 + i * 11, 32, -73 + i * 8, 126, -113 + i * 12);
      oval(accent, -42, 48, 42);
    } else if (id === 3) {
      rect(shade, 0, -168, 121, 350);
      for (let i = 0; i < 3; i++) oval([gold, accent, wood][i], (i - 1) * 34, i * 90 - 90, 57);
    } else if (id === 4) {
      for (let j = 0; j < 6; j++)
        for (let l = 0; l < 4; l++) {
          pose(l * 60 - 90, j * 60 - 150);
          tile(30);
          done();
        }
    } else {
      rect(accent, -130, -170, 260, 345);
      for (let j = 0; j < 9; j++) {
        const a = 122 - j * 12;
        arch(-a, 93 - a * 1.94, a * 2, 200, 1);
        c.fillStyle = j % 2 ? light : shade;
        c.fill();
      }
    }
    c.restore();
    rect(
      gradient(-120, -130, 120, 130, cream + "32", cream + "00", ink + "20"),
      -137,
      -180,
      274,
      360,
    );
  };
  const lamp = (length: number, type = p.luminaire) => {
    line(ink, 3.7, 0, -length, 0, 0);
    rect(oak, -14, -44, 28, 46);
    glow(light, 0, 25, 136 + action * 65 + 6 * sin(t));
    oval("#ffe4a3", 0, 28, 23);
    if (type === 0) {
      path(ink, -35, -35, 35, -35, 92, 24, -92, 24);
      oval(gold, 0, 24, 92, 13);
      oval(light, 0, 25, 80, 10);
    } else if (type === 1) {
      oval(gradient(-50, 0, 50, 0, gold, "#fff7cd", plaster), 0, 20, 54, 62);
      for (let i = -4; i <= 4; i++)
        line(
          wood + "70",
          2,
          -53 * sqrt(1 - i * i * 0.04),
          i * 12 + 20,
          53 * sqrt(1 - i * i * 0.04),
          i * 12 + 20,
        );
    } else if (type === 2) {
      for (let j = -3; j <= 3; j++)
        rect(j % 2 ? gold : oak, -72 + abs(j) * 12, j * 13, 144 - abs(j) * 24, 10);
    } else if (type === 3) {
      arch(-55, -32, 110, 82, 1);
      c.fillStyle = gradient(-55, 0, 55, 0, shade, accent, ink);
      c.fill();
      oval(light, 0, 50, 54, 5);
    } else {
      rect(gradient(-27, 0, 27, 0, oak, gold, ink), -27, -52, 54, 128);
      rect(light, -27, 61, 54, 13);
    }
  };
  const vase = (f: string) => {
    c.beginPath();
    c.moveTo(-30, 0);
    c.bezierCurveTo(-88, -86, -18, -69, -19, -147);
    c.lineTo(18, -147);
    c.bezierCurveTo(16, -71, 86, -77, 31, 0);
    c.fillStyle = gradient(-48, 0, 51, 0, ink, f, mix(f, cream, 0.33), f, shade);
    c.fill();
    oval(dark, 0, -147, 19, 4);
    oval(gold, 4, -34, 40, 4);
  };
  const plant = (height: number) => {
    const hc = height * 0.2;
    path(
      gradient(-hc, 0, hc, 0, ink, wood, wall, shade),
      -hc * 0.75,
      -hc,
      hc * 0.75,
      -hc,
      hc * 0.5,
      0,
      -hc * 0.5,
      0,
    );
    oval(dark, 0, -hc, hc * 0.75, hc * 0.12);
    for (let i = 0; i < 15; i++) {
      const z = i / 15;
      const q =
        (i % 2 ? 1 : -1) * (0.47 + random(i) * 0.87) * (1 - 0.7 * z) + 0.062 * cos(0.78 * t + i);
      const r = (0.32 + 0.48 * z) * height;
      const X = sin(q) * r * 0.56,
        Y = -hc - cos(q) * r;
      line(ink, 2, 0, -hc, X, Y);
      oval(i % 2 ? "#295348" : "#58704a", X, Y, height * 0.059, height * 0.184, q);
      line("#c1c98094", 1, X, Y, X + sin(q) * height * 0.16, Y - cos(q) * height * 0.16);
    }
  };
  const furnishing = () => {
    const plinth = (X: number, Y: number, width: number, height: number, material = plaster) => {
      rect(
        gradient(
          X,
          0,
          X + width,
          0,
          mix(material, shade, 0.36),
          material,
          mix(material, ink, 0.47),
        ),
        X,
        Y - height,
        width,
        height,
      );
      path(
        mix(material, cream, 0.34),
        X,
        Y - height,
        X + 14,
        Y - height - 12,
        X + width - 14,
        Y - height - 12,
        X + width,
        Y - height,
      );
      rect(ink + "78", X, Y - 8, width, 8);
    };
    const table = (width: number, height: number) => {
      for (const pos of [-1, 1]) plinth(pos * width * 0.385 - 11, 0, 22, height, oak);
      plinth(-width / 2, -height + 20, width, 26, wood);
    };
    const stool = (X: number) => {
      pose(X, 2);
      plinth(-34, 0, 11, 92, oak);
      plinth(23, 0, 11, 92, oak);
      rect(gold, -30, -38, 60, 7);
      plinth(-43, -83, 86, 15, accent);
      done();
    };
    oval(ink + "63", 0, -3, 406, 45);
    if (plan === 0 || plan === 6 || plan === 8) {
      table(plan === 0 ? 524 : 705, plan === 8 ? 158 : 132);
      for (let j = -1; j <= 1; j++) {
        if (plan !== 0 || j === 0) stool(j * 210);
        if (plan === 0) {
          for (let i = 0; i < 5; i++)
            rect(i % 2 ? cream : shade, 137 - 4 * (i % 2), -151 - i * 9, 84, 9);
          line(ink, 7, -143, -150, -194, -223, -120, -258);
          pose(-120, -258, 0.57);
          lamp(0, 0);
          done();
        } else {
          pose(j * 199 + 42, plan === 8 ? -178 : -150, 0.36);
          vase(j === 0 ? accent : gold);
          done();
          if (plan === 6) oval(cream, j * 190 - 21, -151, 34, 6);
        }
      }
    } else if (plan === 2) {
      for (const sign of [-1, 1]) {
        const height = sign === 1 ? 153 : 113;
        plinth(sign * 186 - 71, 0, 142, height);
        pose(sign * 186, -height - 6);
        if (sign === 1) {
          for (let i = 0; i < 4; i++)
            oval(i % 2 ? ink : gold, 0, -26 - i * 47, 66 - i * 6, 31, i % 2 ? 0.28 : -0.28);
        } else {
          path(gradient(-82, 0, 67, 0, accent, gold, wood), -92, 0, 41, -252, 90, 0);
          path(shade, 41, -252, 90, 0, 13, 0);
        }
        done();
      }
    } else if (plan === 3) {
      for (let i = -2; i <= 2; i++) {
        pose(i * 142, 0);
        plant(223 + random(i + 3) * 165);
        done();
      }
    } else if (plan === 4 || plan === 5) {
      plinth(-299, 0, 598, 109, wood);
      plinth(-289, -42, 578, 147, plan === 5 ? accent : oak);
      plinth(-318, -21, 636, 73, plan === 5 ? mix(accent, plaster, 0.22) : cream);
      for (let j = -1; j <= 1; j++) {
        pose(j * 159, -123, 1, (j - 0.38) * 0.053);
        c.beginPath();
        c.roundRect(-72, -37, 144, 74, 18);
        c.fillStyle = gradient(
          -52,
          -28,
          65,
          38,
          plan === 5 ? gold : cream,
          j % 2 ? wall : plaster,
          wood,
        );
        c.fill();
        done();
      }
      if (plan === 5) for (const i of [-1, 1]) plinth(i * 292 - 32, -17, 64, 120, accent);
      else plinth(-318, -24, 236, 73, accent);
    } else if (plan === 7) {
      plinth(-226, 0, 452, 83, oak);
      oval(gradient(-95, -264, 125, -90, wood, cream, gold, shade), 0, -222, 114);
      oval(ink, 0, -222, 91);
      oval(gold, 0, -222, 86);
      oval(shade, 0, -222, 84);
      for (const j of [-1, 1]) {
        rect(light, j * 157, -147, 14, 50);
        glow(light, j * 157 + 7, -154, 42);
      }
    } else if (plan === 9) {
      line(ink, 13, -219, 0, -116, -315, -25, 0);
      pose(-120, -188, 0.64, 0.058);
      picture(p.print);
      done();
      pose(192, 0, 0.51);
      table(430, 193);
      done();
      for (let j = 0; j < 4; j++) rect([oak, gold, accent, ink][j], 123 + j * 38, -139, 27, 31);
    }
  };

  const perspective = () => {
    const orbit = k === 14;
    const scale =
      min(0.76, W * 0.000761) * (orbit ? 0.85 : 0.94) * (1.018 + 0.113 * (u - 0.5) * s.sign);
    const width = 1200 * scale,
      height = 760 * scale;
    const cx = W * 0.5 + (aim * 0.11 + 0.053 * sin(t * 0.52)) * L;
    const cy = H * 0.468 + look * 45 + 25 * cos(t * 0.54);
    const vx = cx + L * (0.065 * aim + (orbit ? 0.098 : 0.041) * s.sign * (u - 0.5));
    const vy = cy + L * (0.027 * cos(t * 0.35) - 0.028 + look * 0.033);
    const x0 = cx - width * 0.5,
      y0 = cy - height * 0.5;
    const y1 = y0 + height;
    const pt = (a: number, b: number, f: number): Pt => [vx + (a - vx) * f, vy + (b - vy) * f];
    const left = pt(x0, y1, 8),
      right = pt(x0 + width, y1, 8);
    rect(gradient(0, 0, 0, H, ink, oak, plaster), 0, 0, W, H);
    // Rays from the optical center keep every surface locked to the vanishing point.
    path(
      gradient(0, y1, 0, H, mix(wall, shade, 0.5), oak, shade),
      x0,
      y1,
      x0 + width,
      y1,
      ...right,
      ...left,
    );
    const beam = (n: number, f: number) => pt(x0 + n * width, y0, f);
    if (p.pattern % 2)
      for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 4; j++) {
          const q = i / 7,
            depth = 1 / (1 - j * 0.192);
          path(
            j % 2 ? dark : oak,
            ...beam(q, depth),
            ...beam(q + 0.139, depth),
            ...beam(q + 0.139, depth * 1.18),
            ...beam(q, depth * 1.18),
          );
          const lamp = beam(q + 0.065, depth * 1.11);
          if (i % 2 === 0) {
            glow(gold, ...lamp, 32 * depth);
            oval(light, ...lamp, 15 * depth, 4 * depth);
          }
        }
      }
    else if (p.pattern === 2) {
      path(
        gradient(0, 0, 0, y0, "#7897b9", light),
        ...beam(0.26, 1.04),
        ...beam(0.74, 1.04),
        ...beam(0.74, 4),
        ...beam(0.26, 4),
      );
    }
    for (let j = 0; j <= 14; j++) {
      const x = x0 + (width * j) / 14;
      line(dark + "64", 1.6, x, y1, ...pt(x, y1, 7));
      if (j % 2 === 1) line(wood, 6, x, y0, ...pt(x, y0, 7));
    }
    for (let j = 0; j < 14; j++) {
      const f = 1 / (1 - j * 0.064);
      line(shade, 1.8, ...pt(x0, y1, f), ...pt(x0 + width, y1, f));
      if (j % 3 === 0) line(ink, 15 * f, ...pt(x0, y0, f), ...pt(x0 + width, y0, f));
    }
    for (const sign of [-1, 1]) {
      const x = sign < 0 ? x0 : x0 + width;
      const wallPoint = (r: number, z: number) => pt(x, y0 + height * r, z);
      path(
        gradient(x, 0, sign < 0 ? 0 : W, 0, oak, wall, shade),
        x,
        y0,
        x,
        y1,
        ...pt(x, y1, 7),
        ...pt(x, y0, 7),
      );
      if (plan === 0 || p.pattern === 3) {
        for (let j = 0; j < 12; j++) {
          const v = j * 0.073 + 0.073;
          const f = wallPoint(v, 1),
            e = wallPoint(v, 5);
          const b = wallPoint(v + 0.066, 1),
            d = wallPoint(v + 0.066, 5);
          path(ink, ...f, ...e, ...d, ...b);
          for (let i = 0; i < 28; i++) {
            const z = 1 + i * 0.052;
            const top = v + 0.022 * random(j * 31 + i);
            const fill = [cream, accent, wood, plaster, gold, shade][floor(random(i * 29 + j) * 6)];
            path(
              fill,
              ...wallPoint(top, z),
              ...wallPoint(top, z + 0.043),
              ...wallPoint(v + 0.064, z + 0.043),
              ...wallPoint(v + 0.064, z),
            );
          }
        }
      } else {
        for (let j = 0; j < 7; j++) {
          const f = 1 / (1 - j * 0.13);
          line(shade, 7 * f, ...pt(x, y0, f), ...pt(x, y1, f));
          if (j % 2) {
            const end = f * 1.14;
            path(
              ink,
              ...wallPoint(0.21, f),
              ...wallPoint(0.21, end),
              ...wallPoint(0.69, end),
              ...wallPoint(0.69, f),
            );
            path(
              accent,
              ...wallPoint(0.24, f * 1.01),
              ...wallPoint(0.24, end * 0.99),
              ...wallPoint(0.67, end * 0.99),
              ...wallPoint(0.67, f * 1.01),
            );
            path(
              light,
              ...wallPoint(0.37, f * 1.01),
              ...wallPoint(0.6, end * 0.99),
              ...wallPoint(0.67, end * 0.99),
              ...wallPoint(0.67, f * 1.01),
            );
          }
        }
      }
      for (const d of [0, 0.977, 1]) line(ink, 7, ...wallPoint(d, 1), ...wallPoint(d, 6));
    }
    pose(x0, y0, scale);
    windows(1200, 760, p.bays);
    done();
    const deck = (n: number, depth: number) => pt(cx + width * n, y1, depth);
    if (plan === 1) {
      path(
        ink,
        ...deck(-0.417, 1.06),
        ...deck(0.417, 1.06),
        ...deck(0.417, 2.74),
        ...deck(-0.417, 2.74),
      );
      c.save();
      c.clip();
      rect(gradient(0, y1, 0, H, "#47888c", "#30606b", "#162736"), 0, y1, W, H);
      for (let j = 0; j < 146; j++) {
        const q = random(j * 3),
          y = y1 + q * (H - y1);
        rect(
          j % 3 ? light + "45" : dark + "54",
          cx + (random(76 + j) - 0.5) * L + 28 * cos(j + t),
          y,
          11 + random(j + 17) * 89,
          1 + q * 4,
        );
      }
      done();
    } else {
      path(
        accent,
        ...deck(-0.369, 1.15),
        ...deck(0.369, 1.15),
        ...deck(0.369, 1.93),
        ...deck(-0.369, 1.93),
      );
      path(
        plaster,
        ...deck(-0.342, 1.21),
        ...deck(0.342, 1.21),
        ...deck(0.342, 1.88),
        ...deck(-0.342, 1.88),
      );
      if (p.tile === 0)
        for (let a = -3; a <= 3; a++)
          for (let j = 0; j < 4; j++) {
            const b = 1.21 + j * 0.168;
            path(
              (a + j) % 2 ? wall : shade,
              ...deck(a * 0.097 - 0.049, b),
              ...deck(a * 0.097 + 0.049, b),
              ...deck(a * 0.097 + 0.049, b + 0.169),
              ...deck(a * 0.097 - 0.049, b + 0.169),
            );
          }
      else if (p.tile === 1 || p.tile === 4) {
        for (let i = 0; i < p.steps; i++) {
          const r = 0.286 - i * 0.029;
          oval(i % 2 ? accent : wall, ...deck(0, 1.55), width * r * 1.55, height * r * 0.49);
        }
      } else if (p.tile === 2)
        for (let j = 0; j < 11; j++) {
          const b = 1.235 + 0.057 * j;
          line(j % 2 ? gold : shade, scale * 8, ...deck(-0.33, b), ...deck(0.33, b));
        }
      else
        for (let j = -5; j <= 5; j++) {
          const a = j * 0.059;
          path(
            j % 2 ? shade : accent,
            ...deck(a, 1.26),
            ...deck(a + 0.025, 1.55),
            ...deck(a, 1.84),
            ...deck(a - 0.025, 1.55),
          );
        }
    }
    for (let i = 0; i < p.bays; i++) {
      const left = i / p.bays - 0.49,
        rt = left + 0.9 / p.bays,
        offset = (0.065 * u - 0.042 + aim * 0.1) * s.sign;
      path(
        light +
          Math.floor(55 * (1 - action) + 3)
            .toString(16)
            .padStart(2, "0"),
        ...deck(left, 1),
        ...deck(rt, 1),
        ...deck(rt + offset, 3.8),
        ...deck(left + offset, 3.8),
      );
    }
    pose(...deck(0, 1.28), scale * 1.37);
    if (plan !== 1) furnishing();
    done();
    for (const sign of [-1, 1]) {
      pose(...deck(sign * 0.425, 1.19), scale * 1.12);
      if (sign === p.layout || plan === 1 || plan === 4) plant(299 + random(sign) * 187);
      else {
        rect(ink, -49, -116, 98, 116);
        rect(plaster, -55, -119, 110, 9);
        pose(0, -119, 0.75);
        vase(wood);
        done();
      }
      done();
    }
    const lamps = 1 + (p.luminaire % 3);
    for (let j = 0; j < lamps; j++) {
      const pos = (j - (lamps - 1) / 2) * width * 0.257;
      pose(
        cx + pos + 5 * sin(t * 0.6 + j),
        y0 + height * (0.199 + 0.046 * sin(j + phase)),
        scale * 1.18,
        0.025 * sin(t + j),
      );
      lamp(1050);
      done();
    }
    if (k === 6 || orbit) {
      for (const sign of [-1, 1]) {
        const edge = sign < 0 ? 0 : W;
        for (let j = 0; j < 11; j++) {
          const breadth = 0.015 * L;
          const a = breadth * j + sin(t * 0.53 + j * 0.12) * L * 0.015;
          const b = a * (0.72 + 0.32 * action);
          const d = gradient(
            edge - sign * a,
            0,
            edge - sign * (a + breadth),
            0,
            ink,
            shade,
            oak,
            ink,
          );
          path(
            d,
            edge - sign * a,
            -30,
            edge - sign * (a + breadth * 1.2),
            -30,
            edge - sign * (b + breadth * 1.4),
            H + 10,
            edge - sign * b,
            H + 10,
          );
        }
      }
    }
  };
  // Rotate a complete room shell and its program on one orthographic construction.
  const model = () => {
    const flat = k === 3;
    const section = k === 15;
    const a = flat ? 0 : 0.7 + aim * 0.48 + 0.16 * sin(t * 0.53);
    const b = flat ? PI * 0.5 : 0.55 + 0.11 * look + 0.057 * cos(t * 0.41);
    const gap = section ? 47 + 29 * sin(t * 0.6) + action * 67 : action * 26;
    const z = min(W / 1170, H / 1040) * (1 + 0.046 * cos(t * 0.81));
    const lift = flat ? 0 : 98;
    const pt = (X: number, Y: number, Z: number): Pt => [
      X * cos(a) - Z * sin(a),
      (X * sin(a) + Z * cos(a)) * sin(b) - Y * cos(b),
    ];
    const blue = flat ? (p.style % 2 ? "#244775" : "#f3ebd7") : wall;
    const draft = p.style % 2 ? "#d4dff6" : "#383434";
    rect(gradient(0, 0, W, H, blue, flat ? blue : plaster), 0, 0, W, H);
    pose(W / 2 + aim * 31, H / 2 + lift + look * 49, z, flat ? 0.02 * sin(t) + aim * 0.11 : 0);
    if (flat) {
      for (let i = -40; i <= 40; i++) {
        line(draft + "28", 1, -2500, i * 40, 2500, i * 40);
        line(draft + "28", 1, i * 40, -2500, i * 40, 2500);
      }
    } else {
      path(
        mix(wood, shade, 0.4) + "83",
        ...pt(-327, 0, -212),
        ...pt(399, 0, -210),
        ...pt(409, 0, 391),
        ...pt(-391, 0, 341),
      );
    }
    function slab(X: number, Y: number, Z: number, l: number, d: number, r: number, f: string) {
      const A = pt(X, Y, Z),
        B = pt(X + l, Y, Z),
        C = pt(X + l, Y, Z + d),
        D = pt(X, Y, Z + d);
      const A1 = pt(X, Y + r, Z),
        B1 = pt(X + l, Y + r, Z),
        C1 = pt(X + l, Y + r, Z + d),
        D1 = pt(X, Y + r, Z + d);
      if (!flat) {
        path(mix(f, shade, 0.73), ...B, ...C, ...C1, ...B1);
        path(mix(f, ink, 0.35), ...D, ...C, ...C1, ...D1);
        path(f, ...A1, ...B1, ...C1, ...D1);
        line(light + "98", 1.8, ...B1, ...C1, ...D1);
      } else {
        path(f + "43", ...A, ...B, ...C, ...D);
        line(draft, r > 180 ? 7 : 2.4, ...A, ...B, ...C, ...D, ...A);
      }
    }
    slab(-366, -42, -286, 732, 572, 42, plaster);
    for (let j = 0; j < 13; j++)
      line(
        flat ? draft + "62" : wood,
        1,
        ...pt(-360 + j * 60, 0, -280),
        ...pt(-360 + j * 60, 0, 280),
      );
    for (let j = 0; j < 10; j++)
      line(
        flat ? draft + "62" : wood,
        1,
        ...pt(-360, 0, -270 + j * 60),
        ...pt(360, 0, -270 + j * 60),
      );
    slab(-366, gap, -285, 24, 570, 297, wood);
    for (let i = 0; i < 7; i++) {
      const X = -339,
        Y = 18 + i * 38;
      if (plan === 0) {
        slab(X, Y + gap, -266, 22, 516, 6, shade);
        for (let j = 0; j < 22; j++)
          slab(
            X,
            Y + gap + 6,
            -261 + 23 * j,
            19,
            18,
            20 + random(i * 22 + j) * 12,
            [cream, wood, accent, gold, light][j % 5],
          );
      } else if (i % 2 === 0)
        slab(X, 62 + gap, -231 + i * 69, 10, 57, 171, i === 2 ? accent : cream);
    }
    slab(-355, gap, -285, 710, 26, 52, wood);
    for (let i = 0; i < p.bays; i++) {
      const X = -350 + (i * 700) / p.bays;
      slab(X, gap, -283, 23, 27, 294, wall);
      if (!flat) {
        const X1 = X + 700 / p.bays;
        path(
          gradient(0, -411, 0, 0, "#84bdd3", cream, "#ff9956"),
          ...pt(X + 23, 52 + gap, -270),
          ...pt(X1, 52 + gap, -270),
          ...pt(X1, 284 + gap, -270),
          ...pt(X + 23, 284 + gap, -270),
        );
        for (let j = 0; j < 8; j++)
          slab(X + 21, 282 + gap - j * 27 * action, -268, 700 / p.bays - 21, 6, action * 21, oak);
      }
    }
    slab(341, gap, -285, 25, 26, 297, wall);
    slab(-355, 280 + gap, -285, 710, 28, 24, wall);
    slab(-211, 1, -124, 452, 278, 4, plan === 1 ? "#3b909d" : accent);
    if (plan === 1)
      for (let j = 0; j < 15; j++)
        line(
          light,
          2,
          ...pt(-184 + 18 * cos(j + t), 9, -91 + j * 14),
          ...pt(138 + 47 * sin(t + j), 9, -91 + j * 14),
        );
    if (plan === 4 || plan === 5) {
      slab(-161, 4, -123, 322, plan === 4 ? 285 : 112, 42, cream);
      slab(-161, 38, -123, 322, 23, 57, shade);
      for (let j = 0; j < 3; j++) slab(-144 + j * 98, 46, -95, 83, 48, 29, wall);
      if (plan === 4) slab(-162, 45, 31, 324, 115, 12, wood);
    }
    if ([0, 6, 8].includes(plan)) {
      const width = plan === 0 ? 191 : 358;
      for (const sign of [-1, 1]) slab(width * 0.42 * sign - 9, 5, -38, 18, 88, 72, shade);
      slab(-width / 2, 77, -51, width, 110, 14, wall);
      for (let i = 0; i < (plan === 0 ? 1 : 3); i++)
        slab(plan === 0 ? -33 : -146 + i * 117, 4, 78, 63, 56, 53, oak);
    }
    if (plan === 7 || plan === 2 || plan === 9) {
      const n = plan === 7 ? 1 : 2;
      for (let i = 0; i < n; i++) {
        const X = 70 - n * 94 + i * 168;
        slab(X - 37, 4, -61, 81, 87, 86, wall);
        if (plan === 9 && i === 0) slab(X - 58, 96, -34, 116, 11, 137, accent);
        else oval(gold, ...pt(X, 129, 0), 46, flat ? 21 : 46);
      }
    }
    for (let j = 0; j < (plan === 3 ? 7 : 2); j++) {
      const X = j < 2 ? 257 - j * 532 : -240 + (j - 2) * 104,
        Z = j < 2 ? -162 : 27;
      slab(X - 18, 0, Z - 18, 36, 36, 44, shade);
      const [dx, dy] = pt(X, 43, Z);
      if (!flat) {
        pose(dx, dy, 0.39);
        plant(271);
        done();
      } else {
        oval(accent, dx, dy, 32);
        for (let q = 0; q < 7; q++) oval(wood, dx + cos(q) * 24, dy + sin(q) * 24, 19);
      }
    }
    if (section)
      for (let j = 0; j < 7; j++) slab(-353 + j * 115, 326 + gap, -280, 16, 563, 14, wood);
    if (flat) {
      for (const j of [-1, 1]) {
        line(draft, 2, -366, j * 358, 366, j * 358);
        line(draft, 2, j * 366, -375, j * 366, -319);
        line(draft, 2, j * 366, 375, j * 366, 319);
      }
      line(accent, 4, -368 + 736 * u, -320, -368 + 736 * u, 320);
      c.beginPath();
      c.arc(308, 255, 122, PI, 1.5 * PI);
      c.strokeStyle = draft;
      c.lineWidth = 2;
      c.stroke();
      line(draft, 4, 308, 255, 186, 255);
    }
    done();
  };

  const arcade = () => {
    rect(gradient(0, 0, 0, H, shade, plaster, shade), 0, 0, W, H);
    const num = k === 2 ? p.bays : k === 9 ? (W < 850 ? 1 : 3) : 1;
    const width = max(776, W * 1.08);
    const shift = L * (aim * 0.05 + sin(0.45 * t) * 0.024);
    pose((W - width) / 2 + shift, 15);
    windows(width, 796, num, k === 2 ? p.frame : 1);
    done();
    const bottom = H * 0.768;
    rect(gradient(0, bottom, 0, H, plaster, wood, shade), 0, bottom, W, H - bottom);
    for (let i = -7; i <= 7; i++) {
      const xx = W * 0.5 + i * W * 0.08 + shift;
      line(ink + "63", 2, xx, bottom, xx + i * W * 0.058, H);
    }
    for (let j = 0; j < 4; j++) line(ink + "60", 2, 0, bottom + j * j * 19, W, bottom + j * j * 19);
    path(
      light + "77",
      W * 0.45,
      bottom,
      W * 0.63,
      bottom,
      W * (0.88 + 0.08 * cos(t)),
      H,
      W * 0.57,
      H,
    );
    if (k === 13) {
      for (let i = 0; i < 6; i++) {
        const f = (i + u * 0.77) * 0.143;
        const radius = W * (0.16 + f * 0.39);
        const X = W * 0.5 + shift * (1 - f),
          Y = H * 0.12 - f * 221,
          height = 600 + f * 489;
        for (const sign of [-1, 1]) {
          const a = X + radius * sign;
          const d = 25 + 71 * f;
          rect(gradient(a - d, 0, a + d, 0, oak, wall, ink), a - d / 2, Y + 93, d, height - 95);
          rect(shade, a - d * 0.62, Y + height - 16, d * 1.24, 28);
        }
        c.beginPath();
        c.ellipse(X, Y + 105, radius, 186 + f * 83, 0, PI, TAU);
        c.strokeStyle = mix(wood, ink, f);
        c.lineWidth = 26 + 70 * f;
        c.stroke();
      }
    } else {
      pose(W * (p.layout === 1 ? 0.87 : 0.13) + shift * 0.35, 856, L * 0.00165);
      plant(382);
      done();
      if (k === 9) {
        rect(oak, 0, 637, W, 16);
        for (let j = 0; j < 15; j++) rect(ink, (W * j) / 14, 653, 9, 115);
      }
    }
  };
  const detail = () => {
    const scale = L / 800;
    rect(gradient(0, 0, W, H, ink, wood, wall, shade), 0, 0, W, H);
    const cx = W * 0.5 + aim * L * 0.123 + 0.036 * L * sin(t * 0.44);
    const cy = H * 0.474 + look * L * 0.09 + 19 * cos(0.54 * t);
    if (k === 4 || k === 12) {
      const r = L * (0.272 + 0.112 * random(62));
      pose(cx, cy, 1, 0.07 * sin(t * 0.89) + 0.093 * aim);
      const n = 8 + p.petals * 2;
      for (let j = 0; j < n; j++) {
        const q = TAU / n;
        c.rotate(q);
        path(j % 2 ? wood : shade, 0, 0, W + H, 0, (W + H) * cos(q), (W + H) * sin(q));
        line(ink, 10, 0, 0, W + H, 0);
        line(gold, 3, 0, 14, W + H, 14);
      }
      oval(gold, 0, 0, r + 29);
      oval(ink, 0, 0, r + 22);
      oval(cream, 0, 0, r);
      c.save();
      c.clip();
      c.translate(-r, -r);
      outside(2 * r, 2 * r, true);
      done();
      if (k === 4) {
        for (let j = 0; j < p.petals; j++) {
          pose(0, 0, 1, (TAU * j) / p.petals + 0.044 * t);
          line(ink, 6, 0, 0, 0, r);
          glow(light, 0, r * 0.72, 91);
          oval(light, 0, r * 0.72, r * 0.09);
          done();
        }
        oval(gradient(-39, 0, 39, 1, shade, gold, wood, ink), 0, 0, r * 0.23);
      } else
        for (let j = -3; j <= 3; j++) {
          const a = r * j * 0.25,
            b = sqrt(r * r - a * a);
          line(ink, 9, a, -b, a, b);
          line(shade, 8, -b, a, b, a);
        }
      done();
    } else if (k === 7) {
      pose(cx, cy, L / 734, 0.31 + 0.063 * cos(t * 0.53) + aim * 0.31);
      for (let i = -6; i <= 6; i++)
        for (let j = -6; j <= 6; j++) {
          pose(i * 177, j * 177);
          tile(87);
          done();
        }
      done();
    } else if (k === 5) {
      for (let i = -2; i <= 2; i++) {
        pose(cx + i * L * 0.733, cy, L * 0.0021);
        picture((p.print + i + 6) % 6);
        done();
      }
    } else if (k === 11) {
      rect(ink, 0, H * 0.737, W, 153);
      rect(oak, 0, H * 0.737, W, 23);
      rect(wall, 0, H * 0.731, W, 8);
      for (let j = -2; j <= 2; j++) {
        pose(cx + j * L * 0.197, H * 0.731, scale * (1.2 + 0.99 * random(j + 22)));
        oval(dark, 0, 0, 67, 8);
        vase([wood, accent, wall, gold, oak][j + 2]);
        done();
      }
      pose(cx - 0.23 * L, H * 0.731, scale * 1.28);
      plant(337);
      done();
    } else {
      if (k === 8) {
        for (let i = -3; i <= 3; i++) {
          const a = i * L * 0.34;
          arch(cx + a - L * 0.158, cy - L * 0.314, L * 0.316, L * 0.782, p.frame);
          c.fillStyle = gradient(cx + a - L * 0.16, 0, cx + a + L * 0.16, 0, ink, shade, wood);
          c.fill();
          c.strokeStyle = gold;
          c.lineWidth = 4;
          c.stroke();
        }
      }
      for (let j = -4; j <= 4; j++) {
        if (k === 8 && j !== 0) continue;
        const radius = k === 8 ? L * 0.0043 : scale * (1.57 + 0.47 * cos(j + s.a));
        const dx = j * L * 0.277;
        const a = 0.054 * sin(t + j * 0.2) + aim * 0.113;
        const dy = k === 8 ? 0 : L * 0.194 * cos(j * 1.64 + t * 0.4);
        const len = cy + dy;
        pose(cx + dx - sin(a) * len, len, radius, a);
        lamp(1600, k === 8 ? p.luminaire : (p.luminaire + 5 + j) % 5);
        done();
      }
    }
  };
  c.save();
  c.scale(h / H, h / H);
  if ([0, 6, 14].includes(k)) perspective();
  else if ([1, 3, 15].includes(k)) model();
  else if ([2, 9, 13].includes(k)) arcade();
  else detail();
  const sweep = W * (u * s.sign * 0.31 + aim * 0.14);
  if (![1, 3, 15].includes(k))
    for (let i = -1; i <= 7; i++) {
      const dx = i * W * 0.159 + sweep;
      path(cream + "0f", dx, 0, dx + W * 0.119, 0, dx - W * 0.081, H, dx - W * 0.2, H);
    }
  const vignette = c.createRadialGradient(
    W / 2,
    H * 0.47,
    L * 0.29,
    W / 2,
    H * 0.47,
    Math.hypot(W, H) * 0.53,
  );
  vignette.addColorStop(0, ink + "00");
  vignette.addColorStop(1, ink + "7e");
  rect(vignette, 0, 0, W, H);
  rect(
    ink +
      Math.floor(action * 97)
        .toString(16)
        .padStart(2, "0"),
    0,
    0,
    W,
    H,
  );
  c.restore();
};
