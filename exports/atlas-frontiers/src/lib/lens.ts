import { cloud, stillCloud } from "./particles";
import { type Site, photo } from "./site";
import { groups } from "./catalog";
const vertex = `attribute vec2 p;
varying vec2 uv;
void main(){uv=p*vec2(.5,-.5)+.5; gl_Position=vec4(p,0.,1.);}`;
// Cover crop stays centred as the frame resizes. The cursor acts as a moving lens.
const fragment = `precision highp float;
uniform sampler2D plate;
uniform vec2 crop,mouse;
uniform float t,scroll,ratio,gain,edition,setting,proof;
uniform vec3 pigment;
varying vec2 uv;
void main(){
 vec2 d=uv-mouse;
 float radius=length(d*vec2(ratio,1.));
 float focus=(1.-smoothstep(.04,.38,radius))*gain;
 float phase=t*.54+edition;
 vec2 drift=vec2(sin(phase)*.009,cos(phase)*.006+scroll*.027);
 vec2 warp=-d*focus*.12;
 float edge=0.;
 #if MODE >= 16
  float k = float(MODE - 16);
  float freq = 1. + mod(k,7.);
  float zone = mod(k,10.);
  float curve = phase + dot(uv,vec2(freq,2.+edition));
  if (zone < 1.) {
   warp+=.004*(uv-.5)*sin(length(uv-.5)*36.-t*2.);
   edge=.035*pow(.5+.5*cos(curve),4.);
  } else if(zone < 2.) {
   warp+=focus*d*cos(4.*curve)*.15;
   edge=focus*.08*smoothstep(.85,1.,sin(curve*5.));
  } else if(zone < 3.) {
   float blade=fract(uv.x*(freq+4.)+sin(phase)*.18)-.5;
   warp.x+=blade*.028*focus;
   edge=.035*abs(blade);
  } else if(zone < 4.) {
   float beam=exp(-8.*abs(sin(curve*.8)));
   edge=beam*.09;
   warp.x+=beam*.003;
  } else if(zone < 5.) {
   warp+=d*.015*sin(radius*48.-t*freq)*focus;
   edge=.06*exp(-abs(radius-.24)*80.)*gain;
  } else if(zone < 6.) {
   warp.y+=cos(uv.x*freq*3.+t*.72)*.0025;
  } else if(zone < 7.) {
   warp+=.008*vec2(cos(curve),sin(curve))*focus;
  } else if(zone < 8.) {
   edge=.05*pow(.5+.5*cos(curve*1.4),5.);
   warp.x+=.003*sin(curve);
  } else if(zone < 9.) {
   warp.x+=sin(uv.y*48.+phase)*.004*focus;
  } else {
   warp+=d*focus*(.04*sin(t*freq));
   edge=.045*focus;
  }
 #elif MODE == 0
  float band=exp(-abs(fract(.14*t-uv.x*.64-uv.y*.17)-.5)*30.);
  warp.x+=band*.012;
  edge=.075*band;
 #elif MODE == 2 || MODE == 4 || MODE == 5
  warp.x+=sin(uv.y*49.+t*1.3+uv.x*5.)*.0025*smoothstep(.38,.95,uv.y);
 #elif MODE == 3 || MODE == 13
  edge=pow(.5+.5*sin(uv.x*11.+uv.y*6.+phase+sin(uv.y*9.+t)),4.)*.043;
 #elif MODE == 6 || MODE == 7 || MODE == 14
  float glass=fract(uv.x*12.+sin(phase)*.18);
  warp.x+=focus*(glass-.5)*.045;
  edge=.07*focus*glass;
 #elif MODE == 8 || MODE == 10
  edge=focus*.23*exp(-abs(radius-.17)*110.);
  warp*=1.8;
 #elif MODE == 11 || MODE == 12
  warp+=d*.022*sin(radius*48.-t*4.)*focus;
 #elif MODE == 9 || MODE == 15
  warp.x+=.004*sin(uv.y*11.+phase)*uv.x;
 #else
  edge=.05*max(0.,sin(uv.x*6.+uv.y*2.+phase));
 #endif
 vec2 coord=(uv-.5+warp+drift)*crop*(.925+.01*cos(phase))+.5;
 vec3 c=texture2D(plate,coord).rgb;
 c.r=mix(c.r,texture2D(plate,coord+vec2(.005*focus,0.)).r,.72);
 c=c*(1.+.065*focus)+pigment*edge;
 #if MODE >= 6 && MODE < 12
 c*=.27;
 #endif
 #if MODE >= 54 && MODE < 60
 float luminance=dot(c,vec3(.299,.587,.114));
 vec3 paper=vec3(.98,.939,.84);
 vec3 ink=vec3(.063,.065,.125);
 vec3 printColor;
 vec2 page=(uv-.5)*vec2(ratio,1.);
 #if MODE == 54
 vec2 cell=fract(mat2(.866,.5,-.5,.866)*page*(110.-setting*88.))-.5;
 float radiusDot=.7*pow(max(0.,1.-luminance),.71);
 printColor=mix(ink,mix(paper,pigment,.36),smoothstep(radiusDot-.055,radiusDot+.055,length(cell)));
 #elif MODE == 55
 float value=smoothstep(setting*.63, .48+setting*.5,luminance);
 printColor=mix(vec3(.055,.154,.15),pigment,value);
 printColor=mix(printColor,paper,.75*smoothstep(.76,1.,luminance));
 #elif MODE == 56
 vec2 offset=vec2(.049*setting,0.)*crop;
 printColor=vec3(texture2D(plate,coord+offset).r,c.g,texture2D(plate,coord-offset).b);
 printColor=clamp((printColor-.46)*1.21+.52,0.,1.);
 #elif MODE == 57
 float breakPoint=.15+.7*setting;
 vec3 solar=1.-abs(c-breakPoint)/max(breakPoint,1.-breakPoint);
 printColor=mix(solar.brg,solar,.25)*(.55+pigment*.79);
 #elif MODE == 58
 vec2 mirror=coord;
 mirror.x=.21+setting*.58-abs(page.x)*crop.x;
 mirror.x=abs(mirror.x);
 printColor=texture2D(plate,mirror).rgb;
 printColor=mix(printColor,vec3(dot(printColor,vec3(.299,.587,.114)))*pigment,.35);
 #else
 float angle=setting*3.141592;
 float hatch=sin(dot(page,vec2(cos(angle),sin(angle)))*470.+sin(page.y*44.));
 printColor=mix(ink,paper,smoothstep(.38,.5,luminance+.23*hatch));
 printColor=mix(printColor,pigment,.24*(1.-luminance));
 #endif
 c=mix(printColor,c,proof);
 #endif
 gl_FragColor=vec4(c,1.);
}`;
export function lens(canvas: HTMLCanvasElement, s: Site, quiet: boolean) {
  const src = photo(s);
  canvas.style.background = 'center / cover url("' + src + '")';
  const print = s.area === 9;
  if (quiet && s.area === 1) return stillCloud(canvas, s);
  if (quiet && !print) return;
  const gl = canvas.getContext("webgl", {
    alpha: false,
    preserveDrawingBuffer: true,
    antialias: false,
    depth: false,
  });
  if (!gl) {
    if (s.area === 1) return stillCloud(canvas, s);
    canvas.dataset.ready = "fallback";
    return;
  }
  let ended = false,
    raf = 0,
    visible = false,
    ready = false,
    last = -100,
    start = performance.now();
  let x = 0.5,
    y = 0.5,
    gain = 0,
    targetX = x,
    targetY = y,
    active = 0;
  const picture = new Image();
  const program = gl.createProgram()!;
  function compile(kind: number, code: string) {
    const stage = gl!.createShader(kind)!;
    gl!.shaderSource(stage, code);
    gl!.compileShader(stage);
    gl!.attachShader(program, stage);
    gl!.deleteShader(stage);
  }
  compile(gl.VERTEX_SHADER, vertex);
  compile(gl.FRAGMENT_SHADER, "#define MODE " + groups.indexOf(s.group) + "\n" + fragment);
  gl.linkProgram(program);
  const buffer = gl.createBuffer(),
    texture = gl.createTexture();
  function release() {
    ended = true;
    cancelAnimationFrame(raf);
    picture.onload = null;
    gl!.deleteBuffer(buffer);
    gl!.deleteTexture(texture);
    gl!.deleteProgram(program);
    gl!.getExtension("WEBGL_lose_context")?.loseContext();
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    release();
    return;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const uniform = (n: string) => gl.getUniformLocation(program, n);
  const time = uniform("t"),
    cursor = uniform("mouse"),
    strength = uniform("gain"),
    progress = uniform("scroll"),
    setting = uniform("setting"),
    proof = uniform("proof");
  gl.uniform1f(uniform("edition"), s.variant * 0.69);
  gl.uniform3fv(
    uniform("pigment"),
    new Float32Array(
      s.accent
        .slice(1)
        .match(/../g)!
        .map((h) => parseInt(h, 16) / 255),
    ),
  );
  const dots = s.area === 1 ? cloud(gl, s, canvas) : undefined;
  function resize() {
    gl!.useProgram(program);
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (!w || !h) return;
    const scale = Math.min(devicePixelRatio, Math.sqrt(1550000 / (w * h)));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    const ratio = w / h / (picture.width / picture.height);
    gl!.uniform2f(uniform("crop"), Math.min(1, ratio), Math.min(1, 1 / ratio));
    gl!.uniform1f(uniform("ratio"), w / h);
  }
  function draw(now: number) {
    raf = 0;
    if (ended || !ready || !visible || document.hidden) return;
    if (quiet || now - last > 30) {
      const ease = 1 - Math.exp(-Math.min(100, now - last) / 125);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      gain += (active - gain) * ease;
      last = now;
      gl!.useProgram(program);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
      gl!.vertexAttribPointer(p, 2, gl!.FLOAT, false, 0, 0);
      gl!.uniform2f(cursor, x, y);
      if (print) {
        gl!.uniform1f(setting, Number(canvas.dataset.setting) / 100);
        gl!.uniform1f(proof, Number(canvas.dataset.proof));
      }
      gl!.uniform1f(time, quiet ? 0 : (now - start) / 1000);
      gl!.uniform1f(strength, gain);
      gl!.uniform1f(progress, Math.min(1, scrollY / innerHeight));
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (dots) {
        dots.draw((now - start) / 1000, x, y);
        gl!.useProgram(program);
        canvas.dataset.points = "7000";
      }
      if (!canvas.dataset.ready && !gl!.isContextLost()) canvas.dataset.ready = "webgl";
    }
    if (!quiet) raf = requestAnimationFrame(draw);
  }
  const wake = () => {
    if (!raf && !ended) raf = requestAnimationFrame(draw);
  };
  const changes = print ? new MutationObserver(wake) : null;
  changes?.observe(canvas, { attributes: true, attributeFilter: ["data-setting", "data-proof"] });
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    wake();
  });
  const ro = new ResizeObserver(() => {
    resize();
    wake();
  });
  function point(e: PointerEvent) {
    if (quiet) return;
    const box = canvas.getBoundingClientRect();
    targetX = (e.clientX - box.x) / box.width;
    targetY = (e.clientY - box.y) / box.height;
    active = Number(targetX >= 0 && targetX <= 1 && targetY >= 0 && targetY <= 1);
  }
  function leave() {
    active = 0;
  }
  function lost() {
    canvas.removeAttribute("data-ready");
    canvas.dataset.ready = "fallback";
    canvas.parentElement!.style.background = 'center / cover url("' + src + '")';
    visible = false;
    io.disconnect();
  }
  canvas.addEventListener("webglcontextlost", lost);
  picture.onload = () => {
    if (ended) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    resize();
    ready = true;
    ro.observe(canvas);
    io.observe(canvas);
  };
  picture.src = src;
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("pointermove", point);
  document.addEventListener("pointerleave", leave);
  return () => {
    canvas.removeEventListener("webglcontextlost", lost);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", point);
    document.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", wake);
    changes?.disconnect();
    dots?.dispose();
    release();
  };
}
