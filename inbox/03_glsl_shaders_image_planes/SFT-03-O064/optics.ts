export const fragment = `
uniform vec2 uSize, uMouse;
uniform vec4 uPlate;
uniform float uTime, uProgress, uHover, uVelocity;
const vec3 charcoal=vec3(0.140,0.045,0.045);
const vec3 flare=vec3(1.000,0.290,0.170);
const vec3 prism=vec3(0.182,0.640,0.402);
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
float s(float x){return sin(5.*x+uTime*.56);}

float windowMask(vec2 tc){
  vec2 q=min(tc,1.-tc);
  return smoothstep(-.006,.006,min(q.x,q.y));
}
float band(float x,float f){return 1.-smoothstep(.04,.17,abs(fract(x*f+.5)-.5));}
float ink(vec2 p){return clamp(smoothstep(.43,.46,fract((p.x+abs(p.y)*.57)*4.)),0.,1.);}
vec3 sheet(vec2 p,float finish){
  float stroke=ink(p);
  float broad=.53+.47*cos(11.*length(p*vec2(.76,1.))+.30*cos(p.x*13.));
  vec3 stock=mix(charcoal,flare,(.15+broad*.49)*(1.-finish*.44));
  return mix(stock,mix(flare,prism,finish),stroke*.86);
}
float heightAt(vec2 p,float t){
  float r=length(p-uMouse*.21);
  return (sin(21.*p.x+3.*abs(p.y)-t)*cos(13.*p.y+2.*t))*.027*exp(-.41*r*r);
}
vec3 art(vec2 uv){
  float t=uTime;
  vec2 tc=(gl_FragCoord.xy/uSize-uPlate.xy)/uPlate.zw;
  vec2 p=(tc-.5)*vec2(uSize.x*uPlate.z/(uSize.y*uPlate.w),1.0);
  vec2 warp=vec2(.22*sin(p.y*8.-t)*cos(p.x*4.),.09*cos(p.y*3.+t));
  float v=clamp(uVelocity,-1.,1.);
  vec2 cursor=p-uMouse*.46;
  float lens=exp(-9.*dot(cursor,cursor));
  float motion=.22+uProgress*.87+uHover*.17;
  vec2 q=p+motion*(warp+cursor*lens*.28+vec2(0.,v*.17));
  vec3 artColor;

  float edge=smoothstep(-.024,.024,tc.x-uProgress+warp.x*.75+sin(p.y*7.-t)*.035);
  vec3 baseA=sheet(q+warp*.22,0.);
  vec3 baseB=sheet(q*vec2(-.93,1.13)+warp*.32,1.);
  artColor=mix(baseB,baseA,edge);
  artColor+=exp(-11.*abs(edge-.5))*prism*.55;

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
