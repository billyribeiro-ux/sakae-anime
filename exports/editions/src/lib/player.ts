import { overlap, glide, progress, soften } from "./transition";
import type { Work, Draw } from "./spec";
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const composites = new WeakMap<CanvasRenderingContext2D, CanvasRenderingContext2D>();
const tau = 2 * Math.PI;
// Both sides of a transition keep running. The inbound shot starts before its cue
// and shares the same local time at the boundary.
export function render(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  proj: Work,
  draw: Draw,
  time: number,
  x: number,
  y: number,
  action: number,
  reduced = false,
  original = false,
) {
  const seq = proj.scenes;
  let i = 0,
    t = Math.min(time, proj.duration - 0.000001);
  while (i < seq.length - 1 && t >= seq[i].seconds) {
    t -= seq[i].seconds;
    i++;
  }
  const sub = (j: number, v: number, target = c) => {
    const c = target;
    c.save();
    c.fillStyle = proj.colors[0];
    c.fillRect(0, 0, w, h);
    const incoming = reduced ? 0 : overlap(seq[(j + seq.length - 1) % seq.length], original);
    draw(
      c,
      w,
      h,
      proj,
      seq[j],
      clamp((v + incoming) / (seq[j].seconds + incoming)),
      x,
      y,
      action,
      incoming,
    );
    c.restore();
  };
  const shot = seq[i];
  sub(i, t);
  const rem = shot.seconds - t;
  const span = overlap(shot, original);
  if (!reduced && rem < span) {
    const a = 1 - rem / span;
    const z = a * a * a * (10 + a * (6 * a - 15));
    const next = (i + 1) % seq.length;
    c.save();
    c.beginPath();
    const cut = shot.cut;
    if (!original || cut === "dissolve") {
      let layer = composites.get(c);
      if (!layer) {
        layer = document.createElement("canvas").getContext("2d")!;
        composites.set(c, layer);
      }
      if (layer.canvas.width !== c.canvas.width || layer.canvas.height !== c.canvas.height) {
        layer.canvas.width = c.canvas.width;
        layer.canvas.height = c.canvas.height;
      }
      layer.setTransform(c.getTransform());
      const phase = progress(a);
      layer.save();
      if (!original && cut === "slide") layer.scale(1 + 0.09 * (1 - phase), 1);
      if (!original && cut === "fold") {
        layer.translate(0, -h * 0.09 * (1 - phase));
        layer.scale(1, 1 + 0.09 * (1 - phase));
      }
      sub(next, -rem, layer);
      layer.restore();
      if (cut === "dissolve") c.globalAlpha = original ? z : a * a * (3 - 2 * a);
      else soften(layer, w, h, shot.motif ?? cut, phase);
      c.resetTransform();
      c.drawImage(layer.canvas, 0, 0);
      c.restore();
      return i;
    }
    switch (cut) {
      case "iris":
        c.arc(w * 0.5, h * 0.5, Math.hypot(w, h) * 0.505 * z, 0, tau);
        break;
      case "blinds":
        for (let j = 0; j < 9; j++) c.rect((j * w) / 9, 0, (w * z) / 9 + z, h);
        break;
      case "curtain":
        c.rect(w * (1 - z) * 0.5, 0, w * z, h);
        break;
      case "cutaway": {
        const b = (w + h) * z;
        c.moveTo(0, 0);
        c.lineTo(b, 0);
        c.lineTo(0, b);
        break;
      }
      case "aperture":
        c.rect(0, h * 0.5 * (1 - z), w, h * z);
        break;
      case "fan":
        c.moveTo(w / 2, h / 2);
        c.arc(w / 2, h / 2, w + h, -tau / 4, tau * (z - 0.25));
        break;
      case "bands":
        for (let j = 0; j < 8; j++) c.rect(j % 2 ? 0 : w * (1 - z), (j * h) / 8, w * z, h / 8 + 1);
        break;
      case "slide":
        c.translate(w * (1 - z), 0);
        c.rect(0, 0, w, h);
        break;
      case "fold":
        c.translate(0, -h * (1 - z));
        c.rect(0, 0, w, h);
        break;
      default:
        c.rect(0, 0, w, h);
    }
    c.clip();
    sub(next, -rem);
    c.restore();
  }
  return i;
}
interface Instrument {
  toggle?: (project: Work, on: boolean) => void;
  pulse?: (p: Work, index: number, time: number, on: boolean) => void;
  pick?: (
    p: Work,
    index: number,
    w: number,
    h: number,
    x: number,
    y: number,
    key: string,
  ) => boolean;
  silence?: (dispose: boolean) => void;
}
export function run(project: Work, draw: Draw, studio: Instrument = {}) {
  const el = <E extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as E;
  const canvas = el<HTMLCanvasElement>("screen"),
    c = canvas.getContext("2d", { alpha: false })!;
  const slider = el<HTMLInputElement>("timeline"),
    play = el("play"),
    act = el("act"),
    info = el<HTMLDialogElement>("about");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const seq = project.scenes;
  const style = el<HTMLSelectElement>("transitions");
  let original = false,
    velocity = 0;
  try {
    original = localStorage.folioTransition === "original";
  } catch {
    /* blocked storage is optional */
  }
  style.value = original ? "original" : "soft";
  style.onchange = () => {
    original = style.value === "original";
    velocity = 0;
    try {
      localStorage.folioTransition = style.value;
    } catch {
      /* keep the selection for this visit */
    }
    renderFrame();
  };
  const cues = seq.map((_, i) => seq.slice(0, i).reduce((a, b) => a + b.seconds, 0));
  let t = 0,
    x = 0.5,
    y = 0.5,
    action = 0,
    goal = 0,
    tx = x,
    ty = y,
    u = 0,
    last = 0,
    raf = 0,
    paused = reduced.matches,
    scene = -1;
  let w = 0,
    h = 0,
    drag = false,
    scrolling = false;
  const stamp = (v: number) =>
    Math.floor(v / 60) + ":" + String(Math.floor(v % 60)).padStart(2, "0");
  function renderFrame() {
    const i = render(c, w, h, project, draw, t, x, y, action, reduced.matches, original);
    if (i !== scene) {
      scene = i;
      el("shot").textContent = i + 1 + " / " + seq.length + "   ·   " + seq[i].name;
      canvas.dataset.scene = String(scene);
      tabs.forEach((b, j) => b.setAttribute("aria-current", String(i === j)));
    }
    studio.pulse?.(project, i, t - cues[i], !!goal && !paused && !info.open && !document.hidden);
    slider.value = String(t);
    el("elapsed").textContent = stamp(t) + " / " + stamp(project.duration);
  }
  function wake() {
    if (!raf && !document.hidden && !info.open) raf = requestAnimationFrame(tick);
  }
  function tick(now: number) {
    raf = 0;
    const dt = last ? Math.min(0.075, (now - last) * 0.001) : 0;
    last = now;
    const ease = (from: number, to: number) =>
      Math.abs(from - to) < 0.0001 || reduced.matches
        ? to
        : from + (to - from) * (1 - Math.exp(-dt * 12));
    x = ease(x, tx);
    y = ease(y, ty);
    action = ease(action, goal);
    if (scrolling) {
      if (original || reduced.matches) t = ease(t, u);
      else {
        const [position, speed] = glide(t, u, velocity, dt);
        t = Math.max(0, Math.min(project.duration, position));
        velocity = t === position ? speed : 0;
      }
      if (t === u) scrolling = false;
    } else if (!paused) t = (t + dt) % project.duration;
    renderFrame();
    if (!paused || scrolling || action !== goal || tx !== x || ty !== y) wake();
    else last = 0;
  }
  function size() {
    const ratio = Math.min(
      2,
      devicePixelRatio,
      2400 / Math.max(1, canvas.clientWidth, canvas.clientHeight),
    );
    w = Math.max(1, canvas.clientWidth);
    h = Math.max(1, canvas.clientHeight);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    renderFrame();
  }
  function state(v: boolean) {
    paused = v;
    play.textContent = v ? "Play" : "Pause";
    play.setAttribute("aria-label", v ? "Play" : "Pause");
    if (!paused) {
      scrolling = false;
      if (t >= project.duration) t = 0;
    }
    wake();
  }
  function seek(n: number) {
    scrolling = false;
    t = u = n;
    renderFrame();
    wake();
  }
  function steer(e: PointerEvent) {
    const b = canvas.getBoundingClientRect();
    tx = clamp((e.clientX - b.x) / w);
    ty = clamp((e.clientY - b.y) / h);
    wake();
  }
  function stop() {
    studio.silence?.(false);
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  }
  const tabs = seq.map((s, i) => {
    const b = document.createElement("button");
    b.textContent = i + 1 + "　" + s.name + "　·　" + stamp(s.seconds);
    b.onclick = () => {
      info.close();
      seek(cues[i]);
    };
    el("chapters").appendChild(b);
    return b;
  });
  act.textContent = project.action;
  act.onclick = () => {
    goal = 1 - goal;
    if (studio.pick) state(true);
    studio.toggle?.(project, !!goal);
    act.setAttribute("aria-pressed", String(!!goal));
    wake();
  };
  el("name").onclick = () => {
    stop();
    info.showModal();
  };
  el("close").onclick = () => info.close();
  info.onclose = wake;
  el("prev").onclick = () => seek(cues[(scene + seq.length - 1) % seq.length]);
  el("next").onclick = () => seek(cues[(scene + 1) % seq.length]);
  slider.max = String(project.duration);
  slider.oninput = () => {
    state(true);
    seek(slider.valueAsNumber);
  };
  play.onclick = () => state(!paused);
  function choose(key: string) {
    if (!studio.pick) return;
    state(true);
    scrolling = false;
    if (t > cues[scene] + seq[scene].seconds - overlap(seq[scene], original))
      t = cues[scene] + seq[scene].seconds * 0.48;
    if (studio.pick(project, scene, w, h, tx, ty, key)) {
      goal = action = 0;
      act.setAttribute("aria-pressed", "false");
      seek(cues[(scene + 1) % seq.length]);
    } else renderFrame();
  }
  canvas.onpointermove = steer;
  canvas.onpointerdown = (e) => {
    drag = true;
    canvas.setPointerCapture(e.pointerId);
    steer(e);
    choose("tap");
  };
  canvas.onlostpointercapture = () => {
    drag = false;
  };
  canvas.onpointerleave = () => {
    if (!drag) {
      tx = ty = 0.5;
      wake();
    }
  };
  canvas.onwheel = (e) => {
    if (e.ctrlKey || e.metaKey || info.open) return;
    e.preventDefault();
    state(true);
    u =
      project.duration *
      clamp(((scrolling ? u : t) + e.deltaY * (e.deltaMode ? 0.22 : 0.012)) / project.duration);
    if (!scrolling) velocity = 0;
    scrolling = true;
    wake();
  };
  document.onkeydown = (e) => {
    if (info.open || e.metaKey || e.ctrlKey || e.altKey || e.target === slider) return;
    if (studio.pick && e.target === canvas && ["w", "s", "a", "d", "Enter"].includes(e.key))
      choose(e.key);
    else if (e.key === "ArrowLeft") el("prev").click();
    else if (e.key === "ArrowRight") el("next").click();
    else if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) play.click();
    else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      ty = clamp(ty + (e.key === "ArrowUp" ? -0.15 : 0.15));
      wake();
    } else return;
    e.preventDefault();
  };
  const mode = () => state(reduced.matches);
  const observer = new ResizeObserver(size);
  observer.observe(canvas);
  reduced.addEventListener("change", mode);
  document.onvisibilitychange = () => (document.hidden ? stop() : wake());
  window.onpagehide = () => {
    stop();
    studio.silence?.(true);
    observer.disconnect();
    reduced.removeEventListener("change", mode);
  };
  window.onpageshow = () => {
    observer.observe(canvas);
    reduced.addEventListener("change", mode);
    wake();
  };
  size();
  state(paused);
  canvas.dataset.ready = "yes";
}
