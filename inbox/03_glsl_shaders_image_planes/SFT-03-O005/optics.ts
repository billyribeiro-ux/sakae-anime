export const fragment = `
uniform vec2 uSize, uMouse;
uniform vec4 uPlate;
uniform float uTime, uProgress, uHover, uVelocity;
const vec3 charcoal=vec3(0.075,0.150,0.220);
const vec3 flare=vec3(0.520,0.930,1.000);
const vec3 prism=vec3(0.995,0.414,0.914);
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
  p.xy = turn(-0.012)*p.xy;
  
    float spread=.38+.19*cos(t*.76);
    float pair=join(bead(p,vec3(-spread,.04,.03),.34),
      bead(p,vec3(spread,.04,.03),.34),.17);
    vec3 bridge=p;
    bridge.y-=sin(bridge.x*6.+t)*.06;
    return join(pair,bead(bridge*vec3(.55,1.5,1.),vec3(0),.24),.18);
    
}
vec3 room(vec3 r){
  float strip=exp(-(10.+uHover*2.)*abs(r.y+0.460*r.x-.29+uMouse.x*.23));
  float bar=exp(-18.*abs(r.x-.68+.21*r.y+uMouse.y*.24));
  float key=pow(max(dot(r,normalize(vec3(-.61,.47,.64))),0.),16.0);
  return charcoal + flare*(strip*0.85+bar*.45+key*.56)
    + prism*.19*exp(-11.*abs(r.y+.81*r.x+.46));
}
vec3 art(vec2 uv){
  uv.x -= .36*smoothstep(1.35,1.75,uSize.x/uSize.y);
  vec3 origin=vec3(0,0,3.1);
  vec3 ray=normalize(vec3(uv,-2.35));
  float stroke=exp(-14.*abs(uv.y-0.350*uv.x+s(uv.x)*.06+uVelocity*.12));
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
    travel+=d*0.77;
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
