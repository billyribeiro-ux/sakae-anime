from gl import *
def sw(i,name,desc,label,pal,count,body,mask,layout=None):
 def adapt(script):
    return script[:script.index('   stage(gl.VERTEX')]+"""   stage(gl.VERTEX_SHADER,`uniform vec2 size;
   uniform float time, aperture;
   out vec2 q;
   out vec3 shade;
   float hash(float j){return fract(sin(j*327.4+4.7)*1768.5);}
   void main(){
     q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;
     float j=float(gl_InstanceID),f=j/COUNT.,u=hash(j),v=hash(j+47.),w=hash(j-175.);
     float k=aperture,t=time*RATE+3.*k,pi=3.141593;
     vec3 dark=COL0,low=COL1,mid=COL2,high=COL3;
     vec2 dim=size/min(size.x,size.y);
     BODY
     vec2 p=at+mat2(cos(a),sin(a),-sin(a),cos(a))*(q*scale);
     gl_Position=vec4(p/dim,0.,1.);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec2 q;
   in vec3 shade;
   out vec4 pixel;
   void main(){
     float x=q.x,y=q.y,r=length(q);
     MASK
     pixel=vec4(shade*light,1.);
   }`);
""".replace('MASK',mask).replace('COUNT',str(count))+script[script.index('   gl.linkProgram'):].replace('gl.drawArrays(gl.TRIANGLES,0,3);',"""gl.clearColor(CLEAR,1);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,"""+str(count)+');').replace('CLEAR',','.join(str(round(int(pal[z:z+2],16)/255,4)) for z in [0,2,4]))
 note='Arrange '+str(count)+' instanced quads as '+desc[0].lower()+desc[1:]+' Shape each silhouette in local coordinates and advance its phase from the instance index.'
 lens(i,0,0,0,0,(name,desc,label,pal,note,body, '',adapt),'swarms',layout if layout!=None else [4,6,3,8,7,0,9,2,5,1][i%10])
dot='if(r>1.)discard;float light=.5+.5*sqrt(1.-r*r)-.28*x+.2*y;'
leaf='if(abs(y)>1.-x*x)discard;float light=.6+.38*step(0.,y)+.17*x;'
bar='float light=.7+.3*step(x,y);'
disc='if(r>1.)discard;float light=.8+.2*step(.8,r);'
ring='if(abs(r-.78)>.2)discard;float light=.8+.2*y;'
sw(0,'Firebirds','A murmuration unfurls over the volcanic rim.','Lift','180925 762870 ff5032 ffea99',1450,"""
     float h=f*7.-3.5,l=cos(2.5*h+t),b=sin(h*3.+t);
     vec2 at=vec2(h,.55*b+.3*cos(h*5.-t)+(.08+.44*k)*(v-.5)*(2.+l));
     vec2 scale=vec2(.011+.077*pow(u,4.),.009+.038*abs(sin(t*4.+w*15.)));
     float a=.7*l-.45*sin(h*5.-t);
     shade=mix(low,mix(mid,high,pow(u,4.)),w);
""","if(abs(y-abs(x)*.86+.3)>.39*(1.-abs(x)))discard;float light=1.+.26*x;")
sw(1,'King tide','Foam pearls roll through a curling wave.','Curl','041b31 096279 58d6bc f9f6db',2800,"""
     float h=v*7.+t*.31,g=h+sin(h*.5)*.5,R=.035+.13*h;
     vec2 at=vec2(cos(g),sin(g))*R*(.6+.4*u)+.24*vec2(cos(g*2.),k);
     float a=w*pi;
     vec2 scale=vec2(.01+.073*pow(f,5.))*(.6+k);
     shade=mix(low,mix(mid,high,pow(u,5.)),.25+.75*f);
""",dot)
sw(2,'Barley','The wind combs a field of gold.','Gust','19271a 406635 e6ad36 fff2be',3200,"""
     float h=6.*u-3.,l=.5+.5*sin(5.*h+f*4.-t*2.);
     float a=1.57-.9*k*l-.42*w;
     vec2 at=vec2(h+.19*cos(a),.63+.15*cos(h*3.)-f*1.9+.09*v);
     vec2 scale=vec2(.06+.14*w,.006+.012*v);
     shade=mix(low,mix(mid,high,l),(.13+.87*v)*(1.-.65*f));
""",leaf)
sw(3,'Motel Lux','Sunlight breaks across a wall of rotating brass tiles.','Turn','281015 8a2837 fc8051 fff59a',1400,"""
     vec2 at=(vec2(mod(j,50.)-24.5,floor(j/50.)-13.5))*.106;
     float g=length(at)*5.-t*2.+3.*k*at.x,a=.785+.4*sin(g);
     vec2 scale=.04*vec2(1.,cos(g+w*.27));
     shade=mix(low,mix(mid,high,pow(abs(cos(g)),8.)),.52+.48*sin(g+.8));
""",bar)
sw(4,'Nautile','Shell ridges fold inward on a logarithmic spiral.','Whorl','100e1b 3d2a72 d090de fff7d0',260,"""
     float g=f*25.+t*.26,R=exp((f-1.)*(3.+k));
     float a=g+.65+.3*sin(35.*f-t);
     vec2 at=R*vec2(cos(g),sin(g)),scale=vec2(.31,.076)*R;
     shade=mix(low,mix(mid,high,u),f);
""",leaf)
sw(5,'Static bloom','Luminous spines open in concentric waves.','Bias','06151c 0b637b 00ffda fdfe96',1100,"""
     float h=j*2.39996,l=sqrt(f),b=l*12.-t*2.;
     float a=h+k*sin(b);
     vec2 at=vec2(cos(h),sin(h))*l*(.8+.19*cos(b)),scale=vec2(.05+.12*pow(w,4.),.005);
     shade=mix(low,mix(mid,high,w),.56+.44*sin(b));
""",leaf)
sw(6,'Still falling','Confetti drifts through an open skylight.','Drift','4c1697 9e65fd ff8cad ffffa3',630,"""
     float h=t*(.12+.43*f)+u*5.,a=h*2.+v*7.;
     vec2 at=vec2((v-.5)*4.7+.5*k*cos(a),dim.y*(1.2-2.4*fract(h*.5)));
     vec2 scale=vec2(.007+.04*f*f,.012+.065*f*abs(sin(a)));
     shade=mix(low,mix(mid,high,u),v);
""",bar)
sw(7,'Hollow sun','A solar eclipse leaves a corona of molten rings.','Umbra','150905 81240e e69219 fff9bc',1550,"""
     float h=v*6.283+t*.14,a=h;
     float R=.22+k*.39+.48*pow(u,3.)*(1.+.28*cos(9.*h+t));
     vec2 at=vec2(cos(h),sin(h))*R,scale=vec2(.01+.041*pow(w,5.));
     shade=mix(low,mix(mid,high,w),1.-u*u);
""",ring)
sw(8,'First snow','A mountain rises through a blizzard of blue glass.','Thaw','091d42 2557a9 81bcff fef6d7',3400,"""
     float h=5.*u-2.5,a=.8+sin(t+v*8.)*.22;
     vec2 at=vec2(h,.72-abs(h)*.92-f*1.6+.08*sin(h*17.+t)+.28*w+.25*k*cos(6.*h+t));
     vec2 scale=vec2(.012+.051*v);
     shade=mix(low,mix(mid,high,w),exp(-3.*f)*(.66+.34*cos(h*6.)));
""",bar)
sw(9,'Splice','A double helix passes through the scanner.','Pitch','12110f 723338 ff5169 c2ffcb',550,"""
     float h=(f-.5)*5.,b=mod(j,2.),g=h*(3.+k*4.)+t*2.+b*pi;
     vec2 at=vec2(h,.48*sin(g)+h*.25);
     float a=0.;
     vec2 scale=vec2(.028+.015*cos(g));
     shade=mix(low,mix(mid,high,b),.65+.35*cos(g));
""",dot)
sw(10,'Moon jellies','A translucent bell fills with swimming stars.','Pulse','171134 4937ba 40ceef fbf1be',2900,"""
     float b=t*2.+f*4.,h=(u-.5)*pi;
     vec2 at=vec2(.73*sin(h)*(.92+.11*sin(b)),.7*cos(h)-.1+.1*sin(b)-v*.1);
     if(f<.55)at=vec2(.08*floor(11.*u)-.4+.09*cos(v*7.+b),-.05-1.35*v+.13*sin(b));
     float a=h;
     vec2 scale=vec2(.004+.014*w*(.6+k));
     shade=mix(low,mix(mid,high,w),.15+.81*w);
""",dot,6)
sw(11,'Circuit city','The windows wake in a skyline of uneven towers.','Lights','321334 a13263 f4934a fff9c2',2600,"""
     float h=mod(j,65.)-32.,g=floor(j/65.);
     float b=hash(floor(h*.2)),a=.785;
     vec2 at=vec2(h*.064+.16*sin(g*.17+t),-1.18+g*.061+.19*sin(b*6.+t));
     vec2 scale=vec2(.028,.024)*step(g,18.+b*20.);
     shade=mix(low,mix(mid,high,v),smoothstep(.65,1.,sin(u*8.+t*2.)*.6+k));
""",bar,1)
sw(12,'Peppermint','A carousel of folded paper fans.','Fold','661620 e23e31 ffb697 fff1ca',112,"""
     float h=f*6.283+t*.28,a=h+.15+.52*k;
     vec2 at=.61*vec2(cos(h),sin(h)),scale=vec2(.36+.06*sin(h*7.+t*2.),.05);
     shade=mix(low,mix(mid,high,v),step(.5,fract(j*.25)));
""","if(abs(y)>.5+.5*x)discard;float light=.7+.3*step(y,.0);",3)
sw(13,'Delta blue','River channels branch through a tidal flat.','Flood','062424 1f5e4a 0ac1bb cbf6cd',5300,"""
     float b=floor(v*11.)*.2-1.,h=u*4.-2.,m=sin(h*5.+t+3.*b);
     vec2 at=vec2(.7*b*(.9+k*h)+.35*m+.04*w,h);
     float a=1.57-atan(1.75*cos(h*5.+t+3.*b)+k*b);
     vec2 scale=vec2(.04,.003+.013*w);
     shade=mix(low,mix(mid,high,pow(u,3.)),w);
""",leaf,8)
sw(14,'Spore print','A forest of fruiting bodies leans into the light.','Bend','210b1c 834343 f89977 fffeac',1650,"""
     float c=floor(j/55.),b=hash(c),g=mod(j,55.)/54.;
     float a=sin(t+b*6.)*.42*k;
     vec2 at=vec2(3.*(hash(c+37.)-.5)+g*g*a,-1.1+g*(.48+1.43*b));
     vec2 scale=g>.99?vec2(.07+.07*b,.096):vec2(.009,.028);
     shade=mix(low,mix(mid,high,b),g*g);
""","if(r>1.||y<-.2)discard;float light=.69+.35*y+.23*x;",5)
sw(15,'Chrome wrap','An iridescent belt turns inside out.','Torque','071024 1436a9 a68dee f5fcda',410,"""
     float h=f*6.283,g=h*2.+t,a=g+k*sin(5.*h);
     vec2 at=vec2(.93*sin(h),.44*cos(h)*cos(h+t*.3)),scale=vec2(.045,.39+.16*cos(g));
     shade=mix(low,mix(mid,high,pow(abs(sin(g*3.)),8.)),.5+.5*cos(4.*g));
""","float light=.9+.1*cos(y*32.);",7)
sw(16,'Slipstream','Stars streak past a moving vanishing point.','Speed','120f2c 4922d5 04dcfd fff0d0',1600,"""
     float g=fract(u+t*(.12+k*.25)),a=v*6.283;
     vec2 at=vec2(cos(a),sin(a))*(.03+2.6*g*g)+.35*vec2(sin(t*.52),cos(t*.76));
     vec2 scale=vec2(.01+g*g*(.26+.45*k),.001+.008*g*w);
     shade=mix(low,mix(mid,high,w),g);
""",leaf,2)
sw(17,'Solstice','Ancient stones cast shadows into a sweeping arc.','Tilt','eed1a6 381a20 a32a29 e76e3a',53,"""
     float h=(f-.5)*3.7+t*.23,a=-h+.26;
     vec2 at=vec2(.8*sin(h),.6*cos(h)-.12);
     vec2 scale=vec2(.03,.15+.27*k+.14*sin(t*2.+h*4.));
     shade=mix(low,mix(mid,high,w),f);
""",bar,4)
sw(18,'Butterfly rain','Paper wings drift in a warm updraft.','Flap','031b26 03575d e9ac46 ffeb9f',245,"""
     float h=v*7.+t*.62,a=.68*sin(h+3.*w);
     vec2 at=vec2((u-.5)*4.8+.32*sin(h),dim.y*(2.4*fract(w+t*.081)-1.2));
     vec2 scale=vec2(.01+.09*abs(cos(h*4.+w*17.)),.036+.042*w)*(.7+k);
     shade=mix(low,mix(mid,high,w),u);
""","if(abs(y-.17)>.07+abs(x)*(1.6-1.2*x*x))discard;float light=.73+.28*step(.1,y);",0)
sw(19,'Convergence','Twin whirlpools gather flecks of copper.','Eddy','21130d 7e391b fa9d43 fff8bc',3100,"""
     float b=mod(j,2.)*2.-1.,a=v*3.+u*14.+b*t;
     vec2 at=vec2(.48*b,.24*b)+vec2(cos(a),sin(a))*u*(.25+k*.76);
     vec2 scale=vec2(.007+.048*w,.004+.008*f);
     a+=1.47;
     shade=mix(low,mix(mid,high,w),1.-u*.9);
""",leaf,9)
sw(20,'Signal loss','Stripes slide through a broken television iris.','Noise','101311 283f32 78dd84 e7f8bd',226,"""
     float h=f*1.8-.9,a=0.;
     float z=sin(t*3.+h*8.),l=.85*sqrt(1.-h*h);
     vec2 at=vec2(.35*z*k+.65*(u-.5)*k,h);
     vec2 scale=vec2(l*(.85+.25*v),.003);
     shade=mix(low,mix(mid,high,w),.61+.39*cos(z*3.+h*8.));
""","float light=.8+.2*sin(40.*x);",6)
sw(21,'Mirabelle','A citrus slice blooms in a pool of coral.','Radius','cb4532 741222 ffb621 fff8bf',1870,"""
     float c=floor(v*10.),a=(c+.04+.92*w)*.62832+t*.16;
     vec2 at=vec2(cos(a),sin(a))*(.13+sqrt(u)*(.43+.47*k));
     vec2 scale=vec2(.013+.047*u,.012+.01*w);
     shade=mix(low,mix(mid,high,pow(f,4.)),.83+.17*sin(a*10.+t));
""",leaf,8)
sw(22,'Blue canyon','Rows of basalt pipes rise from the ocean floor.','Swell','100a32 241475 177bec 8ffcfb',1392,"""
     float h=mod(j,58.)-29.,g=floor(j/58.),a=-.28;
     float l=sin(.21*h+g*.31+t*1.4),b=.19+.23*l+.2*k;
     vec2 at=vec2(.071*h+.022*g-.3,.58-.088*g+b);
     vec2 scale=vec2(.039,.22+.09*l);
     shade=mix(low,mix(mid,high,pow(v,4.)),(.64+.36*l)*(1.-.028*g));
""","float light=y>.79?.99:.26+.39*step(x,.0);",3)
sw(23,'Orrery club','Brass discs trace a nested planetary clock.','Orbit','1a0d28 70353a dd864c fffba4',2880,"""
     float g=floor(j/240.),h=mod(j,240.)/240.,a=h*6.283+t/(1.+g*.2);
     vec2 at=vec2(cos(a),sin(a))*(.17+.069*g);
     vec2 scale=vec2(h<.003?.04+k*.04:.004);
     shade=mix(low,mix(mid,high,step(h,.03)),1.-h*.8);
""",dot,1)
sw(24,'Glass heron','Wings of cut glass beat against a cobalt sky.','Span','001c60 315cf2 82d8f2 fce2bd',370,"""
     float g=floor(j*.5)/185.,b=mod(j,2.)*2.-1.,a=b*(.67-g);
     vec2 at=vec2(b*g*(.8+k*.43),g*.57+.21*sin(t*2.-g*4.));
     vec2 scale=vec2(.024,.12+.28*g+.1*cos(g*6.+t));
     shade=mix(low,mix(mid,high,w),1.-g*.63);
""","if(abs(x)>.5+.5*y)discard;float light=.65+.31*step(x,.0);",2)
