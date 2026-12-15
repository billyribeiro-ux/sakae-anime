from gl import *
def post(fx):
 def adapt(s):
    return s.replace("const program=gl.createProgram()!;","let program=gl.createProgram()!;").replace("   let frame=0", """   const film=program, tex=gl.createTexture(), buffer=gl.createFramebuffer();
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   for(const dir of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,dir,gl.CLAMP_TO_EDGE);
   program=gl.createProgram()!;
   stage(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}');
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   uniform sampler2D image;
   uniform float phase;
   out vec4 screen;
   void main(){
     vec2 s=vec2(textureSize(image,0)),u=gl_FragCoord.xy/s,p=(u-.5)*s/min(s.x,s.y);
     POST
     screen=vec4(texture(image,u+d).r,texture(image,u).g,texture(image,u-d).b,1.);
   }`);
   gl.linkProgram(program);
   const phase=loc('phase');
   let frame=0""".replace('POST',fx)).replace('     gl.uniform1f(clock','''     gl.bindFramebuffer(gl.FRAMEBUFFER,buffer);
     gl.useProgram(film);
     gl.uniform1f(clock''').replace('gl.drawArrays(gl.TRIANGLES,0,3);','''gl.drawArrays(gl.TRIANGLES,0,3);
     gl.bindFramebuffer(gl.FRAMEBUFFER,null);
     gl.useProgram(program);
     gl.uniform1f(phase,elapsed+untrack(()=>focus)*.08);
     gl.drawArrays(gl.TRIANGLES,0,3);''').replace('     gl!.uniform2f(size','''     gl!.bindFramebuffer(gl!.FRAMEBUFFER,buffer);
     gl!.texImage2D(gl!.TEXTURE_2D,0,gl!.RGBA,surface.width,surface.height,0,gl!.RGBA,gl!.UNSIGNED_BYTE,null);
     gl!.framebufferTexture2D(gl!.FRAMEBUFFER,gl!.COLOR_ATTACHMENT0,gl!.TEXTURE_2D,tex,0);
     gl!.useProgram(film);
     gl!.uniform2f(size''').replace("     gl.deleteProgram(program);","""     gl.deleteTexture(tex);
     gl.deleteFramebuffer(buffer);
     gl.deleteProgram(film);
     gl.deleteProgram(program);""")
 return adapt
effects=[
'float h=sin(106.*p.y+phase*2.);if(p.y<-.18)u+=vec2(h*.01,-2.*(u.y-.5+.18*min(s.x,s.y)/s.y)+.008*h);vec2 d=vec2(.002+h*.001,0);',
'float z=sin(p.x*42.+phase);u.x+=.019*z;vec2 d=vec2(.006*z,0);',
'float r=length(p);u+=p*.16*smoothstep(.44,.1+.45,r)*sin(r*42.-phase);vec2 d=p*.009;',
'vec2 g=floor(p*11.);float h=sin(g.x*7.+g.y*13.+phase);u+=.016*h;vec2 d=vec2(0,.004*h);',
'float a=sin(phase*.4)*.3;u=.5+(u-.5)*mat2(cos(a),sin(a),-sin(a),cos(a));vec2 d=p*.008;']
def render(i,row):
 title,caption,pal,fx,body=row[:5]
 label=['Tide','Reed','Lens','Facet','Roll'][fx]
 lens(i,0,0,0,0,(title,caption,label,pal,'Treat the landscape as a plate of moving light. Project it onto a framebuffer, then offset three color samples across a second optical surface.',body,row[5] if len(row)>5 else '',post(effects[fx])),'mirage',[1,6,8,4,3,2,9,0,5,7][i%10])
rows=[
('Twin moons','Two moons cross above a flooded crater.','190e31 833075 f65f47 fff5ae',0,"""
     col=mix(mid,dark,smoothstep(-.6,.95,y));
     vec2 q=p-vec2(.27*sin(t),.27);
     col+=high*(1.-smoothstep(.34,.347,length(q)));
     col=mix(col,low,1.-smoothstep(.17,.173,length(p-vec2(.4*cos(t),.15))));
     float ridge=.11*sin(4.*x+t)+.04*cos(14.*x)+.29*abs(x)-.25;
     col=mix(col,dark,step(y,ridge));
"""),
('Tangerine','An orange planet dissolves behind fluted glass.','25091c 921553 fc640d fff993',1,"""
     vec2 q=p-.16*vec2(cos(t),sin(t));
     col=mix(dark,low,.95*exp(-2.*r));
     col=mix(col,mix(mid,high,.55+.45*q.y),1.-smoothstep(.63,.65,length(q)));
     col*=.76+.24*cos(9.*x+5.*y+t);
"""),
('Ring road','An orbital motorway races around a dark core.','080b1b 274cdb 29c2ff ff6244',2,"""
     vec2 q=vec2(x,1.8*y-.52*x);
     float z=length(q),h=atan(q.y,q.x+.0001);
     float lane=floor(z*28.);
     col=mix(dark,low,.37*exp(-abs(z-.81)*4.));
     if(z>.41&&z<1.22){
       col+=mix(mid,high,step(.5,rng(vec2(lane))))*smoothstep(.63,1.,fract(h*2.+rng(vec2(lane))*4.+t*(.28+lane*.01)))*(1.-smoothstep(.11,.47,abs(fract(z*28.)-.5)));
     }
"""),
('White cliffs','Sun catches a procession of limestone pillars.','101c31 29627c d58f57 fff1b6',3,"""
     float g=x*5.+t,h=rng(vec2(floor(g)));
     col=mix(low,mid,clamp(1.-y*.8,0.,1.));
     if(y<.69-h*1.07)col=mix(dark,mix(low,high,step(.62,fract(g))),.53+.44*h);
"""),
('Night swim','A luminous ray dives beyond the reef.','001321 005e71 12d8a4 fff49b',4,"""
     vec2 q=p-vec2(.23*sin(t),.16*cos(t));
     float h=q.y+.44*abs(q.x)-.17*sin(abs(q.x)*6.-t*2.);
     col=mix(dark,low,exp(-1.6*r));
     col=mix(col,mix(mid,high,abs(q.x)),1.-smoothstep(.0,.023,abs(h)-.25*max(0.,1.-abs(q.x)*1.23)));
     col+=mid*.28*pow(max(.0,sin(x*14.+y*6.+t)),8.);
""")] 
for i,row in enumerate(rows):render(i,row)
more=[
('Raft lights','Lanterns slip past a river market.','181129 552258 f0593b fff68b',0,"""
     vec2 q=p*4.;q.x+=t;q.y+=sin(q.x*.9+t);
     float j=rng(floor(q));
     vec2 cell=fract(q)-.5;
     float h=length(cell*vec2(1.,.68));
     col+=mix(low,mid,j)*exp(-6.*h);
     if(j>.55)col+=mix(mid,high,j)*(1.-smoothstep(.13,.21,h));
"""),
('Polar day','A midnight sun crosses a field of blue ice.','171b48 3472a4 a1f5f0 fffcdc',1,"""
     col=mix(low,mid,.53-y*.46);
     if(length(p-vec2(.53*sin(t),.34))<.33)col=high;
     for(int i=1;i<=6;i++){
       float j=float(i),h=.2-j*.13+.18*abs(sin(x*(3.+j)+t*.26+j));
       if(y<h)col=mix(dark,mid,fract(x*j+t*.33)*.48+.12);
     }
"""),
('Tunnel nine','A train chases light through a concrete tube.','090c19 274256 90be92 ff793c',2,"""
     float h=1./(.08+r)+t,z=fract(h);
     col=mix(dark,low,z);
     col+=mid*.35*smoothstep(.84,1.,z);
     if(abs(sin(2.*a+.12*sin(t)))<.08&&z>.5)col+=mix(mid,high,step(y,.0));
     col*=smoothstep(.04,.31,r);
"""),
('Semaphore','Sheets of nautical flags flick in a harbor wind.','162348 1c64c8 fe4128 fff1b8',3,"""
     vec2 q=p*2.1;q.y+=.28*sin(q.x*3.+t);
     float b=rng(floor(q));
     q=fract(q)-.5;
     if(max(abs(q.x),abs(q.y))<.44)col=mix(mix(low,mid,step(.4,b)),high,step(abs(q.x),q.y+.12));
"""),
('Ice shelf','Sheets of white sea ice fracture over the current.','07122f 082c72 179bdc d5fff8',0,"""
     vec2 q=p*3.;q.x-=t*.21;
     float d=10.,h=0.;
     for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
       vec2 cell=floor(q)+vec2(i,j);
       float z=rng(cell),g=length(q-cell-vec2(z,rng(cell+13.)));
       if(g<d){d=g;h=z;}
     }
     col=mix(low,mix(mid,high,h),smoothstep(.08,.13,h));
"""),
('Laplacian','A sheet of bubble film stretches into a saddle.','0a1540 513dca 00cda4 fdfa93',4,"""
     float z=cos(x*6.+t)-cos(y*5.+t*.78)+x*y;
     col=mix(low,mid,smoothstep(-1.,1.,z))*(.59+.41*cos(z*8.));
     col+=high*pow(abs(sin(z*3.+t)),28.);
"""),
('Fifth season','Leaves overlap in a red autumn canopy.','260e13 732239 e34d1c ffd46d',1,"""
     for(int i=0;i<28;i++){
       float j=float(i),g=rng(vec2(j));
       vec2 q=rot(j+t*.21)*(p-vec2(sin(j*12.+t*.21)*1.2,cos(j*8.+t*.33)));
       if(abs(q.y)<.21-1.23*q.x*q.x)col=mix(low,mix(mid,high,g),.65+.28*sign(q.y));
     }
"""),
('Night launch','A radiant plume separates from the ground.','170e30 51268c fa633b ffee98',2,"""
     float h=.43+.14*sin(t)-y;
     float w=.02+max(.0,h)*.35;
     float e=exp(-abs(x/w)*2.)*smoothstep(-.08,.03,h);
     col+=mix(low,mid,.53+.39*cos(h*35.+x*13.-t*5.))*sqrt(e);
     col+=high*e;
"""),
('Red hook','Warehouse roofs frame the setting sun.','261526 952232 ff602f ffc275',0,"""
     col=mix(high,mid,smoothstep(.0,.8,y));
     if(length(p-vec2(.3*sin(t),.18))<.28)col=high;
     float h=x*4.+t*.12,b=rng(vec2(floor(h)));
     if(y<b*.51-.25+.15*fract(h))col=mix(dark,low,fract(h)*.69);
"""),
('Slide tray','Radiant dye swatches pass through a projector.','1b122d 5f44c2 f6928f fbff89',3,"""
     vec2 q=rot(.32)*p*3.1;q.y+=t;
     vec2 c=fract(q)-.5;
     float w=rng(floor(q));
     if(max(abs(c.x),abs(c.y))<.43)col=mix(low,mix(mid,high,w),.46+.5*cos(length(c)*8.+t+w*6.));
"""),
('Neptune','A planetary ring drifts over a cobalt storm.','060723 1d3dce 22dfd1 ffcea3',4,"""
     float z=sqrt(max(0.,.46-r*r));
     if(z>.0)col=mix(low,mid,.5+.5*sin(22.*y+2.*sin(6.*x+t)+z*3.))*z*1.6;
     float h=length(vec2(x,y*5.));
     if(h>.82&&h<1.32&&(r>.68||y<.0))col=mix(mid,high,.5+.5*sin(98.*h+t));
"""),
('Pollen count','Golden grains float above a flower head.','331219 b84222 ed9436 fff4a1',2,"""
     vec2 u=rot(t*.12)*p;
     float h=cos(a*12.+t);
     col+=mid*smoothstep(.0,.08,.48+.22*h-r);
     vec2 c=fract(u*11.+sin(u.yx*5.+t)*.37)-.5;
     col+=high*exp(-11.*length(c));
"""),
('Low cloud','A lookout emerges from a bank of low cloud.','082532 236e6b e58b4e fff5b5',0,"""
     col=mix(high,mid,smoothstep(-.1,.75,y));if(length(p-vec2(.4*sin(t),.58))<.32)col=high;
     for(int i=0;i<4;i++){
       float g=float(i),h=.27-.155*g+.22*abs(x-.2)+.13*sin(x*4.+g+t*.44)+.04*sin(x*16.+t*.29);
       col=mix(col,mix(low,dark,g*.16)+high*.24*smoothstep(.0,.19,h-y),smoothstep(.0,.02,h-y));
     }
     float tower=abs(x+.18);
     if(y<.42&&tower<.063-y*.064)col=dark;
     if(abs(y-.34)<.024&&tower<.05)col=high;
     if(length(p-vec2(-.18,.42))<.071)col=dark;
     if(y<-.17+.16*cos((x+.14)*4.))col=dark;
"""),
('Carbon arc','A pair of electrical contacts sends sparks across a gap.','160635 623dff f176ed fffced',1,"""
     float h=.09*sin(x*23.+t*6.)+.047*sin(x*51.-t*8.);
     col+=low*exp(-3.*abs(y));
     col+=mid*exp(-27.*abs(y-h));
     col+=high*exp(-8.*abs(abs(x)-.5)-6.*abs(y));
"""),
('Moon clock','Hands of a lunar dial move out of step.','101f24 205554 e7a647 ffedd2',3,"""
     float b=floor(r*8.);
     if(r<.9&&r>.15&&fract(r*8.)>.11)col=mix(low,mid,step(.43,sin(a*b+t*.24*b)));
     if(abs(sin(a-t*.46))<.026&&r<.98)col=high;
"""),
('Flare stack','Glowing refinery chimneys exhale fire.','210c0b 7d1b15 fa551d fff289',4,"""
     float u=x*3.,g=fract(u)-.5,h=y-.45*rng(vec2(floor(u)))+.24;
     float l=length(vec2(g+.13*sin(h*11.-t*3.),h*.43));
     col+=low*(.78+.77*y)+mid*exp(-3.*l)+high*exp(-11.*l);
     if(abs(g)<.14&&h<0.)col=dark;
"""),
('Deep sleep','Bioluminescence traces the edge of a blue abyss.','040e2d 171779 007eb8 6cfabf',2,"""
     float q=r+.14*sin(a*4.+t)+.04*cos(a*11.-t);
     col+=mix(low,mid,smoothstep(.25,.7,q))*.67*smoothstep(.33,.65,q);
     col+=high*exp(-31.*abs(q-.63))*(.52+.48*cos(a*47.+t*3.));
"""),
('Flight deck','Navigation lights recede into a wet runway.','0c1525 32375b 29e5d1 ff815b',0,"""
     float z=max(.03,.22-y);
     col+=low*exp(-3.*abs(y-.18));
     if(y<.22){
       vec2 q=vec2(x/z,1./z+t);
       float h=length(vec2(abs(q.x)-1.68,fract(q.y)-.5));
       col+=mix(mid,high,step(0.,x))*exp(-6.*h);
     }
"""),
('Palazzo','A sunlit colonnade passes by the window.','461724 973e3f f49358 fff5a4',1,"""
     float z=fract(x*1.35+t*.24)-.5;
     float h=length(vec2(z,max(0.,y-.23)));
     col=mix(mid,high,smoothstep(.1,.78,y));
     if(h>.39)col=mix(low,dark,.5+.47*sin(z*12.));
     if(y<-.58)col=mix(low,mid,.5+.38*sin(z*6.+y*4.));
"""),
('Diamante','The gold facets of a spinning gem catch the light.','160e1d 572040 d17632 fff2ab',3,"""
     float h=a*1.91+t;
     float z=fract(h)-.5;
     if(r<.81+.12*abs(z))col=mix(low,mix(mid,high,rng(vec2(floor(h)))),.5+.46*cos(floor(h)*3.+t));
     if(r<.42+.3*abs(z))col=mix(low,mid,.52+.41*sin(t+floor(h)));
""")]
for i,row in enumerate(more,5):render(i,row)
