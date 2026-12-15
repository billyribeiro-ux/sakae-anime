export interface Score {
  title: string;
  name: string;
  subject: string;
  theme: string;
  seed: number;
  category: string;
  collection: string;
  description: string;
  duration: number;
  colors: string[];
  bpm: number;
  mode: number;
  shape: number;
  edition: number;
  count: number;
  phase: number;
  form: number;
  angle: number;
  steps: number[];
  wave: number[];
}
export interface Input {
  score: Score;
  progress: number;
  time: number;
  paused: boolean;
}
export type Pt = [number, number];
export type Ctx = CanvasRenderingContext2D;
export interface Plate {
  c: Ctx;
  w: number;
  h: number;
  s: Score;
  t: number;
  p: number;
  pick: number;
  value: number;
  x: number;
  y: number;
  fft?: Uint8Array;
}
export const tau = 2 * Math.PI;
export const limit = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(x, hi));
export function label(
  c: Ctx,
  text: string,
  x: number,
  y: number,
  font: string,
  color: string,
  align: CanvasTextAlign = "center",
  max = 5000,
) {
  c.textAlign = align;
  c.textBaseline = "middle";
  c.font = font;
  c.fillStyle = color;
  c.fillText(text, x, y, max);
}
export function segment(
  c: Ctx,
  x: number,
  y: number,
  X: number,
  Y: number,
  color: string,
  weight = 1,
) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.strokeStyle = color;
  c.lineWidth = weight;
  c.stroke();
}
export function poly(c: Ctx, points: Pt[], fill: string, stroke?: string, width = 1) {
  c.beginPath();
  for (const [x, y] of points) c.lineTo(x, y);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  }
}
export function disk(c: Ctx, x: number, y: number, r: number, color: string) {
  c.beginPath();
  c.arc(x, y, Math.max(0.01, r), 0, tau);
  c.fillStyle = color;
  c.fill();
}
export function panel(c: Ctx, x: number, y: number, w: number, h: number, color: string, r = 0) {
  c.fillStyle = color;
  if (r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  } else c.fillRect(x, y, w, h);
}
export function tone(c: Ctx, x: number, y: number, X: number, Y: number, ...colors: string[]) {
  const g = c.createLinearGradient(x, y, X, Y);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
export function ring(
  c: Ctx,
  x: number,
  y: number,
  r: number,
  color: string,
  line = 1,
  start = 0,
  end = tau,
) {
  c.beginPath();
  c.arc(x, y, Math.max(0.01, r), start, end);
  c.strokeStyle = color;
  c.lineWidth = line;
  c.stroke();
}
// Ten silhouettes, all centered in a unit em square.
export function glyph(
  c: Ctx,
  shape: number,
  x: number,
  y: number,
  size: number,
  rot: number,
  color: string,
  cut: string,
) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(size, size);
  switch (shape % 10) {
    case 0:
      for (let i = 0; i < 6; i++) {
        disk(c, 0, 0.31, 0.2, color);
        c.rotate(tau / 6);
      }
      disk(c, 0, 0, 0.19, color);
      disk(c, 0, 0, 0.115, cut);
      break;
    case 1:
      poly(
        c,
        [
          [-0.51, 0.5],
          [-0.23, -0.5],
          [0.03, 0.5],
        ],
        color,
      );
      poly(
        c,
        [
          [0.03, 0.5],
          [0.26, -0.5],
          [0.51, 0.5],
        ],
        color,
      );
      break;
    case 2:
      disk(c, 0, 0, 0.49, color);
      disk(c, 0.08, -0.14, 0.27, cut);
      break;
    case 3:
      for (let j = 0; j < 4; j++) {
        panel(c, -0.49, j * 0.24 - 0.48, 0.98, 0.16, color, 0.08);
      }
      break;
    case 4:
      for (let j = 0; j < 6; j++) {
        panel(c, -0.052, -0.49, 0.104, 0.98, color);
        c.rotate(tau / 12);
      }
      break;
    case 5:
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(-0.5, 0.49);
      c.lineTo(-0.5, 0);
      c.arc(0, 0, 0.5, Math.PI, tau);
      c.lineTo(0.5, 0.49);
      c.fill();
      disk(c, 0, 0, 0.2, cut);
      break;
    case 6:
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(-0.48, 0);
      c.bezierCurveTo(-0.14, -0.61, 0.18, -0.61, 0.48, 0);
      c.bezierCurveTo(0.18, 0.61, -0.14, 0.61, -0.48, 0);
      c.fill();
      disk(c, 0, 0, 0.15, cut);
      break;
    case 7:
      poly(
        c,
        [
          [0, -0.5],
          [0.48, 0],
          [0, 0.5],
          [-0.48, 0],
        ],
        color,
      );
      poly(
        c,
        [
          [0, -0.21],
          [0.18, 0],
          [0, 0.21],
          [-0.18, 0],
        ],
        cut,
      );
      break;
    case 8:
      for (let i = 0; i < 4; i++) {
        disk(c, -0.24, 0.24, 0.24, color);
        c.rotate(tau / 4);
      }
      break;
    default:
      for (let j = 0; j < 4; j++) {
        c.beginPath();
        c.arc(0.22, 0.22, 0.24, -Math.PI, Math.PI / 2);
        c.lineTo(0.22, 0.22);
        c.fillStyle = color;
        c.fill();
        c.rotate(tau / 4);
      }
  }
  c.restore();
}
export function paint(
  node: HTMLCanvasElement,
  state: Omit<Plate, "c" | "w" | "h">,
  draw: (r: Plate) => void,
) {
  const w = node.clientWidth,
    h = node.clientHeight;
  if (w <= 0 || h <= 0) return;
  const d = Math.min(devicePixelRatio, 1.8, 1830 / Math.max(w, h));
  const W = Math.round(w * d),
    H = Math.round(h * d);
  if (node.width !== W) node.width = W;
  if (node.height !== H) node.height = H;
  const c = node.getContext("2d", { alpha: false })!;
  c.save();
  c.setTransform(W / w, 0, 0, H / h, 0, 0);
  panel(c, 0, 0, w, h, state.s.colors[0]);
  c.translate(w / 2, h / 2);
  draw({ c, w, h, ...state });
  c.restore();
  node.dataset.ready = "yes";
}
