import type { Work } from "./fields";
export async function glass(layer: HTMLElement, canvas: HTMLCanvasElement, alive: () => boolean) {
  const { Curtains, Plane } = await import("curtainsjs");
  if (!alive()) return;
  const ctx = new Curtains({
    container: layer,
    autoRender: false,
    pixelRatio: Math.min(devicePixelRatio, 1.5),
    production: true,
    watchScroll: false,
  });
  if (!ctx.gl) return;
  const plane = new Plane(ctx, layer, {
    autoloadSources: false,
    watchScroll: false,
    uniforms: { time: { name: "uTime", type: "1f", value: 0 } },
    fragmentShader: `
 precision mediump float;
 varying vec2 vTextureCoord;
 uniform sampler2D uSampler0;
 uniform float uTime;
 void main(){
  vec2 p=vTextureCoord;
  float a=sin(p.y*23.+uTime)*.024;
  float v=sin(p.x*32.+uTime*1.4)*.017;
  vec2 q=p*.9+.05+vec2(a,v);
  gl_FragColor=vec4(texture2D(uSampler0,q+vec2(v*.36,0.)).r,texture2D(uSampler0,q).g,texture2D(uSampler0,q-vec2(a*.4,0.)).b,1.);
 }`,
  });
  plane.loadCanvas(canvas);
  return {
    paint(t: number) {
      plane.uniforms.time.value = t;
      ctx.render();
    },
    destroy() {
      ctx.dispose();
      setTimeout(() => ctx.renderer.nextRender.execute(), 0);
    },
  };
}
export async function stars(layer: HTMLElement, s: Work, alive: () => boolean) {
  const { Application, Sprite, Texture } = await import("pixi.js");
  if (!alive()) return;
  const app = new Application();
  await app.init({
    width: layer.clientWidth,
    height: layer.clientHeight,
    autoStart: false,
    preference: "webgl",
    backgroundAlpha: 0,
    antialias: true,
    resolution: Math.min(2, devicePixelRatio),
    autoDensity: true,
  });
  const gl = app.canvas.getContext("webgl2") || app.canvas.getContext("webgl");
  const destroy = () => {
    app.destroy(true, { children: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  };
  if (!alive()) {
    destroy();
    return;
  }
  layer.appendChild(app.canvas);
  const items = Array.from({ length: 680 }, (_, i) => {
    const n = new Sprite(Texture.WHITE);
    n.anchor.set(0.5);
    n.tint = s.colors[(i % 4) + 1];
    app.stage.addChild(n);
    return n;
  });
  return {
    destroy,
    paint(t: number) {
      const { width: w, height: h } = app.screen;
      for (const [i, n] of items.entries()) {
        const a = s.actors[i % s.actors.length],
          f = i / items.length;
        const theta = a.arc + f * 12 + t * a.speed * 0.5;
        const r =
          Math.min(w, h) * (0.085 + f * 0.48) * (0.93 + 0.19 * Math.sin(theta * s.density + t));
        n.width = (1 - f) * 13 + 2;
        n.height = 2 + 5 * a.size;
        n.rotation = theta + t;
        n.position.set(w / 2 + r * Math.cos(theta), h / 2 + r * Math.sin(theta));
      }
      app.render();
    },
  };
}
