function objects(r: Recipe) {
  const arr = new Float32Array(32),
    [a, b, c] = r.traits;
  const total = 4 + (r.form % 5);
  for (let i = 0; i < total; i++) {
    const [u, v, w] = r.sources[i % r.sources.length];
    const t = i / (total - 1),
      q = (2 * Math.PI * i) / total;
    let x = 0,
      z = 0,
      size = 0.14 + 0.19 * w,
      y = 0;
    switch (r.form) {
      case 0:
        x = (i % 2 ? 1 : -1) * 0.54;
        z = Math.floor(i / 2) - 0.4;
        break;
      case 1:
        x = (t - 0.5) * 2.4;
        y = 0.73 * Math.sin(t * Math.PI);
        break;
      case 2:
        x = (i % 2 ? 1 : -1) * (0.28 + 0.38 * t);
        z = t * 2 - 1;
        break;
      case 3:
        x = 0.78 * Math.cos(q);
        z = 0.78 * Math.sin(q);
        break;
      case 4:
        x = 1.8 * (u - 0.5);
        z = 1.7 * (v - 0.5);
        y = 0.6 * w;
        break;
      case 5:
        x = (t - 0.5) * 2.2;
        z = (t - 0.5) * 0.82;
        size *= 0.67 + t;
        break;
      case 6:
        x = 0.47 * Math.sin(q);
        z = 0.47 * Math.cos(q);
        y = t;
        break;
      case 7:
        x = i ? 0.92 * Math.sin(q) : 0;
        z = i ? 0.92 * Math.cos(q) : 0;
        size = i ? 0.197 : 0.56;
        break;
      case 8:
        x = 0.55 * Math.cos(q);
        z = 2 * t - 1;
        size = 0.19;
        y = 0.17 * w;
        break;
      case 9:
        x = ((i % 3) - 1) * 0.65;
        z = Math.floor(i / 3) * 0.68 - 0.55;
        y = 0.18 + 0.14 * v;
        break;
    }
    arr.set(
      [
        x * (0.9 + 0.34 * a),
        size * (0.85 + 0.14 * c) + y,
        z * (0.84 + 0.32 * b),
        size * (0.85 + 0.14 * c),
      ],
      i * 4,
    );
  }
  return arr;
}
export function lighting(canvas: HTMLCanvasElement, r: Recipe) {
  const gl = canvas.getContext("webgl2", {
    depth: false,
    alpha: false,
    antialias: false,
    stencil: false,
  });
  if (!gl) return;
  const pipeline = gl.createProgram()!;
  const add = (type: number, source: string) => {
    const part = gl.createShader(type)!;
    gl.shaderSource(part, source);
    gl.compileShader(part);
    gl.attachShader(pipeline, part);
    gl.deleteShader(part);
  };
  add(
    gl.VERTEX_SHADER,
    "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}",
  );
  add(
    gl.FRAGMENT_SHADER,
    base +
      (r.category === "transport" ? transport : r.category === "material" ? material : volume) +
      end,
  );
  gl.linkProgram(pipeline);
  let texture: WebGLTexture | null = null;
  const close = () => {
    gl.deleteTexture(texture);
    gl.deleteProgram(pipeline);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  if (!gl.getProgramParameter(pipeline, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(pipeline));
    close();
    return;
  }
  gl.useProgram(pipeline);
  const key = (name: string) => gl.getUniformLocation(pipeline, name);
  gl.uniform3fv(
    key("ink[0]"),
    colors(r)
      .flat()
      .map((v) => v / 255),
  );
  gl.uniform1i(key("form"), r.form);
  gl.uniform1i(key("mode"), r.mode);
  for (const [i, q] of ["A", "B", "C", "D"].entries())
    gl.uniform4fv(key(q), r.traits.slice(i * 4, i * 4 + 4));
  if (r.category === "transport") {
    gl.uniform1i(key("count"), 4 + (r.form % 5));
    gl.uniform4fv(key("spheres[0]"), objects(r));
  }
  if (r.category === "volume") {
    const noise = rng(r.seed);
    texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_3D, texture);
    gl.texImage3D(
      gl.TEXTURE_3D,
      0,
      gl.R8,
      24,
      24,
      24,
      0,
      gl.RED,
      gl.UNSIGNED_BYTE,
      Uint8Array.from({ length: 24 ** 3 }, () => noise() * 256),
    );
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }
  const view = key("screen"),
    motion = key("motion");
  return {
    close,
    draw({ t, p, x, y }: Input) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(view, canvas.width, canvas.height);
      gl.uniform4f(motion, t, p, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

import { rng, colors, type Recipe, type Input } from "./recipe";
const base = `#version 300 es
precision highp float;
precision highp sampler3D;
out vec4 frag;
uniform vec2 screen;
uniform vec3 ink[5];
uniform vec4 motion,A,B,C,D;
uniform int form,mode;
#define T motion.x
#define P motion.y
#define cursor motion.zw
#define PI 3.14159265
#define TAU 6.28318531
float sat(float v){return clamp(v,0.,1.);}
vec3 ramp(float k){
 float x=sat(k)*4.;
 int i=min(3,int(x));
 return mix(ink[i],ink[i+1],x-float(i));
}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float hash(vec2 p){
 vec3 r=fract(p.xyx*vec3(.1047,.087,.096));
 return fract((r.x+r.y)*(r.z+dot(r,r.yzx+15.21)));
}
vec3 film(vec3 c){
 c=max(c,vec3(0.));
 return sqrt(clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.));
}
`;
const transport = `
uniform vec4 spheres[8];
uniform int count;
struct Hit {float t;int id;vec3 n;};
Hit trace(vec3 o,vec3 d){
 Hit h=Hit(1.e3,-2,vec3(0,1,0));
 if(d.y<-.0001){h.t=-o.y/d.y;h.id=-1;}
 for(int i=0;i<8;i++){
  if(i==count)break;
  vec3 v=o-spheres[i].xyz;
  float q=dot(v,d);
  float f=q*q-dot(v,v)+spheres[i].w*spheres[i].w;
  if(f>0.){
   float t=-q-sqrt(f);
   if(t>.001&&t<h.t){h.t=t;h.id=i;}
  }
 }
 if(h.id>=0)h.n=normalize(o+d*h.t-spheres[h.id].xyz);
 return h;
}
vec3 sky(vec3 d){return mix(.56*ink[1],ink[3],pow(1.-sat(d.y),4.));}
vec3 paint(int index,vec3 pt){
 if(index<0){
  float v=.045*cos(pt.z*7.+C.w*4.);
  if(mode==2)v=.07*step(.5,fract(.5*floor(pt.z)+.5*floor(pt.x)));
  return mix(ink[1],ink[3],.28+v);
 }
 return ramp(.24+.7*fract(float(index)*.621+.25+A.y));
}
float direct(vec3 pt,vec3 n,vec3 sun){
 float lit=max(0.,dot(n,sun));
 if(lit>0.&&trace(pt,sun).id>=0)lit=0.;
 if(mode==0)lit*=exp(-dot(pt.xz,pt.xz)*.21);
 if(mode==1)lit*=.46+.54*smoothstep(.13,.22,abs(sin(pt.z+pt.x*.7+T)));
 return lit;
}
vec3 render(vec2 uv){
 float yaw=(A.z-.5)*1.8+.3*sin(T)+2.*P+cursor.x-.5;
 vec3 o=vec3(0.,1.38+.55*cursor.y+.36*B.x,3.37-P*.67);
 o.xz*=rot(yaw);
 vec3 z=normalize(vec3(0,.55,0)-o);
 vec3 x=normalize(cross(z,vec3(0,1,0)));
 vec3 d=normalize(z+x*uv.x+cross(x,z)*uv.y);
 Hit h=trace(o,d);
 if(h.id==-2)return sky(d);
 vec3 pt=o+h.t*d+h.n*.002;
 vec3 light=normalize(vec3(cos(3.*A.x+T),.64+.4*sin(T)+.15*float(mode),sin(3.*A.x+T)));
 light.xz*=rot(P*2.+cursor.x);
 vec3 albedo=paint(h.id,pt);
 vec3 flux=mix(ink[4],vec3(1),.48)*(mode==4?1.3:2.15);
 vec3 radiance=albedo*flux*direct(pt,h.n,light);
 if(h.id>=0)radiance+=flux*pow(max(0.,dot(normalize(light-d),h.n)),74.)*.56;
 // Cosine-weighted diffuse paths. The cosine and pi terms cancel the PDF.
 vec3 tangent=normalize(cross(h.n,abs(h.n.y)>.86?vec3(1,0,0):vec3(0,1,0)));
 vec3 bitangent=cross(h.n,tangent);
 float spin=hash(gl_FragCoord.xy);
 vec3 bounce=vec3(0.);
 for(int i=0;i<6;i++){
  float phi=TAU*fract(spin+float(i)*.618034);
  float r=(float(i)+.5)/6.;
  vec3 ray=sqrt(1.-r)*h.n+sqrt(r)*(cos(phi)*tangent+sin(phi)*bitangent);
  Hit h2=trace(pt,ray);
  if(h2.id==-2)bounce+=.38*sky(ray);
  else{
   vec3 spot=pt+ray*h2.t+h2.n*.002;
   vec3 incoming=.08*sky(h2.n)+flux*direct(spot,h2.n,light);
   bounce+=paint(h2.id,spot)*incoming;
  }
 }
 radiance+=albedo*bounce/6.;
 vec3 fog=mix(ink[1],ink[3],smoothstep(-.28,0.,d.y));
 return mix(film(radiance),fog,smoothstep(4.,11.,h.t));
}
`;
const volume = `
uniform sampler3D vapor;
float medium(vec3 p){
 float r=length(p.xz),d=length(p);
 float a=atan(p.z,p.x);
 float g=0.;
 if(form==0)g=length(p.yz)-.13-.12*p.x;
 if(form==1)g=abs(d-.34)-.07;
 if(form==2)g=abs(p.y-.2*cos(5.*p.x+T+.8*p.z))+.4*abs(p.z)-.14;
 if(form==3)g=abs(p.z-.19*sin(8.*p.x+T+p.y*3.))-.075;
 if(form==4)g=length(vec2(r-.37,p.y-.076*sin(4.*a+T)))-.084;
 if(form==5)g=abs(d-.3-.08*cos(3.*a+T+7.*p.y))-.11;
 if(form==6)g=abs(p.y-.15*cos(11.*r+T)-.4*r+.08)+.15*r-.13;
 if(form==7)g=r-.155+.23*p.y;
 if(form==8)g=abs(r-.32+.39*p.y)-.063;
 if(form==9)g=length(p*vec3(.81,1.45,.85))-.28;
 p.xz*=rot(p.y*(1.6+1.4*A.w)+T);
 vec3 u=p*(.32+.3*B.z)+C.xyz+.085*vec3(sin(T),cos(T),0.);
 float v=texture(vapor,u).r+.47*texture(vapor,u*2.4).r+.23*texture(vapor,u*5.23).r;
 return sat(.23-g*3.75+(v-.85)*1.68)*smoothstep(0.,.19,.67-d);
}
vec3 render(vec2 uv){
 float yaw=A.w*TAU+P*3.+cursor.x*2.;
 vec3 sun=normalize(vec3(cos(T),.19+.24*float(mode),sin(T)));
 vec3 rgb=vec3(0.);
 vec3 bg=ink[0]+ink[1]*(.32+.23*uv.y);
 vec2 point=uv*(1.03-.22*P);
 float start=hash(gl_FragCoord.xy);
 float trans=1.;
 for(int i=0;i<34;i++){
  vec3 p=vec3(point,(float(i)+start)*.04-.68);
  p.yz*=rot(.32*sin(T)+1.2*(cursor.y-.5)+.5*(A.y-.5));
  p.xz*=rot(yaw);
  float rho=medium(p);
  if(rho<.001)continue;
  float shadow=exp(-1.42*medium(p+.09*sun)-.96*medium(p+.19*sun));
  float crossfade=exp(-rho*(.53+.41*A.z));
  float heat=exp(-dot(p,p)*(3.2+5.*B.z))*(.3+.16*float(mode));
  vec3 light=ramp(.21+.44*rho+.29*shadow+.29*heat)*(.37+.89*shadow)+ink[3]*heat;
  rgb+=trans*(1.-crossfade)*light;
  trans*=crossfade;
  if(trans<.018)break;
 }
 return rgb+trans*bg;
}
`;
const material = `
float ridges(vec3 p){
 float u=atan(p.y,p.x),v=acos(clamp(p.z,-1.,1.));
 float n=4.+floor(12.*C.y);
 if(form==0)return cos(n*u+3.*v)*sin(v*9.);
 if(form==1)return smoothstep(.67,.77,cos(v*17.))+.11*cos(2.*n*u);
 if(form==2)return sin(8.*p.y+cos(5.*p.x+T))*cos(p.x*8.);
 if(form==3)return abs(cos(n*u))*abs(cos(v*14.));
 if(form==4)return cos(p.y*32.)*cos(p.x*32.);
 if(form==5)return cos(v*26.+u*3.+cos(u*4.)*2.);
 if(form==6)return sin(p.x*10.+cos(9.*p.y+T)*2.4);
 if(form==7)return abs(sin(v*9.+sin(n*u)*.54));
 if(form==8)return smoothstep(.3,.5,cos(u*n+sin(v*13.)*1.2));
 return sin(22.*length(p.xy)+3.*sin(u*n));
}
float height(vec3 p){
 p.xz*=rot(T+P*3.6+cursor.x*2.);
 p.yz*=rot(A.z*PI+.4*sin(T)+cursor.y*1.6);
 return ridges(p);
}
vec3 fresnel(vec3 color,float u){return color+(1.-color)*pow(1.-sat(u),5.);}
float smith(float w,float k){return w/(w*(1.-k)+k);}
vec3 ggx(vec3 n,vec3 view,vec3 l,vec3 f0,float rough){
 vec3 h=normalize(l+view);
 float nv=max(.01,dot(n,view)),nl=max(.0,dot(n,l));
 float a=rough*rough;
 float nh=sat(dot(n,h));
 float q=nh*nh*(a*a-1.)+1.;
 float distribution=a*a/(PI*q*q);
 float k=(rough+1.)*(rough+1.)*.125;
 vec3 f=fresnel(f0,dot(view,h));
 return distribution*smith(nv,k)*smith(nl,k)*f/(4.*nv);
}
vec3 render(vec2 uv){
 uv*=rot((A.w-.5)*PI+.16*sin(T));
 uv*=vec2(1.01+.16*D.z,.89+.32*B.w)*(2.47-.53*P);
 float r2=dot(uv,uv);
 vec3 background=mix(ink[0],ink[1],sat(.74+.22*uv.y-.18*r2));
 if(r2>1.)return background+ink[3]*.085*exp(-abs(r2-1.)*3.);
 vec3 p=vec3(uv,sqrt(1.-r2));
 float bump=height(p);
 float e=.002;
 vec3 grad=(vec3(height(p+vec3(e,0,0)),height(p+vec3(0,e,0)),height(p+vec3(0,0,e)))-bump)/e;
 vec3 n=normalize(p-(grad-dot(p,grad)*p)*(.007+.017*C.x));
 vec3 l=normalize(vec3(-.33+.57*cos(T),.66,.52+.26*sin(T)));
 vec3 view=vec3(0,0,1);
 vec3 refl=reflect(-view,n);
 float diffuse=max(0.,dot(n,l));
 float angle=sat(dot(view,n));
 float t=.49+.19*bump+.11*p.y+.14*C.z;
 if(mode==4||mode==2)t+=.18*cos(6.*angle+.96*bump+T);
 vec3 material=ramp(t);
 float rough=.14+.24*B.y+.058*bump;
 float metal=(mode==1||mode==3)?.94:.46;
 vec3 f0=mix(vec3(.043),material,metal);
 float rim=pow(1.-angle,2.);
 vec3 studio=ramp(.42+.22*refl.y+.17*refl.x);
 studio+=ink[4]*(.9*smoothstep(.71,.78,refl.y)+1.83*exp(-abs(refl.x+.42)*39.));
 if(mode==1)studio*=.92+.08*sin(473.*p.y);
 vec3 bright=ggx(n,view,l,f0,rough)+.39*ggx(n,view,normalize(vec3(.72,-.54,.48)),f0,.29);
 vec3 col=(.14+.74*diffuse)*(1.-metal)*material+studio*fresnel(f0,angle)*(.58+.47*rim)+bright*ink[4];
 if(mode==0)col+=.21*ramp(.48+.41*sin(8.*angle));
 return film(col*.84);
}
`;
const end = `
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*screen)/min(screen.x,screen.y);
 vec3 color=render(uv);
 frag=vec4(color+.028*(hash(gl_FragCoord.xy)-.5),1.);
}`;
