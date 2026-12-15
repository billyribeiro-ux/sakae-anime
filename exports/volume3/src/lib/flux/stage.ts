import { shader } from "./shaders";
import { cloth, waves } from "./material";
import { particles } from "./particles";
import { field, generator } from "./current";
export interface Score {
  title: string;
  category: string;
  collection: string;
  description: string;
  tags: string[];
  duration: number;
  family: number;
  style: number;
  color: string[];
  seed: number;
  shape: number[];
  sources: number[][];
  frame: number;
  steps: number;
  cues: number[];
}
function currents(ctx: CanvasRenderingContext2D, s: Score) {
  let worker: Worker | undefined, grain: ImageBitmap | undefined;
  if (typeof OffscreenCanvas !== "undefined" && typeof Worker !== "undefined") {
    try {
      worker = new Worker(new URL("./field.worker.ts", import.meta.url), { type: "module" });
      worker.onmessage = ({ data }: { data: ImageBitmap }) => {
        grain = data;
        ctx.canvas.dataset.worker = "offscreen";
        worker?.terminate();
      };
      worker.postMessage(JSON.parse(JSON.stringify(s)));
    } catch {
      worker?.terminate();
    }
  }
  return {
    close() {
      worker?.terminate();
      grain?.close();
    },
    draw(t: number, p: number, x: number, y: number) {
      if (grain) {
        const width = ctx.canvas.width,
          height = ctx.canvas.height,
          size = Math.max(width, height);
        ctx.drawImage(grain, (width - size) / 2, (height - size) / 2, size, size);
      }
      field(ctx, s, t, p, x, y);
    },
  };
}
function simulation(canvas: HTMLCanvasElement, s: Score) {
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const random = generator(s.seed);
  const motes = Array.from({ length: 520 }, () => [random(), random(), random()]);
  const scene = [particles, cloth, waves, currents][s.family - 5](ctx, s, random);
  return {
    close() {
      if ("close" in scene && typeof scene.close === "function") scene.close();
    },
    draw(t: number, p: number, x: number, y: number) {
      const w = canvas.width,
        h = canvas.height,
        size = Math.min(w, h);
      const cx = w * (0.48 + Math.cos(t) * 0.1),
        cy = h * (0.45 + Math.sin(t) * 0.09);
      const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.78);
      light.addColorStop(0, s.color[1]);
      light.addColorStop(1, s.color[0]);
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = s.color[4];
      for (const [a, b, r] of motes) {
        ctx.globalAlpha = r * 0.41;
        const side = size * (0.00066 + 0.0016 * r);
        ctx.fillRect(
          a * w + side * 8 * Math.sin(t + b * 7),
          b * h + side * 13 * Math.cos(t + a * 8),
          side,
          side,
        );
      }
      ctx.globalAlpha = 1;
      scene.draw(t, p, x, y);
    },
  };
}
export function stage(canvas: HTMLCanvasElement, s: Score) {
  const layer = canvas.parentElement!;
  const lost = () => {
    layer.dataset.ready = "fallback";
  };
  const scene = s.family < 5 ? shader(canvas, s) : simulation(canvas, s);
  if (!scene) {
    lost();
    return;
  }
  canvas.addEventListener("webglcontextlost", lost);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let tx = 0.5,
    ty = 0.5,
    x = 0.5,
    y = 0.5,
    phase = 0,
    p = 0,
    disposed = false;
  const render = () => {
    if (disposed || layer.dataset.ready === "fallback") return;
    const k = reduced.matches ? 1 : 0.2;
    x += (tx - x) * k;
    y += (ty - y) * k;
    scene.draw(phase, p, x, y);
    layer.dataset.ready = "yes";
  };
  const fit = () => {
    const w = layer.clientWidth,
      h = layer.clientHeight;
    const cap = [530, 790, 875, 610, 990, 1050, 1080, 740, 1050][s.family] * 1000;
    const d = Math.min(devicePixelRatio, 2, Math.sqrt(cap / Math.max(1, w * h)));
    const rw = Math.max(2, Math.round(w * d)),
      rh = Math.max(2, Math.round(h * d));
    if (canvas.width !== rw || canvas.height !== rh) {
      canvas.width = rw;
      canvas.height = rh;
      render();
    }
  };
  const resize = new ResizeObserver(fit);
  resize.observe(layer);
  const move = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    tx = (event.clientX - box.left) / box.width;
    ty = (event.clientY - box.top) / box.height;
    if (reduced.matches || layer.dataset.paused === "true") render();
  };
  const reset = () => {
    tx = ty = 0.5;
  };
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", move);
  canvas.addEventListener("pointerleave", reset);
  return {
    update(time: number, progress: number) {
      phase = (time / s.duration + s.shape[10]) * 2 * Math.PI;
      const [a, b] = s.cues;
      const f =
        progress < a
          ? progress / a
          : progress < b
            ? 1 + (progress - a) / (b - a)
            : 2 + (progress - b) / (1 - b);
      const q = f % 1;
      p = (Math.floor(f) + q * q * (3 - 2 * q)) / 3;
      if (layer.dataset.ready) render();
      else fit();
    },
    close() {
      disposed = true;
      resize.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("webglcontextlost", lost);
      scene.close();
      canvas.width = canvas.height = 1;
    },
  };
}
