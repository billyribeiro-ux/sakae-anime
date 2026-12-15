export type Score = {
  title: string;
  collection: string;
  category: string;
  tags: string[];
  duration: number;
  mode: number;
  wind: number;
  layout: number;
  style: number;
  palette: string[];
  cast: number[][];
  seed: number;
  acts: string[];
  cuts: number[];
  path: number[][];
  film?: { file: string; name: string; vectors: string; frames: number };
};
export type Lens = { t: number; p: number; x: number; y: number };
export type C = CanvasRenderingContext2D;
export const { PI, cos, sin, abs, hypot, min, max, floor, sqrt } = Math,
  D = 2 * PI;
export function dot(c: C, f: string, x: number, y: number, r: number, b = r, a = 0) {
  c.fillStyle = f;
  c.beginPath();
  c.ellipse(x, y, r, b, a, 0, D);
  c.fill();
}
export function poly(c: C, f: string, ...pts: number[]) {
  c.fillStyle = f;
  c.beginPath();
  c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  c.fill();
}
export function line(c: C, f: string, x: number, y: number, a: number, b: number, d = 1) {
  c.strokeStyle = f;
  c.lineWidth = d;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.stroke();
}
export function box(c: C, f: string, x: number, y: number, w: number, h: number) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
export function noise(x: number) {
  const z = sin(x * 27.9187) * 39255.43;
  return z - floor(z);
}
export function blend(x: number) {
  return x * x * (3 - 2 * x);
}
export function route(s: Score, p: number) {
  const j = p < s.cuts[1] ? 0 : p < s.cuts[2] ? 1 : 2,
    q = blend((p - s.cuts[j]) / (s.cuts[j + 1] - s.cuts[j]));
  return s.path[j].map((x, i) => x * (1 - q) + s.path[j + 1][i] * q);
}
export function gradient(c: C, h: number, ...pal: string[]) {
  const g = c.createLinearGradient(0, 0, 0, h);
  pal.forEach((f, i) => g.addColorStop(i / (pal.length - 1), f));
  c.fillStyle = g;
}
export function random(seed: number) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
}
