import * as T from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { orrery } from "./orrery";
import { atelier, type Score } from "./atelier";

const { cos, sin, PI } = Math;
export function lens(canvas: HTMLCanvasElement, s: Score, vr: (label: string) => void) {
  const { mode: k, palette: c, form: f, angle: lean } = s;
  const spatial = k > 24,
    dof = k >= 15 && k <= 19;
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: !dof,
    powerPreference: "high-performance",
  });
  if (!context) {
    canvas.dataset.ready = "fallback";
    return;
  }
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: false, antialias: !dof });
  const scene = new T.Scene();
  scene.background = new T.Color(c[0]);
  scene.fog = new T.FogExp2(c[0], spatial ? 0.054 + 0.024 * f[12] : dof ? 0.072 : 0.024);
  const rig = new T.Group();
  const camera = new T.PerspectiveCamera(39, 1, 0.079, 88);
  scene.add(rig);
  rig.add(camera);
  const key = new T.DirectionalLight(0xfff2dc, 3.3);
  const rim = new T.DirectionalLight(c[3], 3.3);
  const edge = new T.DirectionalLight(0xcce4ff, 2.1);
  const lamp = new T.PointLight(c[2], 14, 11);
  scene.add(key, rim, edge, lamp, new T.HemisphereLight(0xfff8f2, 0x9f92af, 1.42));
  const studio = s.finish === "orrery";
  const model = studio ? orrery(scene, renderer, key, rim, edge, lamp) : atelier(s, scene);
  let composer: EffectComposer | undefined, bokeh: BokehPass | undefined;
  if (dof) {
    composer = new EffectComposer(renderer);
    bokeh = new BokehPass(scene, camera, {
      focus: 6,
      aperture: 0.0045 + 0.004 * f[13],
      maxblur: 0.017,
    });
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(bokeh);
    composer.addPass(new OutputPass());
  }
  let dead = false,
    session: XRSession | undefined,
    waiting = false;
  let time = 0,
    progress = 0,
    yaw = 0,
    pitch = 0;
  function paint() {
    if (dead || context?.isContextLost()) return;
    const t = (time / s.duration) * 2 * PI,
      v = t * s.tempo,
      p = progress;
    model.cues.forEach((cue) => cue(v, p, t));
    if (!studio) {
      key.position.set(-4 + 1.9 * cos(t), 3 + 6 * f[14], 5);
      rim.position.set(4, 3, -6);
      edge.position.set(2, -2, -3);
      lamp.position.set(3 * cos(v), 1.56 * sin(v), spatial ? 3 - 24 * p : 2);
    }
    if (studio) {
      const wide = camera.aspect > 1.22;
      const a = yaw + 0.29 + 0.11 * sin(t) - 0.84 * T.MathUtils.smootherstep(p, 0, 1);
      const tilt = T.MathUtils.clamp(0.26 + pitch + 0.046 * sin(2 * t) + 0.23 * p, 0.08, 1.18);
      const distance = Math.max(
        6.87 - 0.28 * p + 0.09 * cos(t) + 0.65 * Math.max(0, tilt - 0.5),
        7.62 / camera.aspect,
      );
      rig.position.set(
        distance * cos(tilt) * sin(a),
        distance * sin(tilt) - 0.12,
        distance * cos(tilt) * cos(a),
      );
      rig.lookAt(0, -0.12, 0);
      rig.rotateY(PI);
      camera.setViewOffset(
        camera.aspect * 1000,
        1000,
        wide ? -camera.aspect * 109 : 0,
        wide ? 16 + 20 * p : -15,
        camera.aspect * 1000,
        1000,
      );
    } else if (spatial) {
      const xr = renderer.xr.isPresenting;
      rig.position.set(
        xr ? 0 : 0.36 * sin(t) + lean * cos(PI * 4 * p),
        xr ? 0 : (k === 32 ? -0.42 : 0) + 0.32 * sin(t * 2) + 0.36 * sin(p * PI * 4),
        6 - 25 * p + (xr ? 0 : 1.69 * cos(t)),
      );
      rig.rotation.set(
        xr
          ? 0
          : pitch +
              0.056 * sin(t) -
              (k === 32 || k === 30 ? 0.21 : k === 36 || k === 31 ? -0.21 : 0),
        xr ? 0 : yaw + 0.07 * cos(t),
        0,
        "YXZ",
      );
    } else {
      const wide = camera.aspect > 1.22,
        small = camera.aspect < 0.83;
      const reveal = T.MathUtils.smoothstep(p, 0, 0.43);
      const turn = T.MathUtils.smoothstep(p, 0.32, 0.83);
      const framing = dof ? 6.04 : k >= 20 ? 8.75 : k < 5 ? 7.31 : 7.7;
      const zoom = 1 - 0.17 * reveal + 0.073 * turn + 0.034 * cos(t + lean);
      const distance = (framing * zoom) / Math.min(1, camera.aspect * (dof ? 1.64 : 1.12));
      const angle =
        yaw + lean + 0.22 * sin(t) + (k >= 20 ? 2 * PI : k >= 10 && !dof ? PI * 1.78 : 0.74) * turn;
      const tilt = T.MathUtils.clamp(
        (k >= 20 ? 0.31 : k === 11 ? 0.26 : 0) +
          pitch +
          0.16 * f[11] +
          0.14 * sin(t * 2) +
          0.28 * p,
        -1.23,
        1.23,
      );
      rig.position.set(
        distance * cos(tilt) * sin(angle),
        distance * sin(tilt),
        distance * cos(tilt) * cos(angle),
      );
      rig.lookAt(0, 0, 0);
      // Group.lookAt points its +Z at the origin. Cameras look down -Z.
      rig.rotateY(PI);
      camera.setViewOffset(
        camera.aspect * 1000,
        1000,
        wide && !dof ? (s.layout === 1 ? 0.125 : -0.125) * camera.aspect * 1000 : 0,
        small ? -24 : 0,
        camera.aspect * 1000,
        1000,
      );
      if (bokeh)
        bokeh.materialBokeh.uniforms.focus.value = distance + 3.7 * (p - 0.5) + 0.79 * sin(v);
    }
    if (composer) composer.render(0);
    else renderer.render(scene, camera);
    if (!dead && canvas.dataset.ready !== "yes") canvas.dataset.ready = "yes";
  }
  function size() {
    if (dead || renderer.xr.isPresenting) return;
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    camera.aspect = w / h;
    camera.fov = spatial ? (w / h < 0.9 ? 81 : 69) : 39;
    camera.updateProjectionMatrix();
    const dpr = Math.min(
      studio ? Math.max(1.25, devicePixelRatio) : devicePixelRatio,
      1.65,
      (dof ? 1312 : 1792) / Math.max(w, h),
    );
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer?.setPixelRatio(dpr);
    composer?.setSize(w, h);
    paint();
  }
  function ended() {
    session = undefined;
    if (dead) return;
    renderer.xr.setAnimationLoop(null);
    vr("Enter VR");
    size();
  }
  if (spatial && navigator.xr) {
    renderer.xr.enabled = true;
    renderer.xr.setReferenceSpaceType("local");
    void navigator.xr
      .isSessionSupported("immersive-vr")
      .then((supported) => {
        if (!dead && supported) vr("Enter VR");
      })
      .catch(() => {});
  }
  async function toggle() {
    if (dead || waiting || !navigator.xr) return;
    if (session) {
      await session.end().catch(() => {});
      return;
    }
    waiting = true;
    try {
      const xr = await navigator.xr.requestSession("immersive-vr");
      if (dead) {
        await xr.end();
        return;
      }
      session = xr;
      await renderer.xr.setSession(xr);
      if (dead) return;
      xr.addEventListener("end", ended, { once: true });
      vr("Exit VR");
      // Only the headset's own frame callback may submit XR layers.
      renderer.xr.setAnimationLoop(paint);
    } catch {
      void session?.end().catch(() => {});
      session = undefined;
      if (!dead) vr("Retry VR");
    } finally {
      waiting = false;
    }
  }
  const observer = new ResizeObserver(size);
  function lost() {
    canvas.dataset.ready = "fallback";
    dispose();
  }
  function dispose() {
    if (dead) return;
    dead = true;
    observer.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    session?.removeEventListener("end", ended);
    if (session) {
      renderer.xr.setAnimationLoop(null);
      void session.end().catch(() => {});
    }
    composer?.passes.forEach((pass) => pass.dispose());
    composer?.dispose();
    model.dispose();
    renderer.dispose();
    if (!context?.isContextLost()) renderer.forceContextLoss();
  }
  canvas.addEventListener("webglcontextlost", lost);
  observer.observe(canvas);
  size();
  return {
    update(seconds: number, scroll: number, azimuth: number, elevation: number) {
      time = seconds;
      progress = scroll;
      yaw = azimuth;
      pitch = elevation;
      if (!renderer.xr.isPresenting) paint();
    },
    dispose,
    toggle,
  };
}
