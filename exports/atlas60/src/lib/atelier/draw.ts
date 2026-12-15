export type C = CanvasRenderingContext2D;
export interface Score {
  seed: number;
  category: string;
  title: string;
  tags: string[];
  collection: string;
  duration: number;
  mode: number;
  style: number;
  layout: number;
  inks: string[];
  cast: number[][];
  bits: number[];
  track: number[][];
  subject: string;
  form: string;
  words: string[];
}
export interface Frame {
  s: Score;
  c: C;
  w: number;
  h: number;
  r: number;
  t: number;
  p: number;
  x: number;
  y: number;
  alt: boolean;
}
export const { PI, sin, cos, pow, abs, floor, max, min, sqrt, round } = Math,
  D = 2 * PI;
export function rand(i: number) {
  const n = sin(i * 478.231) * 50947.187;
  return n - floor(n);
}
export const ease = (x: number) => x * x * (3 - 2 * x);
export function camera(s: Score, p: number) {
  const i = min(3, floor(4 * p)),
    f = ease(p * 4 - i);
  return s.track[i].map((v, j) => v * (1 - f) + s.track[i + 1][j] * f);
}
export function dot(c: C, f: string, x: number, y: number, r: number, b = r, a = 0) {
  c.fillStyle = f;
  c.beginPath();
  c.ellipse(x, y, r, b, a, 0, D);
  c.fill();
}
export function rect(c: C, f: string, x: number, y: number, w: number, h: number) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
export function line(c: C, f: string, x: number, y: number, X: number, Y: number, d = 1) {
  c.strokeStyle = f;
  c.lineWidth = d;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.stroke();
}
export function poly(c: C, f: string, ...a: number[]) {
  c.fillStyle = f;
  c.beginPath();
  c.moveTo(a[0], a[1]);
  for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
  c.closePath();
  c.fill();
}
export function gradient(c: C, h: number, ...a: string[]) {
  const g = c.createLinearGradient(0, 0, 0, h);
  a.forEach((f, i) => g.addColorStop(i / (a.length - 1), f));
  c.fillStyle = g;
}
export function ring(c: C, f: string, x: number, y: number, r: number, d: number, a = 0, b = D) {
  c.beginPath();
  c.arc(x, y, r, a, b);
  c.strokeStyle = f;
  c.lineWidth = d;
  c.stroke();
}
export function form(c: C, f: string, path: string) {
  c.fillStyle = f;
  c.fill(new Path2D(path));
}
export function noise(el: HTMLDivElement) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 192;
  const ctx = tile.getContext("2d")!,
    d = ctx.createImageData(192, 192);
  for (let i = 0; i < d.data.length; i += 4) {
    d.data[i] = d.data[i + 1] = d.data[i + 2] = 255 * rand(i);
    d.data[i + 3] = 255;
  }
  ctx.putImageData(d, 0, 0);
  el.style.backgroundImage = "url(" + tile.toDataURL() + ")";
}
