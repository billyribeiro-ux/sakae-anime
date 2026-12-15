import {
  WebGLRenderer,
  ShaderMaterial,
  PlaneGeometry,
  VideoTexture,
  Mesh,
  Scene,
  OrthographicCamera,
} from "three";
export function project(layer: HTMLElement, video: HTMLVideoElement, sides: number) {
  const drawer = new WebGLRenderer({ alpha: true });
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
  const tex = new VideoTexture(video),
    geom = new PlaneGeometry(2, 2);
  const paint = new ShaderMaterial({
    uniforms: { film: { value: tex }, time: { value: 0 }, sides: { value: sides } },
    vertexShader:
      "varying vec2 locationUV; void main(){locationUV=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 locationUV;uniform sampler2D film;uniform float time;uniform float sides;
 void main(){vec2 p=locationUV-.5;float r=length(p);
 float slice=6.2831853/sides; float a=abs(mod(atan(p.y,p.x)+time*.21,slice)-slice*.5)+time*.42;
 vec2 lens=.5+vec2(cos(a),sin(a))*r*.69;gl_FragColor=texture2D(film,lens);}`,
  });
  scene.add(new Mesh(geom, paint));
  drawer.setPixelRatio(Math.min(2, devicePixelRatio));
  drawer.setSize(layer.clientWidth, layer.clientHeight, false);
  layer.appendChild(drawer.domElement);
  return {
    paint(t: number) {
      if (video.readyState < 2) return;
      paint.uniforms.time.value = t;
      drawer.render(scene, camera);
    },
    destroy() {
      tex.dispose();
      geom.dispose();
      paint.dispose();
      drawer.dispose();
      drawer.forceContextLoss();
      drawer.domElement.remove();
    },
  };
}
