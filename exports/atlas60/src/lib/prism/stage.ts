import { lighting } from "./light";
import { river } from "./fluid";
import { compute } from "./compute";
import { splats, fracture, flock } from "./forms";
import { TAU, type Recipe, type Paint } from "./recipe";
const engines: Record<string, (canvas: HTMLCanvasElement, r: Recipe) => Paint | undefined> = {
  fluid: river,
  compute,
  splats,
  fracture,
  flock,
};
export function mountStage(canvas: HTMLCanvasElement, r: Recipe) {
  const parent = canvas.parentElement!;
  const engine = (engines[r.category] ?? lighting)(canvas, r);
  function lost() {
    parent.dataset.ready = "fallback";
  }
  if (!engine) {
    lost();
    return;
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let live = true,
    tx = 0.5,
    ty = 0.5,
    x = 0.5,
    y = 0.5,
    t = 0,
    p = 0,
    paused = false,
    first = true;
  const draw = () => {
    if (!live || parent.dataset.ready === "fallback") return;
    const rate = reduced.matches || paused ? 1 : 0.16;
    x += (tx - x) * rate;
    y += (ty - y) * rate;
    engine.draw({ t, p, x, y });
    first = false;
    parent.dataset.ready = "yes";
  };
  const fit = () => {
    const w = parent.clientWidth,
      h = parent.clientHeight;
    const cap =
      ({ transport: 455000, volume: 395000, material: 830000 } as Record<string, number>)[
        r.category
      ] ?? 990000;
    const scale = Math.min(devicePixelRatio, 2, Math.sqrt(cap / Math.max(1, w * h)));
    const width = Math.max(2, Math.round(w * scale)),
      height = Math.max(2, Math.round(h * scale));
    if (first || width !== canvas.width || height !== canvas.height) {
      canvas.width = width;
      canvas.height = height;
      draw();
    }
  };
  const watcher = new ResizeObserver(fit);
  watcher.observe(parent);
  function point(e: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    tx = (e.clientX - box.left) / box.width;
    ty = (e.clientY - box.top) / box.height;
    if (paused || reduced.matches) draw();
  }
  function steer(e: KeyboardEvent) {
    const i = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].indexOf(e.key);
    if (i < 0 || e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    tx = i === 4 ? 0.5 : Math.max(0, Math.min(1, tx + [-0.09, 0.09, 0, 0][i]));
    ty = i === 4 ? 0.5 : Math.max(0, Math.min(1, ty + [0, 0, -0.09, 0.09][i]));
    draw();
  }
  canvas.addEventListener("pointermove", point);
  canvas.addEventListener("pointerdown", point);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("keydown", steer);
  return {
    update(time: number, progress: number, frozen: boolean) {
      paused = frozen;
      t = TAU * (time / r.duration + r.traits[13]);
      const [a, b] = r.cuts;
      const v =
        progress < a
          ? progress / a
          : progress < b
            ? 1 + (progress - a) / (b - a)
            : 2 + (progress - b) / (1 - b);
      const f = v % 1;
      p = (Math.floor(v) + f * f * (3 - 2 * f)) / 3;
      if (first) fit();
      else draw();
    },
    close() {
      live = false;
      watcher.disconnect();
      canvas.removeEventListener("pointermove", point);
      canvas.removeEventListener("pointerdown", point);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("keydown", steer);
      engine.close?.();
      canvas.width = canvas.height = 1;
    },
  };
}
