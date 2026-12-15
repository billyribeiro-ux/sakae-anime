import * as T from "three";
import { stage, tau, type Score } from "./set";
import { portrait, player } from "./cast";
import { drive, goods } from "./objects";
import { spaces, exhibit } from "./spaces";
import { field } from "./field";
const { sin, cos, min, max } = Math;
export function lens(canvas: HTMLCanvasElement, s: Score) {
  const { category: cat, spec: f, cues, model: k } = s;
  const auto = cat === "auto",
    rig = cat === "rig",
    figure = cat === "character",
    architecture = cat === "architecture";
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: cat !== "engines" });
  if (!gl) {
    canvas.dataset.ready = "fallback";
    return;
  }
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: cat !== "engines",
  });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 44);
  const set = stage(s, scene);
  const shader = cat === "engines" ? field(set) : null;
  if (!shader) {
    const make = rig
      ? portrait
      : figure
        ? player
        : auto
          ? drive
          : architecture
            ? spaces
            : cat === "product"
              ? goods
              : exhibit;
    make(set);
  }
  let time = 0,
    p = 0,
    azimuth = 0,
    elevation = 0,
    detail = false,
    disposed = false;
  function paint() {
    if (disposed || gl?.isContextLost()) return;
    const t = (time * tau) / s.duration,
      v = t * s.cycles;
    const u = ((time / s.duration) * 6) % 6,
      j = Math.floor(u),
      mix = T.MathUtils.smoothstep(u - j, 0, 1);
    const spline = (i: number) => T.MathUtils.lerp(cues[j][i], cues[(j + 1) % 6][i], mix);
    const aspect = camera.aspect,
      offset = aspect > 1.22 ? (s.layout === 1 ? -0.21 : 0.21) : 0;
    const reveal = T.MathUtils.smoothstep(p, 0.011, 0.536),
      pan = T.MathUtils.smoothstep(p, 0.255, 0.929);
    const zoom = (detail ? 0.73 : 1) * (1 - 0.112 * reveal + 0.036 * pan + 0.026 * spline(2));
    const yaw = auto
      ? -0.731 + azimuth + 0.241 * sin(t) + 0.15 * spline(0) + 0.817 * pan
      : azimuth +
        0.28 * (f[1] - 0.51) +
        0.32 * sin(t) +
        0.16 * spline(0) +
        (rig || figure ? 0.476 : architecture ? 2.087 : 1.848) * pan;
    const tilt = auto
      ? 0.153
      : architecture
        ? 0.405
        : rig
          ? 0.021
          : figure
            ? 0.108
            : cat === "product" && k === 2
              ? 0.777
              : 0.219;
    const pitch = max(
      auto ? 0.041 : -0.368,
      min(1.219, elevation + tilt + 0.058 * spline(1) + 0.071 * sin(2 * t) + 0.169 * reveal),
    );
    if (shader) shader(aspect, (2.203 * zoom) / min(aspect, 1), offset, yaw, pitch, v);
    else {
      const height = auto ? 2.163 : architecture ? 2.948 : rig ? 2.913 : figure ? 2.663 : 2.546;
      const width = auto ? 2.866 : architecture ? 2.939 : rig ? 1.959 : figure ? 2.178 : 2.344;
      const distance = (max(height, width / aspect) * zoom) / 0.28674;
      const y = auto
        ? 0.017
        : rig
          ? -0.118
          : figure
            ? 0.147
            : cat === "product" && k === 9
              ? 0.31
              : 0;
      camera.position.set(
        distance * cos(pitch) * sin(yaw),
        distance * sin(pitch) + y,
        distance * cos(pitch) * cos(yaw),
      );
      camera.lookAt(0, y, 0);
      camera.setViewOffset(aspect * 1000, 1000, -500 * offset * aspect, -26, aspect * 1000, 1000);
      set.actions.forEach((act) => act(v, p, t, +detail));
    }
    renderer.render(scene, camera);
    if (canvas.dataset.ready !== "yes") canvas.dataset.ready = "yes";
  }
  function size() {
    const width = max(canvas.clientWidth, 1),
      height = max(canvas.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(min(devicePixelRatio, 1.6, (shader ? 1080 : 1650) / max(width, height)));
    renderer.setSize(width, height, false);
    paint();
  }
  const resize = new ResizeObserver(size);
  function lost() {
    canvas.dataset.ready = "fallback";
    dispose();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    resize.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    set.clean();
    renderer.dispose();
    if (!gl?.isContextLost()) renderer.forceContextLoss();
  }
  canvas.addEventListener("webglcontextlost", lost);
  resize.observe(canvas);
  size();
  return {
    dispose,
    update(seconds: number, scroll: number, x: number, y: number, close: boolean) {
      time = seconds;
      p = scroll;
      azimuth = x;
      elevation = y;
      detail = close;
      paint();
    },
  };
}
