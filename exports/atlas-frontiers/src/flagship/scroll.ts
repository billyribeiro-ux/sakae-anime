import type { Entry } from "./art";
import { clamp, smooth, illustrator } from "./illustration";

function iris(p: number, style: number) {
  const a = 100 * (1 - p),
    b = 50 * (1 - p);
  switch (style % 10) {
    case 0:
      return "inset(" + a + "% 0 0)";
    case 1:
      return "polygon(0 0," + 119 * p + "% 0," + (119 * p - 19) + "% 100%,0 100%)";
    case 2:
      return "inset(" + b + "% " + b + "% round " + b + "%)";
    case 3:
      return "inset(0 " + a + "% 0 0)";
    case 4:
      return "circle(" + p * 78 + "% at 50% 50%)";
    case 5:
      return "inset(" + b + "% 0)";
    case 6:
      return "inset(0 " + b + "%)";
    case 7:
      return "polygon(0 0," + 200 * p + "% 0,0 " + 200 * p + "%)";
    case 8:
      return "inset(0 0 0 " + a + "%)";
    default:
      return "circle(" + p * 105 + "% at 74% 65%)";
  }
}

// Position comes only from native scroll. Read geometry before painting to avoid
// measuring a layer after it has been transformed or changed by a previous write.
export function score(root: HTMLElement, s: Entry) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const header = find(".bar"),
    stage = find(".hero"),
    opening = find(".opening"),
    reveal = find(".reveal"),
    photo = find(".shutter"),
    art = find<HTMLCanvasElement>(".engraving");
  const render = illustrator(art, s);
  const overlay = find(".plate"),
    hint = find(".scroll-cue");
  const caption = [...root.querySelectorAll<HTMLElement>(".cueword")];
  const film = find<HTMLVideoElement>("video");
  const sections = [...root.querySelectorAll<HTMLElement>(".chapter:not(.opening)")];
  const movie = find(".chapter.film");
  const reel = find(".film .visual");
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    enabled = false,
    live = true,
    manual = false,
    last = -1,
    desired = 0,
    dirty = true;
  let clips: number[] = [];
  function seek() {
    if (
      !enabled ||
      manual ||
      !film.paused ||
      film.seeking ||
      !(film.duration > 0) ||
      !Number.isFinite(film.duration)
    )
      return;
    const target = desired * Math.max(0, film.duration - 0.075);
    if (Math.abs(film.currentTime - target) > 0.047) film.currentTime = target;
  }
  function timecode() {
    if (manual && film.duration > 0)
      movie.style.setProperty("--played", String(film.currentTime / film.duration));
  }
  function handover() {
    manual = true;
    timecode();
  }
  function resume() {
    manual = false;
    movie.style.removeProperty("--played");
    request();
  }
  function update() {
    frame = 0;
    if (!enabled || !live) return;
    const h = innerHeight;
    const origin = opening.getBoundingClientRect();
    const bar = header.offsetHeight;
    const tall = Math.max(0, stage.offsetHeight - (h - bar));
    const run = Math.max(1, opening.offsetHeight - stage.offsetHeight);
    const p = clamp((bar - origin.top - tall) / run);
    const rects = sections.map((n) => n.getBoundingClientRect());
    const filmBox = movie.getBoundingClientRect();
    const reelHeight = reel.offsetHeight;
    const playhead = clamp(1 - (filmBox.bottom - bar - reelHeight) / Math.max(1, h * 1.08));
    if (p !== last || dirty) {
      stage.style.top = bar - tall + "px";
      stage.style.setProperty("--p", String(p));
      stage.style.setProperty("--depart", String(smooth(p, 0, 0.34)));
      stage.style.setProperty("--enter", String(smooth(p, 0.065, 0.28)));
      stage.style.setProperty("--second", String(smooth(p, 0.42, 0.94)));
      reveal.style.clipPath = iris(smooth(p, 0.012, 0.33), s.design);
      photo.style.clipPath = iris(smooth(p, 0.47, 0.91), s.design + 3);
      const sweep = clamp((p - 0.075) / 0.91);
      if (p > 0.01) render(sweep);
      caption.forEach((el, j) => {
        const weight =
          smooth(p, 0.11 + j * 0.25, 0.21 + j * 0.25) *
          (j === 2 ? 1 : 1 - smooth(p, 0.348 + j * 0.25, 0.435 + j * 0.25));
        el.style.opacity = String(weight);
        el.style.transform = "translateY(" + (1 - weight) * (p > 0.31 + j * 0.25 ? -48 : 48) + "%)";
      });
      hint.style.opacity = String(1 - smooth(p, 0.01, 0.14));
      overlay.dataset.stage = p > 0.35 ? "covered" : "visible";
      stage.querySelector<HTMLElement>(".lede")!.inert = p > 0.34;
      last = p;
    }
    rects.forEach((box, i) => {
      const phase = (h - box.top) / (h + box.height);
      const pos = clamp(phase);
      if (!dirty && clips[i] === pos) return;
      clips[i] = pos;
      const enter = smooth(box.top / h, 0.97, 0.19);
      const exit = smooth(box.bottom / h, 0.64, 0.02);
      const n = sections[i];
      n.style.setProperty("--rise", String(1 - enter));
      n.style.setProperty("--fall", String(exit));
      n.style.setProperty("--travel", String(pos));
      n.style.setProperty("--sign", (s.design + i) % 2 ? "1" : "-1");
      n.style.setProperty("--read", String(smooth(pos, 0.04, 0.89)));
    });
    dirty = false;
    if (filmBox.top < h && filmBox.bottom > 0) {
      desired = playhead;
      movie.style.setProperty("--reel", String(playhead));
      movie.style.setProperty(
        "--wide",
        String(smooth(playhead, 0, 0.46) * (1 - smooth(playhead, 0.75, 1) * 0.5)),
      );
      seek();
    }
  }
  function request() {
    if (live && enabled && !frame) frame = requestAnimationFrame(update);
  }
  function resize() {
    dirty = true;
    request();
  }
  function toggle() {
    enabled = !media.matches;
    root.classList.toggle("motion", enabled);
    if (enabled) {
      resize();
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    last = -1;
    stage.querySelector<HTMLElement>(".lede")!.inert = false;
    overlay.dataset.stage = "visible";
    stage.style.removeProperty("top");
  }
  const size = new ResizeObserver(resize);
  size.observe(root);
  size.observe(stage);
  for (const el of sections) size.observe(el);
  media.addEventListener("change", toggle);
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  film.addEventListener("timeupdate", timecode);
  film.addEventListener("seeked", seek);
  film.addEventListener("loadedmetadata", request);
  film.addEventListener("play", handover);
  film.addEventListener("pointerdown", handover);
  film.addEventListener("keydown", handover);
  root.addEventListener("manual-film", handover);
  root.addEventListener("auto-film", resume);
  toggle();
  return () => {
    live = false;
    cancelAnimationFrame(frame);
    size.disconnect();
    media.removeEventListener("change", toggle);
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pageshow", resize);
    film.removeEventListener("timeupdate", timecode);
    film.removeEventListener("seeked", seek);
    film.removeEventListener("loadedmetadata", request);
    film.removeEventListener("play", handover);
    film.removeEventListener("pointerdown", handover);
    film.removeEventListener("keydown", handover);
    root.removeEventListener("manual-film", handover);
    root.removeEventListener("auto-film", resume);
  };
}
