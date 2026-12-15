from gl import *
def climate(i,row,group='almanac'):
 name,desc,pal,mapping,paint=row
 extra="""uniform sampler2D weather;
   float cloud(vec2 p){
     mat2 m=mat2(1.71,1.06,-1.06,1.71);
     float sum=0.,weight=.52;
     for(int i=0;i<5;i++){
       sum+=texture(weather,p).r*weight;
       p=m*p+vec2(.19,.47);weight*=.51;
     }
     return sum;
   }"""
 body="""vec2 uv=MAPPING;
     float f=cloud(uv*.036);
     float g=cloud(uv*.053+vec2(.044*f,.006*t));
     float fog=f*.42+g*.58;
     PAINT""".replace('MAPPING',mapping).replace('PAINT',paint)
 def adapt(s):
    return s.replace("   let frame=0", """   const grain=gl.createTexture(),samples=new Uint8Array(256*256);
   let seed=SEED;
   for(let i=0;i<samples.length;i++){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0;
     samples[i]=seed>>>24;
   }
   gl.bindTexture(gl.TEXTURE_2D,grain);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,samples);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   let frame=0""".replace('SEED',str(1357+973*i))).replace('     gl.deleteProgram','     gl.deleteTexture(grain);\n     gl.deleteProgram').replace('RES/surface','830/surface')
 lens(i,0,0,0,0,(name,desc,['Weather','Vapor','Density','Drift','Clouds'][i%5],pal,'Build the atmosphere from a reproducible byte texture. Layer five octaves with a rotated basis and bend the second field using the first. '+desc,body,extra,adapt),group,[2,9,6,4,0,7,8,1,5,3][i%10])
rows=[
('Ionosphere','Violet light pours over the ice cap.','071338 35309a ac69ff 89ffee','vec2(x*.84+t*.13,y*.093+.22*cos(6.*x+t))',"""float h=y-.3*cos(x*3.+t*.4)-.14;
     col+=mix(mid,high,f)*exp(-abs(h)*3.)*smoothstep(.32,.74,fog);
     if(y<-.51+.22*g)col=mix(low,high,.14*f);
     if(rng(floor(gl_FragCoord.xy))>.998)col+=high*.56;"""),
('Eye wall','A satellite crosses a tropical cyclone.','080c25 245486 47dcff f1f3cc','rot(2.7*r-t*.39)*p*.67',"""float h=.21*sin(a*4.+11.*r-t);
     float cloudiness=smoothstep(.23,.71,fog+h)*smoothstep(.06,.23,r);
     col=mix(dark,mix(low,high,smoothstep(.28,.76,g)),cloudiness);
     col+=mid*.29*exp(-38.*abs(r-.17));
     vec2 globe=p-vec2(-.15,.08);
     float edge=length(globe);
     col*=.28+.67*smoothstep(-.46,.33,globe.x+.3*globe.y);
     if(edge>.73)col=dark+high*step(.997,rng(floor(gl_FragCoord.xy)));
     col+=mid*exp(-81.*abs(edge-.73));
     if(abs(y-.16*x+.39)<.009&&edge>.76)col=high;"""),
('Fog bells','A pagoda emerges above a cloud inversion.','1b241e 687f68 cab989 fbf8e3','vec2(.49*x+t*.12,y*1.34)',"""col=mix(high,mid,smoothstep(-.11,.99,y));
     float u=abs(x),level=floor((y+.21)*4.);
     if(y>-.31&&y<.65&&(u<.091||u<(.42-level*.063)*pow(fract((y+.21)*4.),2.)))col=dark;
     col=mix(col,mix(low,high,g),1.-smoothstep(-.23,.24,y+.59-fog));"""),
('Verdant','A thunderhead rises over a prairie.','0e241f 13564c 6a9154 fff4be','vec2(.3*x+.045*t,.57*y-.15*t)',"""col=mix(low,high,smoothstep(.66,1.06,fog-y*.54));
     float d=y+.19-.16*sin(4.*x+.21*t);
     if(d<.0)col=mix(dark,mid,smoothstep(.18,.76,g+d*.52));"""),
('Ochre wind','Sand wraps around the feet of a ruined temple.','2a1310 8b4025 ff8844 fef6b2','vec2(.24*x-.21*t,1.21*y+sin(x)*.17)',"""col=mix(mid,high,.26+.29*y);
     float q=abs(x+.23);
     if((q<.52&&abs(fract(q*5.)-.5)<.24&&y<.26)||(q<.59&&y<.53-.33*q&&y>.28))col=low;
     col=mix(col,mix(dark,high,fog),smoothstep(.25,.89,g-y));"""),
('Red planet','A dust storm sweeps across a rust-colored planet.','120d17 80302d f26436 ffdab4','rot(t*.19)*p*vec2(.32,1.3)',"""float z=sqrt(max(.0,.72-r*r));
     col+=low*exp(-8.*abs(r-.85));
     if(z>.0)col=mix(low,mix(mid,high,g),smoothstep(.33,.67,fog))*(.47+.6*z+.39*x);"""),
('White squall','A sailboat disappears into a wall of spray.','111d2e 355268 82a3ad fffff2','vec2(.23*x+.21*t,y-.6*x)',"""col=mix(low,high,fog);
     if(y>-.25&&y<.44&&x<.17&&x>-.08+.49*y)col=high;
     if(abs(y+.26)<.06&&abs(x)<.3+y*.23)col=dark;
     if(y<-.32+.18*(f-.5))col=mix(dark,mid,g);
     col+=high*smoothstep(.56,.85,g-.12*x)*.62;"""),
('Fruit moon','Clouds cut across an enormous apricot moon.','21112c 61265e ea7055 fff497','vec2(.23*x+.13*t,y*1.64)',"""col+=mid*.42*exp(-r*1.72);
     if(length(p-vec2(.0,.11))<.58)col=mix(mid,high,.56+.45*y);
     col=mix(col,mix(low,dark,.45-.37*y),smoothstep(.47,.66,fog-.2*y));"""),
('Undertow','Water coils around a pair of black stones.','031927 086392 33c8c5 fcf6c8','p*.67+vec2(.23*t,.07*cos(7.*x+t))',"""float z=min(length(p+vec2(.32,.21))-.31,length(p-vec2(.26,.16))-.26);
     col=mix(low,mid,smoothstep(.24,.75,fog));
     col=mix(col,high,exp(-18.*abs(z+.16*g-.13)));
     if(z<-.03)col=mix(dark,low,f*f);"""),
('Heat index','The last stack of a factory exhales orange smoke.','1b0d22 9b1532 fc4f22 ffe86a','vec2(x-.28*y+.11*sin(t+y*5.),y-.43*t)',"""float d=abs(x-.21*y)+.39-y*.21-fog;
     col+=mix(mid,high,g)*smoothstep(.0,.26,-d)*smoothstep(-.39,.19,y);
     if(y<-.16&&abs(x)<.22-.05*y)col=mix(dark,low,.5+.43*sin(16.*x));""")]
if __name__=="__main__":
 for i,r in enumerate(rows):climate(i,r)
more=[
('Night watch','Meteors fall through a ribbon of blue nebula.','080a29 332174 1888d1 fffbc9','vec2(.4*x+.07*t,y-.4*x+.26*sin(3.*x))','col+=mix(low,mid,g)*pow(fog,3.)*exp(-1.9*abs(y-.33*x))*5.;vec2 cell=fract(p*vec2(1.8,1.4)+vec2(t*.17,t*.28))-.5;col+=high*exp(-42.*length(vec2(cell.x-cell.y*.5,cell.y*.19)));'),
('Frost line','An ice storm gathers across a circular window.','0c273e 2c6283 6ddddc f4ffff','rot(.29*t)*p*1.38','float edge=abs(r-.71);col=mix(dark,mix(mid,high,g),smoothstep(.19,.58,fog-edge));col+=high*exp(-155.*abs(edge-.13));'),
('Cirrus','Three gliders bank over a jade cloud bank at sunset.','042528 136766 71bea8 fcfbc1','vec2(.24*x-.28*t,2.*y+.93*x+cos(3.*x))','col+=low*.58+vec3(.4,.21,.075)*smoothstep(-.5,1.2,y);float h=y+.31*x+.09*cos(7.*x+t);float sun=length(p-vec2(-.41,.21+.045*cos(t)));col+=vec3(.85,.29,.04)*exp(-3.5*sun);if(sun<.35)col=mix(vec3(1.,.48,.14),high,clamp(y+.11,0.,1.));col=mix(col,mix(low,high,g),smoothstep(.0,.35,f-h-.24));if(y<-.7+.23*cos(x*5.+.4)+.16*f)col=mix(dark,mid,g*.32);for(int j=-1;j<=1;j++){float z=float(j);vec2 v=p-vec2(z*.33+.26,.61-abs(z)*.16+.087*cos(t+z));if(abs(v.y-.61*abs(v.x))<.034-.26*abs(v.x))col=high;}'),
('Blue grotto','Sunlight penetrates a cave in the ice.','050c21 142c6b 278fce fbfabc','p*.38+vec2(.0,.08*t)','float h=length(vec2(x,y*1.45))+.58*g;col=mix(high,mid,smoothstep(.0,.89,h));if(h>.84)col=mix(low,dark,smoothstep(.83,1.5,h));if(y<-.27)col=mix(low,mid,g)*(.55+.41*cos(84.*y+13.*f));'),
('Rift valley','An eruption reveals a fissure in a sheet of lava.','190f17 83233c fb4818 fffd95','vec2(.36*x+.06*t,.33*y)','float h=abs(x+f-.5+.13*cos(4.*y+t*.34));col+=low*g*.69+mix(mid,high,f)*exp(-8.*h)*1.23;'),
('Crepuscule','Bands of sun reach across the forest floor.','162414 35573b 96ba43 fff6a9','vec2(.71*x-.24*y-.14*t,.19*y)','col=mix(low,mid,.44+.39*y)*g;col+=high*pow(fog,4.)*(1.3+y);if(fract(x*2.3+y*.04)<.17)col*=.31;'),
('Snow globe','Snow rides a rotating wind inside an orb.','171a40 285796 63a8e2 ffffe9','rot(t*.28)*p*.83','float d=length(p);if(d<.69){col+=mix(low,mid,g);col+=high*step(.93,rng(floor(uv*42.)));if(y<-.19+.17*cos(5.*x)+.28*f)col=mix(mid,high,g);}col+=high*exp(-94.*abs(d-.69));'),
('Monsoon','A red umbrella stands against driving rain.','081c2c 214665 93aab4 fd5124','vec2(3.2*x-1.3*y,y*.11+t*.48)','col=mix(low,mid,g*g);if(length(p*vec2(.87,1.47))<.56&&y>-.03)col=high*(.86+.12*cos(a*6.));if(abs(x)<.017&&y<0.&&y>-.6)col=dark;col+=mid*pow(f,5.);'),
('Sea fog','An island beacon cuts through a cold front.','171637 45337c a67388 fff99a','vec2(x*.23+t*.12,.58*y)','col=mix(low,mid,.6+.36*y);if(abs(y-.17-.23*x*cos(t))<.11*abs(x)&&x>.0)col+=high*.64;col=mix(col,high*.71,smoothstep(.28,.92,g-.27*y));if(y<-.48+.38*exp(-3.*abs(x))||abs(x)<.06&&y<.15)col=dark;'),
('Daybreak','Pink light spreads along the edge of a dune.','230e1c 90293f ec8569 f9db96','vec2(.44*x,y*1.77+t*.28)','float h=y-.36*cos(2.8*x+t*.27)+.13;col=mix(mid,high,g);if(h<.0)col=mix(dark,low,f)+mid*.56*exp(6.*h);'),
('Hailstone','An icy star grows from the corners of a hexagon.','111732 2463b8 65c2ff fcf6c4','rot(.2*t)*p*1.12','float h=cos((a+.31*t)*6.);float g0=abs(r-.41-.24*h-.12*f);col=mix(low,mid,g)*exp(-r*1.7)+high*exp(-47.*g0);'),
('Surface','Reflections slide across oil after rain.','0b1d34 6f2a75 0bdfce f4dd6e','rot(sin(t*.38))*p*.4','float h=24.*fog+t;col=mix(low,mid,.5+.5*cos(h))*g*1.65+high*.73*pow(abs(cos(h*1.3)),7.);'),
('Smokehouse','Cedar smoke curls from a glowing bowl.','211421 68466e c193aa f5b671','vec2(.73*x+.11*cos(4.*y+t),.47*y-.21*t)','float h=x+.17*sin(y*6.+t);col+=mid*pow(fog,2.)*3.*exp(-5.*abs(h))*smoothstep(-.34,.0,y);if(y<-.24&&length(vec2(x,y+.24))<.42)col=low;if(abs(y+.24)<.021&&abs(x)<.42)col=high;'),
('Rain shadow','Sunlit clouds roll over a black ridge.','121123 654275 f5844f fff8cd','vec2(.41*x+t*.17,y*.67)','col=mix(mid,high,smoothstep(.19,.72,fog));if(y<.56-abs(x-.25)*1.14+.24*f-.16)col=mix(dark,low,.42+.4*cos(11.*x+t));'),
('Northern mist','The lake breaks into thousands of drifting points.','062329 16605b b5cd79 fbf4b0','vec2(.49*x-.11*t,y*1.6)','col=mix(low,mid,.5-.5*y)*fog;if(y>-.07+.13*sin(4.*x+t))col=mix(dark,low,g);col+=high*step(.94,rng(floor(p*103.)))*smoothstep(.45,.72,g);')]
if __name__=="__main__":
 for i,r in enumerate(more,10):climate(i,r)
