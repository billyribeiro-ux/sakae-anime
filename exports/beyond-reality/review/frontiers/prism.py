from gl import *
def shade(i,row):
 title,desc,label,pal,form=row
 colors=pal.split()
 lut=','.join(str(int(c[j:j+2],16)) for c in [colors[0],colors[1],colors[2],colors[3],colors[1],colors[0],colors[2],colors[3]] for j in [0,2,4])
 def adapt(s):
    return s.replace('   let frame=0','''   const lut=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,lut);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,8,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(['''+lut+''']));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   let frame=0''').replace('     gl.deleteProgram','     gl.deleteTexture(lut);\n     gl.deleteProgram').replace('RES/surface','670/surface')
 field="""uniform sampler2D enamel;
   float mapScene(vec3 q){
     float t=time*.54+aperture*3.,k=aperture;
     q.xz*=rot(t);q.yz*=rot(.6+.38*cos(t));
     FORM
   }""".replace('FORM',form)
 body="""vec3 eye=vec3(0,0,3.1),ray=normalize(vec3(p,-2.75)),q;
     col=mix(dark,low,.52*exp(-.93*r*r));
     float depth=0.,d;
     for(int i=0;i<54;i++){
       q=eye+ray*depth;
       d=mapScene(q);
       if(d<.0016||depth>5.)break;
       depth+=d*.75;
     }
     if(d<.003){
       vec2 e=vec2(.003,0);
       vec3 n=normalize(vec3(mapScene(q+e.xyy),mapScene(q+e.yxy),mapScene(q+e.yyx))-d);
       vec3 h=reflect(ray,n);
       float g=clamp(1.+dot(ray,n),0.,1.);
       col=texture(enamel,vec2(.5+.31*h.y+.11*h.x+.06*sin(t),.5)).rgb;
       col*=.67+.32*n.y;
       col+=high*(pow(g,3.)+.71*pow(max(0.,dot(h,normalize(vec3(.7,1,-.4)))),24.));
     }"""
 lens(i,0,0,0,0,(title,desc,label,pal,'Make a rotating optical sculpture. March along the primary ray, take a one-sided surface gradient and sample an eight-stop reflectance texture with a cubic rim.',body,field,adapt),'prisms',3 if i==23 else [6,2,7,1,5,4,8,0,3,9][i%10])
rows=[
('Silken knot','A polished ring twists into a satin knot.','Pinch','130d19 542277 e57cff fff5ca','float a=atan(q.z,q.x);return length(vec2(length(q.xz)-.61,q.y-.23*sin(a*3.)))-.11-k*.08;'),
('Ripple orb','A sphere of mercury takes the shape of a sound wave.','Pitch','0c1124 343d89 91baff f9fcfe','return length(q)-.63-.065*sin(q.y*(16.+9.*k));'),
('Candy stack','Five candy wafers balance on their edges.','Spacing','200e18 832931 fe8387 fde4b9','float h=.21+.09*k;q.y-=clamp(round(q.y/h),-2.,2.)*h;return max(length(q.xz)-.57,abs(q.y)-.046)-.036;'),
('Marigold','A marigold forged from spun gold.','Bloom','211009 9f4012 f5911b fff39d','float a=atan(q.z,q.x);q.xz*=rot(mod(a+.31416,.62832)-.31416-a);q.x-=.45;return length(q*vec3(.45,1.,1.))-.12-.06*k;'),
('Peridot','A hollow gemstone flashes at each corner.','Cut','061d1b 13645b 92ecbf fffaa9','q=abs(q);return max((q.x+q.y+q.z-1.07)*.57,.38+k*.16-length(q.xy))-.022;'),
('Dumbbell','Two candy drops merge into a single bead.','Pull','1b0c1b a92860 ff5d26 ffed89','float a=length(q-vec3(.28+k*.3,0,0)),b=length(q+vec3(.28+k*.3,0,0));return min(a,b)-.37-.15*pow(max(0.,1.-abs(a-b)*1.8),2.);'),
('Rivet','A square loop with rolled steel corners.','Rim','141429 3a4289 beb4e3 fbf4c9','vec2 h=abs(q.xz)-.4;return length(vec2(length(max(h,0.))+min(max(h.x,h.y),0.)-.21,q.y))-.08-.12*k;'),
('Papaya','A carved tropical fruit turns under hot lights.','Groove','28131a 861b14 ffc838 fffcb4','float a=atan(q.x,q.z);return length(q*vec3(1.,.55,1.))-.44-(.03+k*.04)*sin(a*8.);'),
('Phases','Three nested halos rotate independently.','Phase','110e2c 561d98 c44eef ffc878','float d=1.;for(int j=0;j<3;j++){q.xy*=rot(.82+.53*k);d=min(d,length(vec2(length(q.xz)-.38-.2*float(j),q.y))-.063);}return d;'),
('Toy block','A chrome cube with three round windows.','Bore','091722 175a80 70d8fa fff3d8','vec3 h=abs(q)-.46;float hole=min(length(q.xy),min(length(q.xz),length(q.yz)));return max(length(max(h,0.)),.25+k*.13-hole)-.075;')]
for i,r in enumerate(rows):shade(i,r)
more=[
('Whisk','Loops of wire form the outline of a pear.','Width','0c1328 264286 72decf fff4d7','float a=atan(q.z,q.x);q.xz*=rot(mod(a+.2618,.5236)-.2618-a);q.x-=.32+.09*k-.15*q.y;return length(vec2(length(q.xy*vec2(1.,.46))-.36,q.z))-.032;'),
('Ruffles','Porcelain ripples circle the lip of a vessel.','Crimp','200c20 97345d f59189 fff0d3','float a=atan(q.z,q.x);float r=length(q.xz)-.41-.22*q.y-.08*cos(a*9.+q.y*4.);return max(abs(r)-.06,abs(q.y)-.46-k*.16)*.65;'),
('Reactor','A metallic core floats within a wide outer band.','Aperture','180e09 94352a e89d28 ffffc2','return min(length(q)-.35,length(vec2(length(q.xy)-.68,max(0.,abs(q.z)-.29*k)))-.078);'),
('Rainstone','A small droplet rolls into a larger sphere.','Bridge','021525 167783 5ad3cf ddfce7','float a=length(q)-.52,b=length(q-vec3(.6*cos(t),.6*sin(t),.07))-.32;return min(a,b)-(.08+k*.13)*pow(max(0.,1.-abs(a-b)*2.),2.);'),
('Crown wheel','Alternating silver and blue teeth mark a turning wheel.','Depth','0c1420 3d529f a2cde4 fface1','float a=atan(q.z,q.x);return max(abs(length(q.xz)-.58)-.088-.049*cos(14.*a),abs(q.y)-.08-.16*k)-.03;'),
('Nacre','A spiral shell grows from pearlescent discs.','Curl','230c1a 7d396d f199b4 fff7ac','float d=2.;for(int i=0;i<11;i++){float f=float(i)*.1;q.xz*=rot(.62+k*.18);d=min(d,length(q-vec3(.56*f,f*.55-.28,0))-.08-f*.18);}return d;'),
('Hex nut','A jewel sits in a six-sided collar.','Wall','131116 624783 e5b293 fff8be','vec3 b=abs(q);float j=max(dot(b.xz,vec2(.866,.5)),b.z);return max(max(j-.56,.26+k*.16-length(q.xz)),b.y-.25)-.05;'),
('Lavender','Seedlike pearls grow in pairs along a central stem.','Branch','11192a 3f428e cc9ada fdebc4','q.xz*=rot(floor(q.y/.22)*.8);q.y-=.22*clamp(round(q.y/.22),-3.,3.);q.x=abs(q.x)-.23;return (length(q*vec3(.54,1.,1.))-.10-.05*k)*.72;'),
('Corkscrew','A ribbon wraps around an invisible cylinder.','Pitch','121128 753ca2 fd4943 ffc848','float a=atan(q.z,q.x);return max(length(vec2(length(q.xz)-.39,.37*sin(6.*q.y-a)))-.093-.05*k,abs(q.y)-.74)*.48;'),
('Periscope','Polished tubes cross at right angles.','Gauge','141523 195484 08cddd fef7b4','q=abs(q);return min(max(abs(length(q.yz)-.29)-.041,q.x-.77),max(abs(length(q.xy)-.32)-.07*k,q.z-.69));'),
('Bubble wrap','A soft sheet holds sixteen beads of metal.','Inflate','261330 7d2d6a f57b6d fddebb','vec2 c=clamp(round(q.xy/.36-.5),-2.,1.);q.xy-=(c+.5)*.36;q.z-=.13*cos(t+c.x+c.y);return length(q)-.096-.08*k;'),
('Asterisk','Six rays meet at a point of brilliant light.','Taper','0b1419 14736c f5ba28 fff0b8','q=abs(q);float d=min(max(length(q.xy),q.z-.68),min(max(length(q.xz),q.y-.68),max(length(q.yz),q.x-.68)));return d-.08-.12*k;'),
('Portico','A mirrored arch stands on two columns.','Height','281126 ac3024 e99028 fff2bd','q.y-=.18;return max(length(vec2(length(vec2(q.x,max(q.y,0.)))-.48,q.z))-.14,-q.y-.73-k*.12);'),
('Flower box','Hammered petals surround a polished center.','Spread','231119 962131 f76a23 fffdbc','float d=length(q)-.22;for(int n=0;n<6;n++){q.xy*=rot(1.0472);d=min(d,length((q-vec3(.53,.0,.0))*vec3(.59,1.,1.1))-.145-.07*k);}return d*.81;'),
('Isobar','A ringed jewel splits into two orbits.','Tilt','190c21 6331ae ff70de ffe4af','float d=length(vec2(length(q.xz)-.6,q.y))-.115;q.xy*=rot(1.+k);return min(d,length(vec2(length(q.xz)-.59,q.y))-.118);')]
for i,r in enumerate(more,10):shade(i,r)
