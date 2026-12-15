export const fragment = `
uniform vec2 uSize, uMouse;
uniform vec4 uPlate;
uniform float uTime, uProgress, uHover, uVelocity;
const vec3 charcoal=vec3(0.065,0.190,0.115);
const vec3 flare=vec3(0.720,1.000,0.470);
const vec3 prism=vec3(0.476,0.508,0.970);
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
float s(float x){return sin(5.*x+uTime*.56);}

uniform sampler2D uFluid;
vec3 art(vec2 uv){
  vec2 tc=gl_FragCoord.xy/uSize;
  vec2 p=tc-.5;
  float t=uTime;
  vec2 warp=vec2(.14*sin(6.*p.y-t),.17*sin(4.*p.x+t)*cos(5.*p.y));
  vec2 q=tc+warp*.19;
  vec4 sampleValue=texture2D(uFluid,q);
  float ridge=sampleValue.g;
  float left=texture2D(uFluid,q-vec2(.006,0.)).g;
  float right=texture2D(uFluid,q+vec2(.006,0.)).g;
  float up=texture2D(uFluid,q+vec2(0.,.006)).g;
  vec3 n=normalize(vec3((left-right)*7.,(ridge-up)*7.,1.));
  float light=pow(max(dot(n,normalize(vec3(-.53,.32,.78))),0.),5.);
  float whorl=sin(10.*q.x+7.*q.y+ridge*5.+warp.x*17.);
  vec3 liquid=mix(charcoal,flare,smoothstep(.025,.64,ridge)*.83);
  liquid=mix(liquid,prism,.12+.14*whorl*smoothstep(.03,.45,ridge));
  liquid+=flare*light*(.10+.44*ridge);
  float filament=exp(-10.*abs(ridge-.42))*smoothstep(.012,.105,abs(left-right));
  liquid+=prism*filament*.67;
  return liquid;
}

void main(){
  vec2 uv=(2.*gl_FragCoord.xy-uSize)/min(uSize.x,uSize.y);
  vec3 color=art(uv);
  color*=1.04-.18*smoothstep(.26,1.86,length(uv));
  color+=grain(gl_FragCoord.xy)*.042;
  gl_FragColor=vec4(pow(max(color,0.),vec3(.92)),1.);
}
`;

export const simulation = `
uniform sampler2D uBack;
uniform vec2 uGrid, uDrag;
uniform float uTime, uPressure, uFresh, uVelocity, uHover;
float cell(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  float a=fract(sin(dot(i,vec2(43.13,93.72)))*47521.8);
  float b=fract(sin(dot(i+vec2(1,0),vec2(43.13,93.72)))*47521.8);
  float c=fract(sin(dot(i+vec2(0,1),vec2(43.13,93.72)))*47521.8);
  float d=fract(sin(dot(i+vec2(1,1),vec2(43.13,93.72)))*47521.8);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}

float stream(vec2 p,float t){
  return sin(9.88*p.x+t*.48)*cos(7.22*p.y-.21*t)
    +.3*sin(11.*p.y-.9*t)*sin(7.*p.x+5.*p.y);
}
void main(){
  vec2 tc=gl_FragCoord.xy/uGrid;
  vec2 px=1./uGrid;
  vec2 p=tc-.5;
  float t=uTime;
  vec2 warp=vec2(.14*sin(6.*p.y-t),.17*sin(4.*p.x+t)*cos(5.*p.y));
  vec2 cursor=tc-uDrag;
  float heat=exp(-81.*dot(cursor,cursor))*uHover;
  vec2 e=vec2(.003,0.);
  vec2 curl=vec2(stream(p+e.yx,t)-stream(p-e.yx,t),stream(p-e.xy,t)-stream(p+e.xy,t))/.006;
  vec2 velocity=curl*.032+vec2(-cursor.y,cursor.x)*heat*.73;
  velocity+=vec2(0.,uVelocity*.14);
  vec2 q=clamp(tc-velocity*.018,.002,.998);
  vec2 value=texture2D(uBack,q).rg;
  float f=cell(p*21.00+warp*3.1);
  float h=cell(p*56.00+warp*4.3);
  float eddy=exp(-22.*abs(length(p+warp*.74)-.27-.11*sin(10.*p.x+t*.73)-(f-.5)*.2));
  float side=exp(-21.*abs(p.y+.29*sin(p.x*6.+t*.61)+(f-.5)*.11));
  float domain=exp(-23.*abs(length(p+vec2(.15,-.09))-.20-.03*sin(14.*p.y+t)));
  float pigment=(eddy*.35+side*.28+domain*.26+f*.14+h*.058+.035)*(.69+uPressure*.57);

  vec2 lap=texture2D(uBack,q-px*vec2(1,0)).rg+texture2D(uBack,q+px*vec2(1,0)).rg
    +texture2D(uBack,q-px*vec2(0,1)).rg+texture2D(uBack,q+px*vec2(0,1)).rg-4.*value;
  float feed=.032+uPressure*.029;
  float binding=value.x*value.y*value.y;
  value+=vec2(.34*lap.x-binding+feed*(1.-value.x),
    .17*lap.y+binding-(feed+.052)*value.y);
  value.y=max(value.y,pigment*.023+heat*.042);
  pigment=smoothstep(.28,.58,pigment*f+.31*h)*.63;

  value=mix(value,vec2(1.-pigment*.59,pigment),uFresh);
  gl_FragColor=vec4(clamp(value,0.,1.),0.,1.);
}
`;
