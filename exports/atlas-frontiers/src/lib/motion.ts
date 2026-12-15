import type { Site } from "./site";
import { lens } from "./lens";
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export function present(node: HTMLElement, s: Site) {
  const canvas = node.querySelector<HTMLCanvasElement>("[data-gl]");
  const video = node.querySelector<HTMLVideoElement>("[data-film]");
  const quiet = reduced();
  const dispose = canvas ? lens(canvas, s, quiet) : null;
  const heading = node.querySelector("h1");
  const intro =
    !quiet &&
    heading?.animate(
      [
        { opacity: 0.08, translate: "0 0.22em", clipPath: "inset(0 0 90% 0)" },
        { opacity: 1, translate: "0 0", clipPath: "inset(0 0 0 0)" },
      ],
      { duration: 870 + s.variant * 25, easing: "cubic-bezier(.19,.9,.24,1)" },
    );
  if (intro) intro.id = "headline-arrival";
  let visible = false,
    manual = false;
  function playback() {
    if (!video) return;
    if (visible && !manual && !quiet && !document.hidden)
      void video.play().catch(() => {
        video.controls = true;
      });
    else video.pause();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    playback();
  });
  const paused = () => {
    if (visible && !document.hidden) manual = true;
  };
  const playing = () => {
    manual = false;
  };
  if (video) {
    video.muted = true;
    video.controls = s.area < 10;
    video.addEventListener("pause", paused);
    video.addEventListener("play", playing);
    observer.observe(video);
    document.addEventListener("visibilitychange", playback);
  }
  return () => {
    dispose?.();
    if (intro) intro.cancel();
    observer.disconnect();
    document.removeEventListener("visibilitychange", playback);
    if (video) {
      video.removeEventListener("pause", paused);
      video.removeEventListener("play", playing);
      video.pause();
    }
  };
}

export async function glyph(canvas: HTMLCanvasElement, index: number) {
  const { RuntimeLoader } = await import("@rive-app/canvas");
  RuntimeLoader.setWasmUrl("/rive.wasm");
  RuntimeLoader.setWasmFallbackUrl("/rive_fallback.wasm");
  const [rive, bytes] = await Promise.all([
    RuntimeLoader.awaitInstance(),
    fetch("/marks/" + index + ".riv").then((r) => r.arrayBuffer()),
  ]);
  const file = await rive.load(new Uint8Array(bytes), undefined, false);
  const board = file.defaultArtboard();
  const renderer = rive.makeRenderer(canvas);
  const move = new rive.LinearAnimationInstance(board.animationByName("Open"), board);
  let position = 0,
    frame = 0;
  function draw() {
    move.time = (position * 32) / 60;
    move.apply(1);
    board.advance(0);
    renderer.clear();
    renderer.save();
    board.draw(renderer);
    renderer.restore();
    rive.resolveAnimationFrame();
  }
  draw();
  canvas.dataset.rive = "ready";
  return {
    set(open: boolean) {
      cancelAnimationFrame(frame);
      const start = performance.now(),
        initial = position,
        target = Number(open);
      function run(now: number) {
        const p = reduced()
          ? 1
          : Math.min(1, (now - start) / (540 * Math.abs(initial - target) || 1));
        position = initial + (target - initial) * p;
        draw();
        if (p < 1) frame = requestAnimationFrame(run);
        else canvas.dataset.rive = open ? "open" : "closed";
      }
      run(start);
    },
    destroy() {
      cancelAnimationFrame(frame);
      move.delete();
      board.delete();
      file.unref();
      renderer.delete();
    },
  };
}
