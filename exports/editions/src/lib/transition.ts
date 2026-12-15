import type { Shot } from "./spec";

export function overlap(shot: Shot, original = false) {
  return original ? shot.blend : Math.min(Math.round(shot.blend * 132) / 100, shot.seconds * 0.36);
}
// Exact solution of a critically damped spring for a constant scroll destination.
// Carry velocity across wheel events, so repeated small deltas do not restart the ease.
export function glide(time: number, target: number, velocity: number, dt: number) {
  const rate = 16,
    delta = time - target,
    b = velocity + rate * delta,
    e = Math.exp(-rate * dt);
  const position = target + (delta + b * dt) * e;
  const speed = (velocity - rate * b * dt) * e;
  if (Math.abs(position - target) < 0.0005 && Math.abs(speed) < 0.005) return [target, 0];
  return [position, speed];
}
const smooth = (a: number) => a * a * (3 - 2 * a);
export const progress = (a: number) => 0.54 * a + 0.46 * smooth(a);
const tau = Math.PI * 2;
function distance(cut: string, x: number, y: number, w: number, h: number) {
  const dx = (x - 0.5) * w,
    dy = (y - 0.5) * h;
  const d = (Math.hypot(dx, dy) * 2) / Math.hypot(w, h);
  const a = Math.atan2(dy, dx);
  switch (cut) {
    case "tunnel":
      return Math.hypot(2 * x - 1, Math.min(0, 2 * y - 1)) / Math.SQRT2;
    case "crossing":
      return ((x * 3 + y + 0.22 * Math.sin(y * 12)) / 4.22) * 0.94 + 0.06;
    case "surf":
      return 0.12 + 0.76 * (1 - y) + 0.085 * Math.sin(10 * x + y * 3) + 0.03 * Math.cos(x * 28);
    case "bubble":
      return Math.min(
        d,
        Math.hypot(x - 0.15, y - 0.62) * 1.6 + 0.17,
        Math.hypot(x - 0.86, y - 0.26) * 1.7 + 0.24,
      );
    case "bloom":
      return d * (0.79 + 0.21 * Math.cos(7 * a + 3 * d));
    case "leaf":
      return (Math.abs(x - 0.5) + Math.abs(y - 0.5)) * (0.92 + 0.08 * Math.cos((x + y) * 29));
    case "umbra":
      return Math.hypot(dx - 0.9 * w, dy) / Math.hypot(1.4 * w, 0.5 * h);
    case "halo":
      return 1 - d;
    case "skyline":
      return 0.78 * (1 - y) + 0.11 * (1 + Math.cos(4.5 * Math.floor(x * 17)));
    case "arcade":
      return 0.72 * x + 0.28 * Math.hypot(((x * 5) % 1) - 0.5, Math.min(0, y - 0.58));
    case "diamond":
      return Math.abs(x - 0.5) * 1.25 + Math.abs(y - 0.5) * 0.75;
    case "ribbon":
      return 0.12 + 0.76 * x + 0.12 * Math.sin(8 * y + Math.cos(6 * x));
    case "plume":
      return 0.07 + 0.72 * y + 0.14 * x + 0.07 * Math.sin(21 * x - 12 * y);
    case "wings":
      return 0.56 * Math.abs(2 * x - 1) + 0.44 * y;
    case "wake":
      return 0.75 * Math.abs(2 * x - 1) + 0.25 * (1 - y);
    case "canvas":
      return 0.72 * (1 - x) + 0.28 * y * y;

    case "iris":
      return (Math.hypot(dx, dy) * 2) / Math.hypot(w, h);
    case "curtain":
      return Math.abs(x * 2 - 1);
    case "aperture":
      return Math.abs(y * 2 - 1);
    case "cutaway":
      return (x * w + y * h) / (w + h);
    case "blinds":
      return Math.abs(2 * ((x * 9) % 1) - 1);
    case "bands":
      return 0.5 + (x - 0.5) * Math.tanh(3.6 * Math.sin(y * tau * 4));
    case "fan":
      return Math.abs(Math.atan2(dx, -dy)) / Math.PI;
    case "slide":
      return 1 - x;
    default:
      return y;
  }
}
// Cache geometry once per edit. The small alpha field is bilinearly enlarged,
// leaving both source images at their full resolution and text in sharp focus.
function field(cut: string, w: number, h: number) {
  const canvas = document.createElement("canvas");
  const W = (canvas.width = 240),
    H = (canvas.height = 180);
  const ctx = canvas.getContext("2d")!;
  const pixels = ctx.createImageData(W, H);
  const values = new Float32Array(W * H);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++)
      values[j * W + i] = distance(cut, (i + 0.5) / W, (j + 0.5) / H, w, h);
  return { w, h, cut, ctx, pixels, values };
}
const fields = new WeakMap<CanvasRenderingContext2D, ReturnType<typeof field>>();
export function soften(
  layer: CanvasRenderingContext2D,
  w: number,
  h: number,
  cut: string,
  z: number,
) {
  let mask = fields.get(layer);
  if (!mask || mask.cut !== cut || mask.w !== w || mask.h !== h) {
    mask = field(cut, w, h);
    fields.set(layer, mask);
  }
  const { pixels, values, ctx } = mask;
  const feather = cut === "blinds" || cut === "bands" ? 0.42 : 0.27;
  const edge = z * (1 + feather);
  for (let i = 0; i < values.length; i++) {
    const v = (edge - values[i]) / feather;
    pixels.data[4 * i + 3] = v <= 0 ? 0 : v >= 1 ? 255 : 255 * smooth(v);
  }
  ctx.putImageData(pixels, 0, 0);
  layer.save();
  layer.resetTransform();
  layer.globalCompositeOperation = "destination-in";
  layer.imageSmoothingEnabled = true;
  layer.drawImage(ctx.canvas, 0, 0, layer.canvas.width, layer.canvas.height);
  layer.restore();
}
