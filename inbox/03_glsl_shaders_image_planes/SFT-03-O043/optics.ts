export const fragment = `
uniform vec2 uSize, uMouse;
uniform vec4 uPlate;
uniform float uTime, uProgress, uHover, uVelocity;
const vec3 charcoal=vec3(0.570,0.440,0.340);
const vec3 flare=vec3(1.000,0.870,0.680);
const vec3 prism=vec3(0.681,0.640,0.866);
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
float s(float x){return sin(5.*x+uTime*.56);}

float join(float a,float b,float k){
  float h=max(k-abs(a-b),0.)/k;
  return min(a,b)-h*h*k*.25;
}
float bead(vec3 p,vec3 centre,float radius){return length(p-centre)-radius;}
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float distanceField(vec3 p){
  float t=uTime;
  p.xy = turn(-0.096)*p.xy;
  
    float path=-.27*p.y*p.y+.16*sin(t-p.y*3.);
    float width=.11+.12*exp(-6.*pow(p.y-.24,2.));
    float mainStream = max(length(vec2(p.x-path,(p.z-.13*cos(p.y*5.+t))*1.3))-width,abs(p.y)-.88);
    for(int i=0;i<4;i++){
      float f=mod(float(i)+t*.48,4.);
      vec2 xy=vec2(-.5+f*.19,-f*.29);
      xy.y+=.56;
      mainStream=join(mainStream,bead(p,vec3(xy,.14*cos(f*2.)),.075+.065*sin(f*1.25)),.15);
    }
    return mainStream;

}
vec3 room(vec3 r){
  float strip=exp(-(10.+uHover*2.)*abs(r.y+0.410*r.x-.29+uMouse.x*.23));
  float bar=exp(-18.*abs(r.x-.68+.21*r.y+uMouse.y*.24));
  float key=pow(max(dot(r,normalize(vec3(-.61,.47,.64))),0.),14.0);
  return charcoal + flare*(strip*0.66+bar*.45+key*.56)
    + prism*.19*exp(-11.*abs(r.y+.81*r.x+.46));
}
vec3 art(vec2 uv){
  vec3 origin=vec3(0,0,3.1);
  vec3 ray=normalize(vec3(uv,-2.35));
  float stroke=exp(-14.*abs(uv.y-0.260*uv.x+s(uv.x)*.06+uVelocity*.12));
  float paper=grain(gl_FragCoord.xy);
  vec3 color=charcoal*(.48+.8*exp(-.83*dot(uv,uv)))+flare*(.07+stroke*.16+paper*.028);
  float along = dot(origin,ray);
  float sphere = along*along-dot(origin,origin)+1.64;
  if(sphere<=0.) return color;
  float travel = -along-sqrt(sphere);
  float limit = -along+sqrt(sphere);
  float d = 1.;
  for(int i=0;i<44;i++){
    d=distanceField(origin+ray*travel);
    if(d<.0018||travel>limit) break;
    travel+=d*0.68;
  }
  if(d<.0035&&travel<limit){
    vec3 p=origin+ray*travel;
    vec2 e=vec2(.003,0);
    vec3 n=normalize(vec3(distanceField(p+e.xyy)-distanceField(p-e.xyy),
      distanceField(p+e.yxy)-distanceField(p-e.yxy),distanceField(p+e.yyx)-distanceField(p-e.yyx)));
    vec3 reflected=reflect(ray,n);
    float f=pow(1.-max(dot(-ray,n),0.),4.);
    float dispersion=.022+uProgress*.084;
    vec3 glint=vec3(room(reflected+vec3(dispersion,0,0)).r,
      room(reflected).g,room(reflected-vec3(dispersion,0,0)).b);
    color=glint*(.64+uProgress*.82)+f*mix(flare,prism,.48);
  }
  return color;
}

void main(){
  vec2 uv=(2.*gl_FragCoord.xy-uSize)/min(uSize.x,uSize.y);
  vec3 color=art(uv);
  color*=1.04-.18*smoothstep(.26,1.86,length(uv));
  color+=grain(gl_FragCoord.xy)*.042;
  gl_FragColor=vec4(pow(max(color,0.),vec3(.92)),1.);
}
`;
