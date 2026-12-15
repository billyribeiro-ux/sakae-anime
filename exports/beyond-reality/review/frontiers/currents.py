from gl import *
def stream(i,row):
 title,desc,label,pal,seed,velocity=row
 def adapt(s):
    return s[:s.index('   stage(gl.VERTEX')]+"""   stage(gl.VERTEX_SHADER,`uniform vec2 size;
   uniform float time,aperture,delta;
   layout(location=0) in vec2 previous;
   out vec2 nextPos;
   out vec3 ink;
   float hash(float j){return fract(5321.43*sin(48.7*j+4.1));}
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   void main(){
     float j=float(gl_VertexID),u=hash(j),v=hash(j+179.),w=hash(-j);
     float k=aperture,t=time*RATE+2.*k,b=6.283185*u;
     vec2 origin=SEED;
     vec2 p=previous;
     if(delta<0.||length(p)>2.8||fract(w+.17*time)<max(0.,delta)*.17)p=origin;
     float r=length(p),x=p.x,y=p.y,a=atan(y,x+.00001);
     BODY
     nextPos=p+velocity*abs(delta)*(.32+k);
     gl_Position=vec4(nextPos*min(size.x,size.y)/size,0.,1.);
     gl_PointSize=2.4+5.3*pow(w,3.);
     ink=mix(mix(COL1,COL2,v),COL3,pow(w,6.));
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec3 ink;
   out vec4 pixel;
   void main(){float d=length(gl_PointCoord-.5);pixel=vec4(ink,.79*(1.-smoothstep(.08,.5,d)));}
   `);
   gl.transformFeedbackVaryings(program,['nextPos'],gl.INTERLEAVED_ATTRIBS);
""".replace('SEED',seed)+s[s.index('   gl.linkProgram'):].replace("   let frame=0","""   const feedback=gl.createTransformFeedback(),step=loc('delta');
   const buffers=[0,1].map(()=>{
     const b=gl.createBuffer();
     gl.bindBuffer(gl.ARRAY_BUFFER,b);
     gl.bufferData(gl.ARRAY_BUFFER,11000*8,gl.DYNAMIC_COPY);
     return b;
   });
   gl.enable(gl.BLEND);
   gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
   gl.enableVertexAttribArray(0);
   gl.clearColor(CLEAR,1);
   let side=0,dt=-.08;
   let frame=0""").replace('gl.drawArrays(gl.TRIANGLES,0,3);',"""gl.clear(gl.COLOR_BUFFER_BIT);
     gl.uniform1f(step,dt);
     gl.bindBuffer(gl.ARRAY_BUFFER,buffers[side]);
     gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
     side=1-side;
     gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,feedback);
     gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buffers[side]);
     gl.beginTransformFeedback(gl.POINTS);
     gl.drawArrays(gl.POINTS,0,11000);
     gl.endTransformFeedback();
     gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);
     gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);
     dt=-.08;
""").replace("if(prev)elapsed+=Math.min(.07,(ms-prev)*.001);","dt=prev?Math.min(.07,(ms-prev)*.001):-.08;\n     elapsed+=Math.max(0,dt);").replace("     gl.deleteProgram","     gl.deleteTransformFeedback(feedback);\n     for(const b of buffers)gl.deleteBuffer(b);\n     gl.deleteProgram").replace("CLEAR",','.join(str(round(int(pal[z:z+2],16)/255,4)) for z in [0,2,4]))
 lens(i,0,0,0,0,(title,desc,label,pal,'Advect 11,000 points as '+desc[0].lower()+desc[1:]+' Feed each updated position into a second vertex buffer and swap the pair on every tick. Reseed expired tracks.',"vec2 velocity="+velocity+";",'',adapt),'currents',{3:6,14:2,13:5,19:1,20:3,22:6}.get(i,[7,1,3,8,6,2,5,0,4,9][i%10]))
rows=[
('Solar wind','A wind of ions bends around an invisible star.','Charge','0f1023 442663 e74f32 ffe8ab','vec2(cos(b),sin(b))*(.44+.32*v*v)','rot(.12*sin(4.*a+t))*vec2(y,-x)*(.6+v)+.18*p'),
('Curtain call','Sparks fall like rain from a scalloped marquee.','Fall','1b081e 822949 ff8122 fff0b3','vec2(floor(u*12.)*.2-1.1+.034*cos(42.*b),v*1.3-.36+.28*cos(b*4.))','vec2(.08*sin(6.*y+t),-.13-.32*w)'),
('Cascade','Water runs over a rocky ledge in twin streams.','Spray','050e1d 0b485a 3abfff cfeeee','vec2(sign(u-.5)*(.27+.32*v*v),2.6*w-.64)','vec2(.12*cos(y*4.+t)-.07*x,-.27-.18*v)'),
('Sandstorm','Desert dust forms scallops on the horizon.','Wind','200e0b 70301a ff9251 ffee88','vec2(2.7*u-1.35,(v-.5)*(.2+.74*u)+.28*cos(b-.4))','vec2(.22+.15*y,.28*sin(3.*x+6.*y+t))'),
('Symbiont','Two colonies turn around a common center.','Exchange','071921 085341 0ac8aa fbf09f','vec2(.45*sign(v-.5),.0)+vec2(cos(b),sin(b))*w*.42','vec2(-y,x-.45*sign(x))*sign(x)+vec2(.0,.1*sin(t))'),
('Shock front','A bright particle shell expands under pressure.','Impulse','140932 3c20b2 5266ff fdb1eb','vec2(cos(b),sin(b))*(.32+.36*abs(cos(5.*b))+.09*v)','p*(.15+.25*sin(8.*a+t))+.13*vec2(-y,x)'),
('Sine dance','Five braided strands slip out of phase.','Weave','080d19 204770 ac43ea ffd561','vec2(4.*u-2.,.44*sin(13.*u+floor(v*5.)*1.256)+.05*w)','vec2(.25+.12*sin(t+y),.39*cos(3.*x+y+t))'),
('Corona borealis','An electrical wind combs the polar night.','Veil','061723 054e4a 12d496 d3fddd','vec2(u*4.-2.,v*v*.81-.25+.24*sin(u*18.))','vec2(.11*cos(7.*y+t),.32*sin(3.*x+t)-.2*y)'),
('Cast off','Fireflies escape from a single glowing seam.','Release','152213 556305 d2a332 fbf9ac','vec2((v-.5)*.17,2.*u-1.)','vec2(.76*w*sign(v-.5),.28*sin(7.*x+t+u*11.))'),
('Strata','Grains settle into the rifts of a shifting fault.','Fault','221622 832f39 e14947 fdc46d','vec2(4.*u-2.,.22*floor(8.*v)-.8+.02*w)','vec2(.14*sign(y),.41*cos(x*4.+t+y*2.))')]
for i,row in enumerate(rows):stream(i,row)
more=[
('Fountain','Jets arc outward over a reflecting basin.','Force','071425 1c447f 58c8ca f9feb2','vec2((u-.5)*v*1.74,-.59+4.5*v*(1.-v)+.09*w)','vec2((u-.5)*.74,.46-v)'),
('Halation','Fine red filaments circle an eclipsed moon.','Pulse','190c0d 92222e ee6519 ffdb7a','vec2(cos(b),sin(b))*(.63+.044*sin(b*17.)+.06*v)','vec2(y,-x)*(.3+w)+p*.08*cos(9.*a+t)'),
('Polarity','A magnet pulls bright grains into long parallel curves.','Bend','140a2f 501f97 d68ddc ffa874','vec2(u*3.4-1.7,.058*floor(v*16.)-.42)','vec2(.32*sin(y*5.+t),.61*cos(2.*x+t))'),
('Poppies','A field of embers sways in a warm breeze.','Gust','210f18 844624 e13330 f2af35','vec2(floor(5.*u)*.36-.72, .31*sin(floor(5.*u)*3.3+2.3) + .13)+(v>.29?vec2(cos(5.*b),sin(5.*b))*(.052+.12*w):vec2(.008*w,-v*3.1))','vec2(.092*cos(y*3.+t),.028*sin(x*3.+t))'),
('Velour','An open flower curls around a spiral seed head.','Petal','200824 4b1258 f53b69 ffea89','vec2(cos(b),sin(b))*(.19+.62*abs(sin(3.*b))*sqrt(v))','vec2(-y,x)*.27+p*.07*sin(t+v*4.)'),
('Parhelia','Two angled beams cross above a frozen lake.','Split','041631 1943a4 0897f5 eeffff','vec2(3.*v-1.5,(v-.5)*1.72*sign(u-.5)+.021*sin(b*3.))','vec2(.21*sin(t+x),.3*cos(6.*x+t+w))'),
('Rookery','Dozens of small colonies form a migrating flock.','Spacing','111612 475522 d37635 fbf0ae','vec2(2.*hash(floor(20.*u)) -1.,1.27*hash(floor(u*20.)+75.)-.63)+.11*vec2(sin(16.*b),cos(16.*b))*v','vec2(.21*cos(3.*y+t),.18*sin(4.*x+t))'),
('Manta','The ocean surface folds into two luminous wings.','Flutter','0b1631 0a3b6e 00d2c3 c5ffa8','vec2(2.*u-1.,abs(u-.5)*v*1.54-.35)','vec2(.15*cos(t+3.*y),.57*sin(5.*abs(x)+t))'),
('Black river','An obsidian stream winds through sand.','Meander','13151b 504732 9c7a57 ffe5aa','vec2(sign(v-.5)*(.19+.91*w)+.4*sin(13.*u),2.7*u-1.35)','vec2(.33*cos(5.*y+t),.2)'),
('Firebreak','An orange wave burns across the grass.','Gale','28140a 7a2e0d f94d22 fdce42','vec2(floor(7.*u)*.31-.93+.097*cos(36.*b),-.6+v*v*(.19+.76*abs(sin(u*6.))))','vec2(.042*cos(9.*y+t),.14*w+.17*sin(x*6.+t))'),
('Pulsar','A rotating lighthouse sends particles into space.','Spin','121022 4f39b1 c745ee fff7fc','rot(t*.61)*vec2((v-.5)*1.59,(u-.5)*.46*(.21+abs(v-.5)))','p*.16+.32*vec2(y,-x)'),
('Plume','Vapor blooms above a deep ocean vent.','Rise','061a2b 0a3457 1385ac d9fedb','vec2((u-.5)*v+.17*sin(v*11.),1.54*v-.87)','vec2(.31*sin(y*6.+t),.53+.2*cos(5.*x))'),
('Pulses','Wave packets run down six vertical strings.','Pluck','181327 5c1b5a f0449b fffaa2','vec2(floor(6.*v)*.34-.85+.08*sin(19.*u),2.*u-1.)','vec2(.063*sin(8.*y+t+w),.12*cos(x*9.+t))'),
('Heliotrope','A sunflower scatters its geometric seed spiral.','Scatter','101e16 2c522d c18532 fff293','vec2(cos(j*2.39996),sin(j*2.39996))*.75*sqrt(j/11000.)','vec2(y,-x)*.32+p*(.08+.25*sin(3.*a+3.*r+t))'),
('Star ferry','A trail of starlight follows a wandering comet.','Tail','171030 562497 2678fe f9e088','vec2(1.63*v*v-.52,.24-.55*v*v+(u-.5)*v*.54)','vec2(-.14-.23*w,.25*sin(x*6.+t)-.12*y)')]
for i,row in enumerate(more,10):stream(i,row)
