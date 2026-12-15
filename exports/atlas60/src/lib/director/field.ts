import * as T from "three";
import type { Set3 } from "./set";

const fields = [
  "tube(p,1.01,.382)",
  "max(box(p,vec3(.94))-.181,-tube(p.xzy,.622,.446))",
  "merge(merge(length(p-vec3(.7,.24,.1))-.683,length(p-vec3(-.62,.28,.21))-.72,.328),length(p-vec3(0.,-.721,.13))-.632,.491)",
  "max(length(abs(p.xy)-vec2(.41,.11))-.347,abs(p.z)-1.12)",
  "max(length(p)-1.382,abs(dot(sin(p*4.),cos(p.yzx*4.)))*.158-.062)",
  "min(tube(p-vec3(.519,0,0),.682,.191),tube(p.xzy+vec3(.519,0,0),.682,.191))",
  "(dot(abs(p),vec3(1.))-1.85)*.57735",
  "box(vec3(length(p.xy)-.915,p.z,.3*sin(atan(p.y,p.x)*5.+phase)),vec3(.457,.299,.186))-.043",
  "length(vec3(length(p.xy)-1.,p.z-.35*cos(3.*atan(p.y,p.x)),.51*sin(6.*atan(p.y,p.x))))-.27",
  "max(abs(length(p)-1.231)-.119,-(length(p.xy)-.719))",
];
const modifications = [
  "d=max(d,-(length(p-vec3(.255,.41,1.26))-.748));",
  "d+=.036*sin(27.*p.y+phase);",
  "d+=.024*sin(15.*p.x+phase);",
  "d=max(d,.262-length(mod(p+.325,.65)-.325));",
  "d+=.032*sin(19.*p.x+3.*cos(3.*p.y+phase));",
];
export function field({ s, add, mats }: Set3) {
  const { spec: f, swatches: c, model: k, program: q } = s;
  const vec = new T.Vector4();
  const uniforms = {
    view: { value: vec },
    phase: { value: 0 },
    paint: { value: new T.Color(c[2]) },
    brass: { value: new T.Color(c[3]) },
    pearl: { value: new T.Color(c[4]) },
  };
  const m = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    vertexShader: "varying vec2 xy; void main(){xy=2.*position.xy; gl_Position=vec4(xy,0.,1.);}",
    fragmentShader: String.raw`
 varying vec2 xy;
 uniform vec4 view;
 uniform vec3 paint,brass,pearl;
 uniform float phase;
 mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float tube(vec3 p,float a,float b){return length(vec2(length(p.xy)-a,p.z))-b;}
 float box(vec3 p,vec3 b){vec3 v=abs(p)-b;return min(0.,max(max(v.x,v.y),v.z))+length(max(v,0.));}
 float merge(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
 float map(vec3 p){
   p.xy*=turn(p.z*TWIST+.213*sin(phase));
   p.x+=.114*cos(3.*p.y+phase);
   float d=FIELD;
   MODIFICATION
   return d;
 }
 void main(){
   vec2 uv=(xy-vec2(view.z,-.043))*vec2(view.x,1.)*view.y;
   if(dot(uv,uv)>4.) discard;
   vec3 ro=vec3(uv,2.29),rd=vec3(0.,0.,-1.);
   mat2 pitch=turn(.28+.219*cos(phase*.5)+TILT);
   mat2 yaw=turn(view.w);
   ro.yz*=pitch;rd.yz*=pitch;ro.xz*=yaw;rd.xz*=yaw;
   float z=0.;
   for(int i=0;i<49;i++){
    float d=map(ro+z*rd);
    if(d<.0038||z>4.39)break;
    z+=d*.685;
   }
   vec3 p=ro+z*rd;
   float d=map(p);
   if(d>.022||z>4.39)discard;
   vec2 h=vec2(.005,0.);
   vec3 n=normalize(vec3(map(p+h.xyy),map(p+h.yxy),map(p+h.yyx))-d);
   vec3 r=reflect(rd,n);
   float key=max(.0,dot(n,normalize(vec3(-.7,.94,.58))));
   float rim=pow(1.-max(0.,dot(n,-rd)),3.);
   float ao=clamp(.38+2.8*map(p+n*.226),.27,1.);
   float spec=pow(max(0.,dot(r,normalize(vec3(.23,.88,.411)))),24.);
   vec3 coat=mix(paint,brass,smoothstep(-.14,.26,sin(p.y*STRIPE+2.*p.x+phase)));
   vec3 rgb=coat*(.293+key*1.31)*ao+pearl*(.431*rim+spec*1.331+.271*smoothstep(.91,.97,r.y));
   gl_FragColor=vec4(rgb,1.);
   #include <colorspace_fragment>
 }
`
      .replace(
        "TWIST",
        (q === 2 ? 1.53 + k * 0.028 : k === 3 ? 1.807 : 0.18 + 0.47 * f[1]).toFixed(3),
      )
      .replace("FIELD", fields[k])
      .replace("MODIFICATION", modifications[q])
      .replace("TILT", "incline")
      .replace("uniform float phase;", "uniform float phase,incline;")
      .replace("STRIPE", (2 + f[3] * 11).toFixed(2)),
  });
  m.uniforms.incline = { value: 0 };
  mats.push(m);
  add("sheet", mats.length - 1, 0, 0, 0, 2, 2, 1).frustumCulled = false;
  return (
    aspect: number,
    distance: number,
    x: number,
    yaw: number,
    pitch: number,
    phase: number,
  ) => {
    vec.set(aspect, distance, x, yaw);
    uniforms.phase.value = phase;
    m.uniforms.incline.value = pitch;
  };
}
