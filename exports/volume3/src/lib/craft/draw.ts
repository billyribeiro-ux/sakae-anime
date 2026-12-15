export interface Score {
  title: string;
  category: string;
  collection: string;
  description: string;
  word: string;
  edition: number;
  family: number;
  kind: number;
  colors: string[];
  profile: number[][];
  steps: number[][];
  strokes: number[][];
  bpm: number;
  shift: number;
  chord: number[];
  density: number;
  form: number;
  angle: number;
  duration: number;
}
export interface Input {
  score: Score;
  progress: number;
  paused: boolean;
  time: number;
}
export type C = CanvasRenderingContext2D;
export const TAU = Math.PI * 2,
  clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(x, b));
export function line(c: C, x: number, y: number, u: number, v: number) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.stroke();
}
export function disc(c: C, x: number, y: number, r: number) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
}
export function box(c: C, x: number, y: number, w: number, h: number, r = 0) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
export function grid(c: C, w: number, h: number, ink: string, spacing: number) {
  c.fillStyle = ink + "47";
  for (let y = (h / 2) % spacing; y < h; y += spacing)
    for (let x = (w / 2) % spacing; x < w; x += spacing) c.fillRect(x, y, 1.3, 1.3);
}
export function paint(node: HTMLCanvasElement, render: (c: C, w: number, h: number) => void) {
  const c = node.getContext("2d")!;
  const w = node.clientWidth,
    h = node.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(2, devicePixelRatio, 2304 / Math.max(w, h));
  if (node.width !== Math.round(w * ratio) || node.height !== Math.round(h * ratio)) {
    node.width = Math.round(w * ratio);
    node.height = Math.round(h * ratio);
  }
  c.save();
  c.setTransform(node.width / w, 0, 0, node.height / h, 0, 0);
  c.clearRect(0, 0, w, h);
  render(c, w, h);
  c.restore();
  node.dataset.ready = "yes";
}
export function save(node: HTMLCanvasElement, name: string) {
  const link = document.createElement("a");
  link.href = node.toDataURL("image/png");
  link.download = name + ".png";
  link.click();
}
