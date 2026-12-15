export const fragment = `
uniform vec2 uSize, uMouse;
uniform vec4 uPlate;
uniform float uTime, uProgress, uHover, uVelocity;
const vec3 charcoal=vec3(0.065,0.190,0.115);
const vec3 flare=vec3(0.720,1.000,0.470);
const vec3 prism=vec3(0.476,0.508,0.970);
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
float s(float x){return sin(5.*x+uTime*.56);}

float windowMask(vec2 tc){
  vec2 q=min(tc,1.-tc);
  return smoothstep(-.006,.006,min(q.x,q.y));
}
float band(float x,float f){return 1.-smoothstep(.04,.17,abs(fract(x*f+.5)-.5));}
float ink(vec2 p){return clamp(max(band(p.x+abs(p.y)*.5+.055*sin(p.y*17.),10.),band(p.y,3.)),0.,1.);}
vec3 sheet(vec2 p,float finish){
  float stroke=ink(p);
  float broad=.53+.47*cos(11.*length(p*vec2(.76,1.))+.30*cos(p.x*13.));
  vec3 stock=mix(charcoal,flare,(.15+broad*.49)*(1.-finish*.44));
  return mix(stock,mix(flare,prism,finish),stroke*.86);
}
float heightAt(vec2 p,float t){
  float r=length(p-uMouse*.21);
  return (sin(18.*p.y+p.x*10.-t)*cos(13.*p.x+6.*r+t))*.027*exp(-.41*r*r);
}
vec3 art(vec2 uv){
  float t=uTime;
  vec2 tc=(gl_FragCoord.xy/uSize-uPlate.xy)/uPlate.zw;
  vec2 p=(tc-.5)*vec2(uSize.x*uPlate.z/(uSize.y*uPlate.w),1.0);
  vec2 warp=vec2(.14*sin(6.*p.y-t),.17*sin(4.*p.x+t)*cos(5.*p.y));
  float v=clamp(uVelocity,-1.,1.);
  vec2 cursor=p-uMouse*.46;
  float lens=exp(-9.*dot(cursor,cursor));
  float motion=.22+uProgress*.87+uHover*.17;
  vec2 q=p+motion*(warp+cursor*lens*.28+vec2(0.,v*.17));
  vec3 artColor;

  vec2 normPoint=q;
  normPoint=q+vec2(.064*sin(q.y*19.),.08*cos(q.x*20.));
  vec2 d=vec2(.004,0.);
  float z=heightAt(normPoint,t);
  vec3 n=normalize(vec3((z-heightAt(normPoint+d.xy,t))/d.x,
    (z-heightAt(normPoint+d.yx,t))/d.x,2.75));
  vec3 ray=normalize(vec3(.38*p,-1.));
  float eta=1./(1.16+uProgress*.52);
  vec2 red=refract(ray,n,eta-.047).xy;
  vec2 green=refract(ray,n,eta).xy;
  vec2 blue=refract(ray,n,eta+.061).xy;
  vec3 split=vec3(sheet(q+red*.7,0.).r,sheet(q+green*.7,.25).g,sheet(q+blue*.7,1.).b);
  float jacobian=length(dFdx(green))+length(dFdy(green));
  float iris=exp(-39.*abs(length(p*vec2(.83,1.))-.29-.028*sin(6.*atan(p.y,p.x)+t)));
  split=mix(split*.71,split,exp(-1.4*dot(p,p)))+iris*mix(flare,prism,clamp(n.x*.65+.5,0.,1.))*.53;

  float caustic=exp(-5.*abs(jacobian*41.-1.));
  artColor=split*.80+flare*caustic*.34+prism*.36*pow(1.-n.z,2.);

  float registration=max(band(tc.x-.07,1.)*band(tc.y-.07,1.),band(tc.x-.93,1.)*band(tc.y-.93,1.));
  vec3 margin=charcoal*(.62+.3*exp(-dot(uv,uv)))+flare*(.06+registration*.18);
  return mix(margin,artColor,windowMask(tc));
}

void main(){
  vec2 uv=(2.*gl_FragCoord.xy-uSize)/min(uSize.x,uSize.y);
  vec3 color=art(uv);
  color*=1.04-.18*smoothstep(.26,1.86,length(uv));
  color+=grain(gl_FragCoord.xy)*.042;
  gl_FragColor=vec4(pow(max(color,0.),vec3(.92)),1.);
}
`;
