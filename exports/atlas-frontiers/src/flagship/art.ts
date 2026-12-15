export type Entry = {
  i: number;
  id: string;
  industry: string;
  code: string;
  name: string;
  number: number;
  wave: number;
  task: string;
  length: number;
  style: string;
  design: number;
  images: { path: string; alt: string }[];
  film: string;
  url: string;
  nextName: string;
  nextUrl: string;
  mode: string;
  options: string[];
  headings: string[];
};
export const themes = [
  "edece2 142a24 027655 Grotesk",
  "101116 f6f6ef eafe31 Archive",
  "eee2ce 312015 954126 News",
  "dce4ef 132846 284cc7 Mono",
  "2c0d22 f8d6ef ffa8be Display",
  "f4efdf 313122 586130 News",
  "1b1322 fde7d4 ff8356 Wide",
  "141310 eeeae2 dcb67e Instrument",
  "e5e4df 161815 c33419 Archive",
  "08162a f2f9ff 77caf3 Mono",
  "271949 ffead9 80efcf Wide",
  "e53819 140e09 20120e Archive",
  "211f20 f7f2e8 edb243 Grotesk",
  "f3c8ad 470b31 82224b Display",
  "f1edda 1a392b 36633b News",
  "f1e4ca 282722 88442a Grotesk",
  "eae7df 39342e 65593c Instrument",
  "111b1b e1ffef 52debe Archive",
  "f9f5ed 201f1b 8c4528 Instrument",
  "e8e643 1a2318 384e29 Wide",
];
export const pad = (v: number) => String(v).padStart(2, "0");
export function theme(s: Entry) {
  const [bg, ink, accent, font] = themes[s.design].split(" ");
  return (
    "--bg:#" +
    bg +
    ";--ink:#" +
    ink +
    ";--pop:#" +
    accent +
    ";--display:" +
    font +
    ";--unit:" +
    Math.min(
      1,
      (10 / Math.max(...s.name.split(" ").map((x) => x.length))) *
        (font === "Wide" ? 0.77 : font === "Mono" ? 0.87 : 1),
    ) +
    ";--tilt:" +
    ((s.i % 9) - 4) +
    "deg"
  );
}
export function lens(canvas: HTMLCanvasElement, s: Entry) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) return;
  const prog = gl.createProgram()!;
  function shader(type: number, code: string) {
    const sh = gl!.createShader(type)!;
    gl!.shaderSource(sh, code);
    gl!.compileShader(sh);
    if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS))
      throw new Error(gl!.getShaderInfoLog(sh) || "shader error");
    gl!.attachShader(prog, sh);
    gl!.deleteShader(sh);
  }
  shader(
    gl.VERTEX_SHADER,
    "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(.5)+vec2(.5,-.5)*p; gl_Position=vec4(p,0.,1.);}",
  );
  shader(
    gl.FRAGMENT_SHADER,
    `precision highp float;
 varying vec2 uv;
 uniform sampler2D image;
 uniform vec2 fit,aim;
 uniform float turn,t,style;
 void main(){
 vec2 c=uv-.5;
 vec2 q=c*fit*.91+.5+aim*.014;
 q=.5+(q-.5)*(1.-.16*turn); q.y+=.026*turn;
 float k=mod(style,5.);
 float d=length(c-aim*.22);
 if(k<.5){q.x+=.005*sin(t+uv.y*5.);q.y+=.005*cos(t);}
 else if(k<1.5){q+=fit*.009*vec2(sin(t),cos(t*.6));}
 else if(k<2.5){q+=.018*(c-aim*.22)*(1.-smoothstep(.0,.4,d))*sin(t);}
 else if(k<3.5){q.x+=.006*cos(t+floor(uv.x*8.)*.35);}
 else{q.y+=.007*sin(q.x*6.+t);}
 vec3 col=texture2D(image,q).rgb;
 float l=dot(col,vec3(.2126,.7152,.0722));
 if(style==0.||style==8.||style==12.) col=mix(col,vec3(l),.75);
 if(style==17.||style==10.)col.r=texture2D(image,q+vec2(.003*sin(t),0.)).r;
 col*=1.025-.21*dot(c,c); gl_FragColor=vec4(col,1.);
 }`,
  );
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error("Could not link artwork");
  gl.useProgram(prog);
  const buff = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buff);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const loc = (n: string) => gl.getUniformLocation(prog, n);
  const time = loc("t"),
    fit = loc("fit"),
    aim = loc("aim"),
    turn = loc("turn");
  gl.uniform1f(loc("style"), s.design);
  const img = new Image(),
    quiet = matchMedia("(prefers-reduced-motion: reduce)");
  let live = true,
    inView = true,
    ready = false,
    raf = 0,
    x = 0,
    y = 0,
    dx = 0,
    dy = 0,
    last = -100;
  function wake() {
    if (ready && live && inView && !document.hidden && !raf) raf = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    raf = 0;
    if (!live || !inView || document.hidden) return;
    if (canvas.parentElement?.dataset.stage === "covered" && !quiet.matches) {
      return;
    }
    if (now - last > 31 || quiet.matches) {
      last = now;
      const box = canvas.getBoundingClientRect(),
        ratio = Math.min(1.5, devicePixelRatio, 1680 / Math.max(box.width, box.height));
      const w = Math.max(1, Math.round(box.width * ratio)),
        h = Math.max(1, Math.round(box.height * ratio));
      if (w !== canvas.width || h !== canvas.height) {
        canvas.width = w;
        canvas.height = h;
      }
      gl!.viewport(0, 0, w, h);
      const a = w / h / (img.width / img.height);
      gl!.uniform2f(fit, Math.min(1, a), Math.min(1, 1 / a));
      x += (dx - x) * 0.09;
      y += (dy - y) * 0.09;
      gl!.uniform2f(aim, quiet.matches ? 0 : x, quiet.matches ? 0 : y);
      gl!.uniform1f(turn, quiet.matches ? 0 : Math.min(1, scrollY / innerHeight));
      gl!.uniform1f(time, s.i * 0.4 + (quiet.matches ? 0 : now * 0.00057));
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      canvas.dataset.gl = "ready";
    }
    if (!quiet.matches) wake();
  }
  img.onload = () => {
    if (!live) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    ready = true;
    wake();
  };
  img.src = s.images[0].path;
  function follow(e: PointerEvent) {
    dx = e.clientX / innerWidth - 0.5;
    dy = e.clientY / innerHeight - 0.5;
  }
  const seen = new IntersectionObserver(([v]) => {
    inView = v.isIntersecting;
    wake();
  });
  seen.observe(canvas);
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("pointermove", follow);
  window.addEventListener("resize", wake);
  document.addEventListener("visibilitychange", wake);
  quiet.addEventListener("change", wake);
  return () => {
    live = false;
    img.onload = null;
    seen.disconnect();
    window.removeEventListener("scroll", wake);
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", wake);
    window.removeEventListener("pointermove", follow);
    quiet.removeEventListener("change", wake);
    document.removeEventListener("visibilitychange", wake);
    gl.deleteTexture(tex);
    gl.deleteBuffer(buff);
    gl.deleteProgram(prog);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
