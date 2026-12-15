export const fragment = `
uniform vec2 uSize;
uniform float uTime, uFeed, uPhase;

mat2 turn(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,-s,s,c);
}
float segment(vec2 p,vec2 a,vec2 b) {
  vec2 v=b-a;
  return length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.00001),0.,1.));
}
float letter(vec2 p) {
  float stem=min(segment(p,vec2(-.44,-.51),vec2(-.05,.57)),
                 segment(p,vec2(.41,-.51),vec2(-.05,.57)));
  float bar=segment(p,vec2(-.28,-.13),vec2(.24,-.13));
  return min(stem,bar)-.108;
}
float box(vec3 p,vec3 b,float r) {
  vec3 q=abs(p)-b;
  return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;
}
float extrude(float d,float z) {
  vec2 q=vec2(d,z);
  return length(max(q,0.))+min(max(q.x,q.y),0.);
}

vec2 mould(vec3 p) {
  p.xy=turn(-.16)*p.xy;
  p.xz=turn(.17)*p.xz;
  p.yz=turn(-.12)*p.yz;
  p.y-=.035;
  float channels=letter(p.xy);
  float runner=segment(p.xy,vec2(-.05,.57),vec2(.16,.78))-.039;
  float block=box(p,vec3(.70,.76,.119),.048);
  float machined=extrude(min(channels-.026,runner),abs(p.z-.156)-.119);
  vec2 screw=abs(p.xy)-vec2(.565,.621);
  float recessed=extrude(length(screw)-.049,abs(p.z-.16)-.037);
  float die=max(block,-min(machined,recessed));
  float pouring=max(0.,1.-abs(uPhase-1.));
  float quenched=smoothstep(1.,2.,uPhase);
  float fill=-.52+uFeed*.91+pouring*(.21+.085*sin(uTime*2.8))+quenched*.34;
  float wave=.034*sin(p.x*28.-uTime*5.)*pouring;
  float surge=fill+wave-p.y;
  float surface=.121+pouring*(.008*sin(p.x*11.+p.y*9.-uTime*3.)
    +.010*cos(p.y*14.+uTime*2.));
  float slag=extrude(channels+.010,abs(p.z-surface)-.043);
  float melt=max(slag,-surge);
  vec2 spout=p.xy+vec2(.011*sin(p.y*21.-uTime*4.),0.);
  float stream=segment(spout,vec2(-.05,.58),vec2(-.058,min(fill-.026,.55)))-
    (.009+uFeed*.012);
  float wire=extrude(min(runner+.014,stream),abs(p.z-.151)-.035);
  wire=max(wire,.052-pouring*.078);
  float result=min(melt,wire);
  return die<result?vec2(die,1.):vec2(result,2.);
}

float noise(vec2 p) {
  return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;
}
vec3 material(vec3 p, vec3 ray,float id) {
  vec2 e=vec2(.0024,0.);
  vec3 n=normalize(vec3(mould(p+e.xyy).x-mould(p-e.xyy).x,
    mould(p+e.yxy).x-mould(p-e.yxy).x,mould(p+e.yyx).x-mould(p-e.yyx).x));
  vec3 r=reflect(ray,n);
  float rim=pow(1.-max(0.,dot(n,-ray)),4.);
  float light=pow(max(0.,dot(r,normalize(vec3(-.42,.55,.72)))),12.);
  float strip=exp(-29.*abs(r.y+.42*r.x-.22));
  float lamp=exp(-26.*abs(r.x-.65-.25*r.y));
  float grain=noise(gl_FragCoord.xy);
  if(id<1.5) {
    float cuts=sin(p.y*380.+p.x*47.)*.04+grain*.066;
    vec3 base=vec3(.12,.10,.105)+vec3(.18,.16,.14)*max(n.z,0.);
    return base+cuts+vec3(.87,.46,.27)*(rim*.50+lamp*.47)+vec3(.54,.59,.67)*(light*.67+strip*.63);
  }
  float chill=smoothstep(1.,2.,uPhase);
  float ripple=.55+.45*sin(45.*p.x+23.*p.y-5.*uTime+2.*sin(p.y*13.));
  vec3 hot=vec3(.53,.091,.021)+vec3(.27,.11,.035)*ripple;
  hot+=vec3(.71,.44,.20)*(light*.85+strip*.74+lamp*.20);
  vec3 cold=vec3(.32,.35,.42)+vec3(.52,.55,.70)*(light*.59+strip*.80+rim*.30);
  return mix(hot,cold,chill)+rim*vec3(.78,.40,.15);
}

void main(){
  vec2 uv=(2.*gl_FragCoord.xy-uSize)/min(uSize.x,uSize.y);
  vec3 origin=vec3(0,0,3.1);
  vec3 ray=normalize(vec3(uv,-2.55));
  float vent=exp(-26.*abs(uv.y+.29*uv.x+.35));
  float scale=1.+smoothstep(1.,1.55,uSize.x/uSize.y)*.10;
  origin.z*=scale;
  vec3 col=vec3(.072,.045,.041)+vec3(.23,.10,.055)*exp(-1.13*dot(uv,uv))
    +vent*vec3(.11,.041,.019);
  float along=dot(origin,ray);
  float discriminant=along*along-dot(origin,origin)+1.65;
  if(discriminant>0.){
    float lengthIn=sqrt(discriminant);
    float depth=-along-lengthIn;
    float endDepth=-along+lengthIn;
    vec2 hit=vec2(1.,0.);
    for(int i=0;i<52;i++){
      hit=mould(origin+ray*depth);
      if(hit.x<.0019||depth>endDepth) break;
      depth+=hit.x*.86;
    }
    if(depth<endDepth&&hit.x<.0032) col=material(origin+ray*depth,ray,hit.y);
  }
  col=max(col,0.);
  float peak=max(col.r,max(col.g,col.b));
  float knee=min(peak,.68)+.30*(1.-exp(-max(peak-.68,0.)/.30));
  col*=knee/max(peak,.001);
  col+=noise(gl_FragCoord.xy)*.028;
  gl_FragColor=vec4(pow(max(col,0.),vec3(.85)),1.);
}
`;
