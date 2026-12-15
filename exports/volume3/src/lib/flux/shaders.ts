import type { Score } from "./stage";
const vertex =
  "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(2.*p-1.,0.,1.);}";
const prelude =
  "#version 300 es\n" +
  `
precision highp float;
uniform vec2 resolution,pointer;
uniform vec3 ink[5];
uniform vec4 a,b,c;
uniform float ti,travel,N,variant;
out vec4 outColor;
#define PI 3.14159265359
#define TAU 6.28318530718
#define S(x) clamp((x),0.,1.)
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 f=fract(p),i=floor(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
mat2 turn(float x){float t=cos(x),s=sin(x);return mat2(t,s,-s,t);}
float fbm(vec2 p){
 float n=.5*noise(p);
 p=turn(.61)*p*2.17+10.;
 n+=.25*noise(p);
 p=turn(-1.02)*p*2.26-3.;
 n+=.125*noise(p);
 return n+.0625*noise(2.23*p);
}
vec3 ramp(float t){
 float z=S(t)*4.;
 return mix(mix(ink[0],ink[1],S(z)),mix(mix(ink[2],ink[3],S(z-2.)),ink[4],S(z-3.)),S(z-1.));
}
float sq(float t){return t*t;}
float band(float d,float w){return 1.-smoothstep(0.,w,abs(d));}
float sun(vec2 p,float radius){return 1.-smoothstep(radius-.002,radius+.002,length(p));}
float stars(vec2 p,float seed){
 vec2 z=p*170.+seed;
 return step(.97,hash(floor(z)))*band(length(fract(z)-.5),.22);
}
float pulse(){return .5+.5*sin(ti+TAU*a.y);}
`;
const stone = `
float stone(vec3 p){
 p.xz*=turn(ti+travel*3.7+a.x*6.+pointer.x);
 p.xy*=turn(.4*sin(ti+3.*a.z)+pointer.y-.55);
 p.yz*=turn(.5*travel+b.z*.7);
 float r=.57+.20*a.x;
 if(variant<.5){
  p.xz*=turn(p.y*(2.6+4.*a.y));
  vec2 d=abs(vec2(length(p.xz)-(.22+.17*cos(p.y*4.)),p.y))-vec2(.09+.053*cos(atan(p.z,p.x)*N),.65);
  return length(max(d,0.))+min(max(d.x,d.y),0.)-.035;
 }
 if(variant<1.5){
  p.y+=.18*sin(atan(p.z,p.x)*floor(2.+b.y*4.)+2.*ti);
  return length(vec2(length(p.xz)-.51,p.y))-(.082+.115*b.x);
 }
 if(variant<2.5){
  float q=atan(p.z,p.x),ph=atan(p.y,length(p.xz));
  return length(p)-r*.86-.091*sin(4.*ph+sin(q*3.+ti*2.))*cos(5.*q+ti);
 }
 if(variant<3.5){
  p.xy*=turn(.21*cos(ti)+p.z*.72);
  float q=atan(p.y,p.x);
  float pr=.4+.18*cos(q*floor(3.+5.*a.w));
  return length(vec2(length(p.xy)-pr,p.z))-.105-.04*b.y;
 }
 vec3 o=vec3(.35,.18*sin(2.*ti),0.);
 float f=length(p-o)-.38,g=length(p+o)-.39;
 float d=max(.32-abs(f-g),0.);
 return min(f,g)-d*d/.128e1+.018*sin(p.y*27.+ti);
}
vec3 normal(vec3 p){
 vec2 e=vec2(.0025,-.0025);
 return normalize(e.xyy*stone(p+e.xyy)+e.yyx*stone(p+e.yyx)+e.yxy*stone(p+e.yxy)+e.xxx*stone(p+e.xxx));
}
vec3 render(vec2 p){
 p.x+=.24*(c.x-.5);
 p*=turn(c.w*.6-.28);
 vec3 ro=vec3(0.,0.,2.85),rd=normalize(vec3(p*(1.1-.35*travel),-1.65));
 float t=1.78,d=1.;
 for(int i=0;i<52;i++){
  d=stone(ro+rd*t);
  if(d<.002||t>3.95)break;
  t+=d*(variant==4.?.64:.46);
 }
 vec3 col=mix(ink[0],ink[1],S(.48+p.y*.57))+.115*exp(-dot(p,p)*3.)*ink[2];
 if(t>3.95||d>.01)return col;
 vec3 x=ro+rd*t,n=normal(x),l=normalize(vec3(cos(ti)*.6-1.,1.,.55));
 float dif=dot(n,l),face=S(-dot(n,rd));
 float sh=pow(S(dot(n,normalize(l-rd))),72.);
 // Backscatter through thin edges, softer than the reflected grazing highlight.
 float thickness=max(0.,-stone(x-.19*n));
 float lit=S(.5+.5*dif);
 vec3 resin=ramp(.18+.68*lit+.06*sin(x.y*90.+2.*ti));
 vec3 scatter=exp(-vec3(5.,13.,20.)*thickness)*S(.6-dif)*ink[3];
 vec3 v=reflect(rd,n);
 float softbox=smoothstep(.75,.79,v.y)*.7+band(v.x-.42,.073)*.4;
 return resin*(.58+.44*lit)+scatter*.59+(softbox+sh)*ink[4]+ink[3]*.69*pow(1.-face,3.);
}
`;
const peaks = `
vec3 render(vec2 p){
 float horizon=.19*(a.x-.5)+.09;
 p.y-=horizon;
 float base=p.y;
 bool water=(variant==1.||variant==2.)&&base<-.16;
 if(water){
  float f=fbm(vec2(p.x*9.,p.y*94.+2.*sin(ti)));
  p.y=-p.y-.32+.084*(f-.46);
  p.x+=.045*f;
 }
 float drift=travel-0.5+.42*pointer.x;
 vec2 light=vec2((a.w-.5)*.8+drift*.19,.14+.13*b.w+.05*cos(ti));
 float radius=.045+.132*a.y;
 vec3 sky=ramp(.17+.62*exp(-abs(p.y)*4.));
 vec2 cloud=p*vec2(2.,9.)+vec2(cos(ti)*.4+travel,sin(ti)*.14);
 sky+=ink[3]*.29*smoothstep(.41,.84,fbm(cloud));
 vec3 col=sky+ink[4]*(sun(p-light,radius)*.64+.36*exp(-distance(p,light)*8.));
 if(variant==2.)col-=.55*ink[1]*sun(p-light+vec2(radius*.61,0.),radius*.8);
 if(variant==3.)col+=ink[4]*stars(p,a.w)*.65;
 for(int i=0;i<9;i++){
  float f=float(i)/8.,q=1.-f;
  float u=p.x*(1.+a.y*2.)+17.*f+drift*(.07+f*f*.8)+.054*cos(ti+f*3.);
  float n=fbm(vec2(u,2.*a.z+f*9.));
  if(variant==0.)n=1.-abs(n*2.-1.);
  if(variant==1.)n=.6*n+.4*floor(n*9.)/9.;
  if(variant==2.)n=.8*n+.3*abs(sin(u*3.));
  if(variant==3.)n=floor(n*22.)/22.;
  if(variant==4.)n=.12*n+.55+.21*cos(u*2.+f*13.);
  float h=(n-.41)*(.27+.26*c.z)-f*.56;
  float edge=p.y-h;
  float haze=(.55+.23*cos(f*8.+a.z))*q;
  vec3 land=mix(ramp(.13+.18*q+.1*sin(u*1.2)),sky,haze);
  land+=ink[3]*(.23*q+.13)*exp(-abs(edge)*24.);
  if(variant==4.)land=mix(land,ink[3],.14+.13*sin(u*3.));
  col=mix(col,land,1.-smoothstep(-.002,.002,edge));
 }
 if(water)col=col*.66+.32*ink[4]*band(p.x-light.x,.18)*(.4+noise(vec2(p.x*4.,base*204.+sin(ti))));
 return col;
}
`;
const optics = `
float sheet(vec2 p){
 float r=length(p),q=atan(p.y,p.x);
 if(variant==0.)return .3*cos(r*(N+6.)-ti)*exp(-r);
 if(variant==1.)return sqrt(max(0.,.23-dot(p,p)))*.8;
 if(variant==2.)return .18*abs(sin((p.x+.08*sin(p.y*10.))*N));
 if(variant==3.)return .081*cos(q*N+ti+r*10.)*smoothstep(.015,.18,r);
 return .17*abs(cos(q*3.+ti))*r+.24*r;
}
float source(vec2 p){
 float z=sin(6.*p.x+2.*ti+5.*a.y)*cos(7.*p.y+sin(ti));
 z+=.37*sin(p.y*34.+4.*p.x);
 z+=1.8*band(p.x+.17*sin(ti),.14)+.4*band(p.y-.1,.05);
 return .37+.33*z;
}
vec3 render(vec2 p){
 p*=turn(c.z*PI+sin(ti)*.25+travel*1.5);
 p+=pointer*.17-.085;
 float h=sheet(p);
 vec3 n=normalize(vec3(sheet(p+vec2(.002,0))-h,sheet(p+vec2(0,.002))-h,.002));
 vec3 ray=normalize(vec3(p,-1.3));
 vec3 col=vec3(0.);
 for(int i=0;i<3;i++){
  vec3 bent=refract(ray,n,.64+.042*float(i));
  col[i]=ramp(source(p+bent.xy*(.54+.37*b.y)+travel*.26))[i];
 }
 vec3 r=reflect(ray,n);
 float sparkle=pow(S(dot(r,normalize(vec3(-.3,.7,.6)))),76.);
 col+=sparkle+ink[4]*.53*band(r.y-.13,.074);
 return col;
}
`;
const clouds = `
vec3 render(vec2 p){
 vec3 col=ink[0]+.33*ink[1]*fbm(p*6.+a.x*15.)+ink[4]*stars(p,a.x)*.66;
 p+=.22*(pointer-.5)+.11*vec2(cos(ti),sin(ti));
 p*=turn(b.w*4.+travel*1.4);
 if(variant==3.)p.y*=1.53;
 float r=length(p),q=atan(p.y,p.x);
 float trans=1.;
 for(int i=0;i<20;i++){
  float z=float(i)*.072-.68;
  vec2 uv=p*turn(z*(.6+1.1*c.z)+.1*sin(ti));
  uv+=.13*vec2(cos(ti+z*2.7),sin(ti-z*2.));
  float density=noise(uv*4.+z*2.)*.6+noise(uv*9.-z*4.)*.31+noise(uv*21.+a.z*17.)*.09;
  float shape=length(vec3(p,z));
  float fog=max(.0,density-.37);
  if(variant==0.)fog*=exp(-3.7*abs(p.y-.13*sin(6.*p.x+ti)-.3*z));
  if(variant==1.)fog*=exp(-6.*abs(.38*p.y+.17*sin(5.*p.x+ti+z*2.)));
  if(variant==2.)fog*=exp(-7.*abs(shape-.39));
  if(variant==3.)fog*=exp(-6.*abs(r-.32-.067*cos(q*4.+z*4.+ti)));
  if(variant==4.)fog*=exp(-3.*shape);
  float alpha=1.-exp(-fog*(.7+1.5*a.x));
  col+=trans*alpha*ramp(.08+.45*density+1.68*fog)*1.25;
  trans*=1.-alpha;
 }
 if(variant==0.||variant==3.)col+=ink[4]*(.88*exp(-r*13.)+.14*exp(-abs(p.y)*102.-abs(p.x)*4.));
 float grit=noise(p*160.+a.w*43.)*.28+noise(p*73.-.18*cos(ti))*.33+noise(p*31.+.26*sin(ti))*.39;
 col*=.7+.55*grit;
 col=col/(.91+.21*col);
 col+=stars(p*1.2,a.w)*ink[4]*.84;
 if(variant==2.)col=mix(col,ink[0]*.61,sun(p,.245+.045*pulse()))+ink[4]*band(r-.245-.045*pulse(),.014);
 return col;
}
`;
const liquid = `
float heightField(vec2 p){
 float h=0.;
 if(variant==0.)h=sin(5.*p.y+sin(9.*p.x+cos(ti*2.))+ti)*cos(p.x*4.-ti);
 if(variant==1.)h=sin(length(p)*N*2.-ti*3.)+cos(p.x*4.-p.y*6.+ti);
 if(variant==2.)h=sin(32.*length(p)+fbm(p*3.+cos(ti))*8.+ti);
 if(variant==3.)h=3.*fbm(2.*p+fbm(p+sin(ti)));
 if(variant==4.)h=cos(9.*p.x+fbm(p*1.4+.37*sin(ti))*12.+ti);
 return h;
}
vec3 render(vec2 p){
 p*=turn(PI*a.x+.4*sin(ti)+travel*1.9);
 p+=.4*(pointer-.5);
 p*=.62+a.y*.73+.25*travel;
 float h=heightField(p);
 vec3 n=normalize(vec3(dFdx(h),dFdy(h),15./min(resolution.x,resolution.y)));
 vec3 v=normalize(vec3(-p,1.));
 vec3 r=reflect(-v,n);
 float sheen=smoothstep(.28,.72,r.y)+.22*band(r.x+.24,.15)+.15*band(r.y+.14,.037);
 float bead=pow(S(dot(r,normalize(vec3(.68,.07,.45)))),34.);
 vec3 col=ramp(.29+.19*h+.16*sin(h*12.+ti)+.39*sheen);
 return col*.93+ink[4]*(bead+.11*sheen);
}
`;
const finish = `
void main(){
 vec2 uv=gl_FragCoord.xy/resolution;
 vec2 p=(uv-.5)*resolution/min(resolution.x,resolution.y);
 p*=1.2-c.x*.36;
 vec3 rgb=render(p);
 rgb*=1.-dot(uv-.5,uv-.5)*.61;
 rgb+=.045*(hash(gl_FragCoord.xy)-.5);
 outColor=vec4(rgb,1.);
}
`;
export function shader(canvas: HTMLCanvasElement, s: Score) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return;
  const pipe = gl.createProgram()!;
  function compile(kind: number, source: string) {
    const part = gl!.createShader(kind)!;
    gl!.shaderSource(part, source);
    gl!.compileShader(part);
    gl!.attachShader(pipe, part);
    gl!.deleteShader(part);
  }
  compile(gl.VERTEX_SHADER, vertex);
  compile(gl.FRAGMENT_SHADER, prelude + [stone, peaks, optics, clouds, liquid][s.family] + finish);
  gl.linkProgram(pipe);
  const close = () => {
    gl.deleteProgram(pipe);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  if (!gl.getProgramParameter(pipe, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(pipe));
    close();
    return;
  }
  gl.useProgram(pipe);
  const loc = (n: string) => gl.getUniformLocation(pipe, n);
  const clock = loc("ti"),
    progress = loc("travel"),
    mouse = loc("pointer"),
    viewport = loc("resolution");
  gl.uniform1f(loc("variant"), s.style);
  gl.uniform1f(loc("N"), s.steps);
  gl.uniform3fv(
    loc("ink[0]"),
    s.color.flatMap((hex) =>
      hex
        .slice(1)
        .match(/../g)!
        .map((q) => parseInt(q, 16) / 255),
    ),
  );
  for (const [j, name] of ["a", "b", "c"].entries())
    gl.uniform4fv(loc(name), s.shape.slice(j * 4, j * 4 + 4));
  return {
    close,
    draw(phase: number, p: number, x: number, y: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(viewport, canvas.width, canvas.height);
      gl.uniform2f(mouse, x, 1 - y);
      gl.uniform1f(clock, phase);
      gl.uniform1f(progress, p);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
