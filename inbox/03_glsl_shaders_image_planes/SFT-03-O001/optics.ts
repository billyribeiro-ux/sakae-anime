export const fragment = `
uniform vec2 uSize, uMouse;
uniform float uTime, uExposure;

float merge(float a, float b, float k) {
  float h = max(k-abs(a-b),0.)/k;
  return min(a,b)-h*h*k*.25;
}

float field(vec3 p) {
  float t = uTime;
  p.xy -= vec2(.1,-.03);
  float first = length((p-vec3(-.33,.16,0.))*vec3(1.,1.1,1.))- .45;
  float second = length(p-vec3(.38+.15*sin(t*.84),-.18+cos(t)*.12,.09))-.34;
  float third = length(p-vec3(.11,.45+.1*sin(t*1.2),-.06))-.20;
  float bead = length(p-vec3(-.59-.08*sin(t*.9),-.5,.12))-.073;
  return min(merge(merge(first,second,.28),third,.16),bead);
}

vec3 lamps(vec3 r) {
  float stripe = exp(-7.*abs(r.y+.27*r.x-.40));
  float spot = pow(max(dot(r,normalize(vec3(-.68,.56,.52))),0.),12.);
  float edge = exp(-9.*abs(r.x-.7+.23*r.y));
  return vec3(.07,.032,.025)+stripe*vec3(.91,.74,.51)
    +spot*vec3(1.2,.57,.24)+edge*vec3(.36,.25,.18);
}

void main() {
  vec2 uv = (gl_FragCoord.xy*2.-uSize)/min(uSize.x,uSize.y);
  vec3 ro = vec3(0.,0.,3.15);
  vec3 rd = normalize(vec3(uv,-2.0));
  vec3 col = mix(vec3(.075,.036,.025),vec3(.25,.122,.073),exp(-1.2*length(uv+vec2(.38,-.26))));
  col += .064*exp(-11.*abs(uv.y-.35*uv.x+.31+sin(uTime*.7)*.14))*vec3(1.,.63,.36);
  float travel = 1.8;
  for(int i=0;i<44;i++){
    float d = field(ro+rd*travel);
    if(d<.002 || travel>4.6) break;
    travel += d*.82;
  }
  if(travel<4.6){
    vec3 p = ro+rd*travel;
    vec2 e = vec2(.002,0.);
    vec3 n = normalize(vec3(field(p+e.xyy)-field(p-e.xyy),
      field(p+e.yxy)-field(p-e.yxy),field(p+e.yyx)-field(p-e.yyx)));
    vec3 r = reflect(rd,n);
    r.xy += uMouse*.29;
    float fresnel = pow(1.-max(dot(-rd,n),0.),4.);
    vec3 disperse = vec3(lamps(r+vec3(.028,0.,0.)).r,lamps(r).g,lamps(r-vec3(.03,0.,0.)).b);
    col = disperse*(.58+uExposure*.9)+fresnel*vec3(.36,.20,.11);
  }
  float grain = fract(sin(dot(gl_FragCoord.xy,vec2(13.96,78.22)))*43845.3)-.5;
  col += grain*.065;
  gl_FragColor = vec4(pow(max(col,0.),vec3(.83)),1.);
}
`;
