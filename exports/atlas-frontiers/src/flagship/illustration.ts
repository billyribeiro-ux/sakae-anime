import type { Entry } from "./art";
import { forecast } from "./model";
const { cos, sin, PI } = Math,
  TAU = 2 * PI;
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export function smooth(x: number, from = 0, to = 1) {
  const k = clamp((x - from) / (to - from));
  return k * k * (3 - 2 * k);
}
type Point = [number, number];
const polar = (r: number, a: number, x = 0, y = 0): Point => [x + r * cos(a), y + r * sin(a)];
const sample = (count: number, f: (u: number, i: number) => Point) =>
  Array.from({ length: count }, (_, i) => f(i / (count - 1), i));
export const ink: Record<string, string> = {
  FIN: "#b9fa94",
  MOT: "#eeff4d",
  MUS: "#ff9872",
  ARC: "#b6e6ff",
  AER: "#7be5fe",
  AUT: "#ffb884",
  FAS: "#ffa8cd",
  HOS: "#fce7a4",
  FIL: "#ffc563",
  TEC: "#bcff8e",
  GAM: "#81ffdd",
  SPO: "#ff6944",
  PHO: "#ffd272",
  BEA: "#ffa7c0",
  FOO: "#ffcb74",
  TRA: "#fcdc74",
  INT: "#ead4a3",
  JEW: "#ffe399",
  ART: "#ffc387",
  AGE: "#ecff66",
  SUS: "#aee785",
};
export function illustrator(canvas: HTMLCanvasElement, s: Entry) {
  const ctx = canvas.getContext("2d")!;
  const accent = ink[s.code],
    paper = "#fff9eb",
    seed = (s.number - 1) / 20,
    night = "#111617";
  const cut = (pts: Point[], n: number) => {
    const end = clamp(n) * (pts.length - 1),
      i = Math.floor(end),
      u = end - i;
    const [x, y] = pts[i],
      [a, b] = pts[i + 1] || pts[i];
    return [...pts.slice(0, i + 1), [x + (a - x) * u, y + (b - y) * u] as Point];
  };
  function line(points: Point[], color = paper, w = 2, alpha = 1, fill = false) {
    ctx.beginPath();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = w;
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (fill) {
      ctx.closePath();
      ctx.fill();
    } else ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function ring(r: number, color = paper, width = 2, opacity = 1, angle = TAU, x = 0, y = 0) {
    ctx.beginPath();
    ctx.arc(x, y, r, -PI / 2, -PI / 2 + angle);
    ctx.globalAlpha = opacity;
    if (width === 0) {
      ctx.fillStyle = color;
      ctx.fill();
    } else {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function dot(p: Point, r = 9, col = accent) {
    ring(r, col, 0, 1, TAU, ...p);
  }
  function text(
    label: string,
    x: number,
    y: number,
    size = 20,
    color = paper,
    align: CanvasTextAlign = "left",
  ) {
    ctx.fillStyle = color;
    ctx.font = size + "px Mono,monospace";
    ctx.textAlign = align;
    ctx.fillText(label, x, y);
  }
  function trace(pts: Point[], t: number, w = 7) {
    const active = cut(pts, t),
      p = active[active.length - 1];
    line(pts, paper, 2, 0.42);
    line(active, accent, w);
    ring(19, accent, 2, 0.75, TAU, ...p);
    dot(p, 10);
    dot(p, 4, night);
    return p;
  }
  function dial(t: number, r = 320, count = 60) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU - PI / 2;
      line(
        [polar(r, a), polar(r + (i % 5 ? 9 : 26), a)],
        i / count < t ? accent : paper,
        i % 5 ? 2 : 4,
        i / count < t ? 1 : 0.4,
      );
    }
  }
  const track = new Path2D(
    "M-335 126L-218 -198Q-210 -220 -185 -220L-80 -220Q-55 -220 -44 -200L6 -110Q20 -85 57 -95L285 -214C381 -258 394 -106 294 -99L195 -93C61 -79 82 68 190 48L327 19C408 2 410 120 330 115L212 107Q158 105 141 153L123 213Q109 258 53 241L-262 192Q-353 198 -335 126Z",
  );
  const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
  route.setAttribute(
    "d",
    "M-335 126L-218 -198Q-210 -220 -185 -220L-80 -220Q-55 -220 -44 -200L6 -110Q20 -85 57 -95L285 -214C381 -258 394 -106 294 -99L195 -93C61 -79 82 68 190 48L327 19C408 2 410 120 330 115L212 107Q158 105 141 153L123 213Q109 258 53 241L-262 192Q-353 198 -335 126Z",
  );
  const routeLen = s.code === "MOT" ? route.getTotalLength() : 0;
  const bal = forecast(s.i % 3, 4 + (s.number % 7));
  return (p: number) => {
    const res = Math.min(
      1540,
      Math.max(600, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))),
    );
    if (canvas.width !== res) {
      canvas.width = res;
      canvas.height = Math.round(res * 0.8);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(res / 1000, res / 1000);
    ctx.translate(500, 400);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const t = clamp(p),
      a = TAU * t;
    if (s.code === "MOT") {
      ctx.rotate(-0.16 + seed * 0.29);
      ctx.scale(1.12, 1.12);
      ctx.strokeStyle = "#111819bd";
      ctx.lineWidth = 35;
      ctx.stroke(track);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#fff9eb91";
      ctx.stroke(track);
      ctx.setLineDash([t * routeLen, routeLen + 2]);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 9;
      ctx.stroke(track);
      ctx.setLineDash([]);
      for (let i = 0; i < 3; i++) {
        const at = route.getPointAtLength((routeLen * i) / 3);
        dot([at.x, at.y], 8, paper);
        text("S0" + (i + 1), at.x, at.y - 25, 19, paper, "center");
      }
      const head = route.getPointAtLength(t * routeLen);
      ring(26, accent, 3, 1, TAU, head.x, head.y);
      dot([head.x, head.y], 13, accent);
      dot([head.x, head.y], 6, night);
      text((100 * t).toFixed(1) + "%", -65, 53, 48, paper, "center");
    } else if (s.code === "FIN") {
      for (let i = 0; i <= 6; i++) {
        const y = i * 84 - 252;
        line(
          [
            [-416, y],
            [400, y],
          ],
          paper,
          1,
          0.5,
        );
        text(String(6 - i).padStart(2, "0"), -430, y + 5, 16, paper, "right");
      }
      const pts: Point[] = [];
      bal.forEach((v, i) => {
        const x = i * 27.5 - 406,
          y = 252 - v * 0.148;
        const h = (65 + 140 * Math.abs(sin(i * 0.61 + seed))) * smooth(t, i / 42, i / 42 + 0.28);
        line(
          [
            [x, 250],
            [x, 250 - h],
          ],
          accent,
          15,
          0.27,
        );
        if (i) pts.push([x, pts[pts.length - 1][1]]);
        pts.push([x, y]);
      });
      const [x, y] = trace(pts, t);
      text(
        s.id === "FIN-01"
          ? "$" + bal[Math.min(29, Math.floor(29 * t + 0.5))]
          : "0" + (1 + Math.min(2, Math.floor(3 * t))) + " / 03",
        x,
        y - 42,
        39,
        accent,
        x > 220 ? "right" : "left",
      );
    } else if (s.code === "MUS") {
      dial(t, 322, 96);
      ctx.save();
      ctx.rotate(a * 1.35);
      ring(298, night, 0, 0.94);
      for (let k = 0; k < 52; k++) ring(114 + k * 3.5, paper, k % 7 ? 1 : 2, 0.19, TAU * 0.95);
      ring(108, accent, 0);
      ring(13, night, 0);
      text("SIDE  A", 0, -48, 25, night, "center");
      text("33 ⅓", 0, 63, 20, night, "center");
      ctx.restore();
      for (let k = 0; k < 96; k++) {
        const b = (k / 96) * TAU - PI / 2;
        const amp =
          10 + 72 * Math.pow(0.5 + 0.5 * sin(k * 1.23 + a * 5 + seed), 3) * (k % 4 ? 0.55 : 1);
        line(
          [polar(208, b), polar(208 + amp, b)],
          k / 96 < t ? accent : paper,
          6,
          k / 96 < t ? 1 : 0.45,
        );
      }
      line(
        [
          [372, -280],
          [385, 65],
          [279 + 100 * t, 190],
        ],
        paper,
        12,
      );
      dot([372, -280], 31);
      dot([279 + 100 * t, 190], 16, paper);
    } else if (s.code === "ARC" || s.code === "INT") {
      const angle = 0.48 + t * 0.63 + seed * 0.25;
      const project = (x: number, y: number, z: number): Point => [
        (x - y) * cos(angle * 0.57),
        (x + y) * sin(angle * 0.57) - z + 45,
      ];
      const slab = (x: number, y: number, w: number, d: number, z: number, h: number) => {
        const base = [
          project(x, y, z),
          project(x + w, y, z),
          project(x + w, y + d, z),
          project(x, y + d, z),
        ];
        const top = base.map(([a, b]): Point => [a, b - h]);
        for (const i of [2, 1]) {
          const side = [base[i], base[i + 1], top[i + 1], top[i]];
          line(side, night, 1, 0.9, true);
          line([...side, side[0]], paper, 2);
        }
        line(top, accent, 1, 0.88, true);
        line([...top, top[0]], paper, 2);
      };
      for (let i = -240; i <= 240; i += 48) {
        line([project(-240, i, 0), project(240, i, 0)], paper, 1, 0.42);
        line([project(i, -240, 0), project(i, 240, 0)], paper, 1, 0.42);
      }
      slab(-216, -216, 432, 432, 0, 16);
      if (s.code === "ARC") {
        const h = 14 + 125 * smooth(t, 0.04, 0.68);
        slab(-212, -212, 424, 70, 17, h);
        slab(-212, -142, 82, 350, 17, h * 1.32);
        slab(124, -142, 88, 350, 17, h * 0.7);
        for (let i = 0; i < 8; i++) slab(-122 + i * 29, 120, 8, 88, 17, h * 0.85);
        slab(-122, 120, 218, 88, 20 + h * 0.85 + 78 * (1 - t), 9);
      } else {
        slab(-202, -188, 195, 150, 17 + 116 * (1 - t), 44);
        slab(55, -190, 112, 90, 17 + 179 * (1 - t), 65);
        slab(85, 76, 84, 101, 17 + 248 * (1 - t), 48);
      }
    } else if (s.code === "AER" || s.code === "TRA") {
      ctx.rotate(-0.31);
      ring(225, night, 0, 0.72);
      ring(225, paper, 2, 0.8);
      for (let i = -5; i < 6; i++) {
        const b = i / 6;
        ctx.beginPath();
        ctx.ellipse(0, 0, 1 + 220 * Math.abs(sin((b * PI) / 2 + t * 0.56)), 225, 0, 0, TAU);
        ctx.strokeStyle = "#fff9eb68";
        ctx.lineWidth = 1.7;
        ctx.stroke();
        const x = 225 * Math.sqrt(1 - b * b);
        line(
          [
            [-x, 225 * b],
            [x, 225 * b],
          ],
          paper,
          1.5,
          0.5,
        );
      }
      if (s.code === "AER") {
        const orbit = sample(170, (u) => [404 * cos(TAU * u), 125 * sin(TAU * u)]);
        ctx.rotate(0.54 * seed);
        trace(orbit, t);
      } else {
        const path = sample(110, (u) => [
          690 * u - 345,
          140 * sin(PI * (1.55 * u + seed)) - 90 * sin(PI * u),
        ]);
        trace(path, t);
        for (const i of [0, 55, 109]) dot(path[i], 11);
      }
    } else if (s.code === "JEW" || s.code === "PHO") {
      dial(t, 317, 60);
      ring(303, paper, 2, 0.7);
      if (s.code === "JEW") {
        for (let i = 0; i < 12; i++) {
          const angle = (i * TAU) / 12 - PI / 2;
          const [x, y] = polar(255, angle);
          text(String(i || 12), x, y + 12, 30, paper, "center");
        }
        for (const [x, y, j] of [
          [-97, 44, 1],
          [97, 44, 2],
          [0, -100, 3],
        ]) {
          ring(69, paper, 2, 0.55, TAU, x, y);
          line([[x, y], polar(56, j * a, x, y)], accent, 4);
        }
        line([polar(185, a * 0.15 - 1), [0, 0], polar(245, a - PI / 2)], paper, 10);
        line([[0, 0], polar(280, a * 3 - PI / 2)], accent, 3);
        dot([0, 0], 14);
      } else {
        ctx.rotate(t * 1.5);
        for (let j = 0; j < 9; j++) {
          ctx.rotate(TAU / 9);
          const blade: Point[] = [
            [0, -290],
            [205, -205],
            [120 + 90 * t, 28],
            [22 + 85 * t, 68],
          ];
          line(blade, j % 2 ? accent : paper, 2, 0.72, true);
          line([...blade, blade[0]], night, 3);
        }
      }
    } else if (s.code === "AUT") {
      const frame: Point[] = [
        [-405, 75],
        [-386, -9],
        [-237, -45],
        [-112, -147],
        [128, -149],
        [260, -52],
        [388, -16],
        [423, 66],
        [414, 98],
        [-408, 98],
        [-405, 75],
      ];
      trace(frame, t);
      line(
        [
          [-218, -49],
          [-99, -128],
          [85, -128],
          [224, -54],
          [-218, -49],
        ],
        paper,
        2,
        0.9,
      );
      line(
        [
          [16, -128],
          [16, 94],
        ],
        paper,
        2,
        0.7,
      );
      for (const x of [-252, 265]) {
        dot([x, 98], 82, night);
        ring(76, paper, 5, 1, TAU, x, 98);
        ring(50, accent, 2, 1, TAU, x, 98);
        for (let j = 0; j < 8; j++) line([[x, 98], polar(48, a + (j * TAU) / 8, x, 98)], accent, 4);
      }
      for (let k = 0; k < 17; k++)
        line(
          sample(90, (u) => [
            u * 930 - 465,
            -56 -
              138 * Math.exp(-((u - 0.5) ** 2) / 0.113) -
              k * 9 +
              8 * sin(u * 10 - a + seed * 2),
          ]),
          paper,
          1,
          0.32,
        );
    } else if (s.code === "SUS" || s.code === "HOS") {
      for (let k = 0; k < 30; k++) {
        const pts = sample(106, (u) => [
          -440 + 880 * u,
          -200 + 15 * k + 60 * sin(5 * u + k * 0.17 + a * 0.7) + 39 * sin(9 * u - a + seed),
        ]);
        if (k === 14) trace(pts, t);
        else line(pts, k % 4 ? paper : accent, 2, k % 4 ? 0.36 : 0.8);
      }
      if (s.code === "HOS") ring(101, accent, 0, 0.92, TAU, 88, -175 + 68 * cos(a * 0.5));
    } else if (s.code === "GAM" || s.code === "TEC") {
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 5; i++) {
          const k = ((i * 3 + j + s.number) % 7) / 7;
          ctx.save();
          ctx.translate((i - 2) * 124, (j - 2) * 124);
          ctx.rotate(PI * 0.5 * smooth(t, k * 0.42, 0.53 + k * 0.5));
          const size = 42 + 14 * cos(a - k * TAU);
          ctx.fillStyle = k < t ? accent : "#fff9ebc9";
          if (s.code === "GAM") {
            ctx.fillRect(-size, -size, size * 2, size * 2);
            line(
              [
                [-size, -size * 0.5],
                [size, -size * 0.5],
              ],
              night,
              10,
            );
          } else {
            ctx.strokeStyle = ctx.fillStyle;
            ctx.lineWidth = 4;
            ctx.strokeRect(-size, -size, size * 2, size * 2);
            dot([size, 0], 8);
          }
          ctx.restore();
        }
    } else if (s.code === "SPO") {
      ctx.rotate(-0.28);
      for (let i = 0; i < 7; i++) {
        const pts = sample(90, (u) => [-368 + 736 * u, -243 + 75 * i + 53 * cos(u * 3.8)]);
        const k = clamp(t * (1 - 0.04 * i + 0.09 * sin(seed * 10 + i)));
        line(pts, paper, 2, 0.7);
        line(cut(pts, k), i === 2 ? accent : paper, 12, i === 2 ? 1 : 0.55);
        dot(cut(pts, k).pop()!, 14, i === 2 ? accent : paper);
        text("0" + (i + 1), -448, pts[0][1] + 5, 24);
      }
    } else if (s.code === "FIL") {
      ctx.rotate(-0.14);
      for (let k = -2; k < 4; k++) {
        const x = (k - t * 2) * 380;
        for (let i = 0; i < 9; i++)
          for (const y of [-212, 182]) {
            ctx.fillStyle = paper;
            ctx.fillRect(x + i * 42, y, 22, 28);
          }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.strokeRect(x, -158, 356, 314);
        ring(100, paper, 2, 0.82, TAU, x + 178, 0);
        ring(122, accent, 5, 0.96, a, x + 178, 0);
        text(String(10 + k + s.number).padStart(2, "0"), x + 178, 36, 106, paper, "center");
      }
    } else if (s.code === "FOO") {
      ring(290, paper, 3);
      ring(264, paper, 1);
      ring(189, accent, 4, 1, a);
      for (let i = 0; i < 8; i++) {
        const [x, y] = polar(104, (TAU * i) / 8 - a * 0.4);
        ring(52, accent, 0, 0.44 + sin(a + i) * 0.24, TAU, x, y);
      }
      for (const off of [-1, 1]) {
        const x = off * (350 + 54 * (1 - t));
        line(
          [
            [x, -110],
            [x, 230],
          ],
          paper,
          14,
        );
        if (off < 0) {
          for (let j = -1; j <= 1; j++)
            line(
              [
                [x, -68],
                [x + 26 * j, -112],
                [x + 26 * j, -218],
              ],
              paper,
              8,
            );
        } else {
          ctx.beginPath();
          ctx.ellipse(x, -150, 43, 68, 0, 0, TAU);
          ctx.fillStyle = paper;
          ctx.fill();
        }
      }
    } else if (s.code === "BEA" || s.code === "FAS") {
      const loops = s.code === "BEA" ? 19 : 31;
      for (let j = 0; j < loops; j++) {
        const b = j / loops;
        const pts = sample(131, (u) => {
          const q = u * TAU;
          if (s.code === "BEA")
            return polar(75 + 190 * b + 52 * Math.sin(q * 5 + a + b * 4) * b, q + a * 0.3);
          return [
            285 * Math.sin(q + 0.63 * b + a * 0.23) + 100 * cos(3 * q + a + b * 2 + seed),
            295 * cos(q) + 26 * sin(6 * q + a),
          ];
        });
        line(pts, j % 4 === 0 ? paper : accent, j % 4 === 0 ? 2 : 4, 0.23 + 0.66 * b);
      }
    } else if (s.code === "ART" || s.code === "AGE") {
      for (let j = 12; j >= 0; j--) {
        const r = 120 + j * 14;
        ctx.save();
        ctx.rotate(0.035 * j + 0.13 * a + j * 0.043 * cos(a));
        if (s.code === "AGE") ctx.translate((j - 6) * 23, 0);
        const shape: Point[] = [
          [-r, -r * 0.88],
          [r, -r * 0.88],
          [r, r * 0.88],
          [-r, r * 0.88],
          [-r, -r * 0.88],
        ];
        line(shape, j % 2 ? paper : accent, j % 2 ? 2 : 6, 0.8);
        ctx.restore();
      }
    } else {
      trace(
        sample(194, (u) => [760 * u - 380, 130 * sin(u * TAU + seed * 3 + a)]),
        t,
      );
    }
    ctx.restore();
  };
}
