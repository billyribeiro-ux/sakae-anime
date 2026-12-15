from gl import *
def sculpt(i,row):
 title,desc,pal,x,y,patch=row
 def adapt(s):
    return s[:s.index('   stage(gl.VERTEX')]+"""   stage(gl.VERTEX_SHADER,`uniform vec2 size;
   uniform float time,aperture;
   out vec3 point;
   out vec2 weave;
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   vec3 surface(float u,float v,float t,float k){
     float a=u*6.283185,b=v*6.283185,x=u*2.-1.,y=v*2.-1.;
     BODY
   }
   void main(){
     int j=gl_InstanceID;
     vec2 base=vec2(j%NX,j/NX);
     int corners[6]=int[6](0,1,2,1,3,2);
     int c=corners[gl_VertexID];
     weave=base+vec2(c&1,c>>1);
     vec2 uv=weave/vec2(NX.,NY.);
     float t=time*RATE+aperture*3.;
     point=surface(uv.x,uv.y,t,aperture);
     point.xz*=rot(t*.62);
     point.yz*=rot(.31+.41*sin(t*.76));
     point.xy*=rot(ANGLE);
     gl_Position=vec4(point.xy*min(size.x,size.y)/size,point.z*.56,1.+point.z*.21);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec3 point;
   in vec2 weave;
   out vec4 pixel;
   void main(){
     vec3 n=normalize(cross(dFdx(point),dFdy(point)));
     float l=.5+.5*dot(n,normalize(vec3(-.6,.8,.25)));
     vec3 enamel=mix(COL1,COL2,l);
     enamel=mix(enamel,COL3,pow(l,4.));
     vec2 line=abs(fract(weave+.5)-.5)/max(fwidth(weave),vec2(.00001));
     enamel*=.63+.37*smoothstep(0.,.92,min(line.x,line.y));
     pixel=vec4(enamel*(.84-.25*point.z),1.);
   }`);
""".replace('NX',str(x)).replace('NY',str(y)).replace('ANGLE',str(round(-.6+.17*(i%8),3)))+s[s.index('   gl.linkProgram'):].replace('gl.drawArrays(gl.TRIANGLES,0,3);',"""gl.enable(gl.DEPTH_TEST);
     gl.clearColor(CLEAR,1);
     gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLES,0,6,"""+str(x*y)+');').replace('CLEAR',','.join(str(round(int(pal[z:z+2],16)/255,4)) for z in [0,2,4])).replace('antialias:false','antialias:true')
 lens(i,0,0,0,0,(title,desc,['Twist','Fold','Phase','Orbit','Bend'][i%5],pal,'Tessellate a parametric sculpture as a grid of '+str(x*y)+' quadrilaterals. Rotate its vertices in three dimensions, test depth and reconstruct a flat normal per triangle from screen derivatives.',patch,'',adapt),'facets',[2,6,4,9,3,0,7,1,5,8][i%10])
rows=[
('Plissé','A pleated disc flexes in a traveling wave.','0b192d 193f80 33ceff fcfeb8',78,18,'float r=.18+.71*v;return vec3(r*cos(a),r*sin(a),.18*sin(9.*a+3.*v+t)*r+.13*k*cos(3.*a));'),
('Silk road','A square of silk folds around a diagonal ridge.','200e26 712273 ff8378 fff199',32,24,'return vec3(x*.72,y*.75,.34*cos(4.*x+t+3.*y)+.16*sin(6.*y+t*k));'),
('Lantern','A concertina lantern turns on its cord.','24151a a01e2d f65912 ffed9a',24,24,'float r=.36+.13*sin(v*3.14)+.09*cos(12.*b+t);return vec3(r*cos(a),y*(.56+.23*k),r*sin(a));'),
('Filigree','A long silver braid circles a hidden core.','121129 4d4782 abc0fe fffff5',142,9,'float h=4.*a+t,r=.62+.16*cos(h)+.072*cos(b);return vec3(r*cos(3.*a),.19*sin(h)+.08*sin(b),r*sin(3.*a));'),
('Hibiscus','Broad poppy petals hold a drop of gold.','270c1a b3184e ff7f34 fffb7d',75,14,'float r=v*(.62+.26*sin(5.*a+t*.23));return vec3(r*cos(a),r*sin(a),.42*r*r+.17*sin(a*5.)*v);'),
('Taffy','A soft column of candy twists in a mold.','200d2b 67298a f4549b ffcda6',36,29,'float r=.38+.11*cos(a*6.+y*(3.+k*5.)+t);return vec3(r*cos(a),y*.84,r*sin(a));'),
('Ginkgo','A folded fan curls around a single stem.','10211a 175037 8bb833 ffe765',49,23,'float h=x*1.78;return vec3(v*.88*sin(h),.72*v*cos(h)-.24,.14*v*sin(8.*a+t)-.18*v*v);'),
('Divergence','A pair of mirrored horns opens into space.','170d25 4c2982 9579f5 e1ffbb',32,34,'float r=.094+.57*y*y;return vec3(r*sin(a+t*.14),.76*y,r*cos(a+t*.14));'),
('Tripod','A three-lobed vessel balances on its rim.','1b1312 632224 f78138 fbf7c0',33,16,'float r=.44+.19*cos(3.*a+b+t*.31)+.13*sin(v*3.14);return vec3(r*cos(a),.53*y,r*sin(a));'),
('Mobius','A strip of cut brass loops through itself.','100e1b 87412d fdb03a ffffac',52,8,'float h=a*.5+t*.47,r=.59+.29*y*cos(h);return vec3(r*cos(a),.29*y*sin(h),r*sin(a));'),
('Nebula','A star collapses into a faceted jewel.','081b31 192579 e550da fdfdcc',36,22,'float r=.59+.22*cos(6.*a)*sin(5.*b+t);return vec3(r*sin(b*.5)*cos(a),r*cos(b*.5),r*sin(b*.5)*sin(a));'),
('Ribbon eel','A band of turquoise sweeps along a corkscrew.','081a20 045570 25e6b6 fcffd1',86,13,'float h=a*3.+t,r=.47+.28*y;return vec3(r*cos(h),.79*x+.13*sin(h*2.+t),r*sin(h));'),
('Skirt','The hem of a pleated skirt swings out.','1c1130 4a3499 f064d0 fcf9dd',54,15,'float r=.2+v*(.5+.17*cos(a*9.+t));return vec3(r*cos(a),.61*y+.13*v*sin(4.*a+t),r*sin(a));')]
for i,r in enumerate(rows):sculpt(i,r)
more=[
('Concha','A flared spiral shell shows its inner seam.','23110e 954836 ee9083 fff8b0',96,18,'float r=.06+.52*u,h=a*2.+t*.4;return vec3((r+.29*u*cos(b))*cos(h),.46*x+.29*u*sin(b),(r+.29*u*cos(b))*sin(h));'),
('Spindle','A tapered eight-sided spindle unwinds.','181322 314390 0fbdaa fff1c5',8,25,'float r=.59*(1.-abs(y));return vec3(r*cos(a+y*t),.88*y,r*sin(a+y*t));'),
('Lycra','A fabric panel is stretched around a ball.','220e18 9d1032 fc7041 ffee87',35,35,'float h=length(vec2(x,y));return vec3(x*.65,y*.65,.57*exp(-3.*h*h)+.066*sin(16.*h+t));'),
('Raindrop','A single drop forms on polished blue glass.','061537 213da7 59addb fffcf0',29,27,'float r=sin(b*.5)*(.56+.22*y);return vec3(r*cos(a),.79*cos(b*.5),r*sin(a));'),
('Pin cushion','An arrangement of reflective studs rises in soft waves.','250f29 5c2381 f451c2 ffe888',52,52,'return vec3(x*.74,y*.74,.16*cos(7.*a)*sin(7.*b+t));'),
('Bellows','A golden tube folds through a tight curve.','130c11 773318 f69924 fff6b8',48,23,'float h=x*2.18+t*.3,r=.19+.043*cos(a*22.);return vec3((.61+r*cos(b))*cos(h),(.61+r*cos(b))*sin(h),r*sin(b));'),
('Pinwheel','A wind toy of iridescent steel.','101a28 194c85 9574c7 fff7ca',42,17,'float r=.13+v*(.44+.24*cos(7.*a));return vec3(r*cos(a+v*.63+t*.4),r*sin(a+v*.63+t*.4),.26*v*sin(7.*a));'),
('Grotto','A single sheet curls into a dark cave.','081b27 04405a 16b4be f9d997',18,32,'float h=1.3*y;return vec3(.77*x,.66*sin(h),.73*cos(h)+.15*cos(6.*x+t)*sin(b));'),
('Equator','A faceted sphere breathes at its seams.','1e1b1b 73362a cc6544 fbb780',27,16,'float r=.63+.16*sin(4.*a+t)*sin(b);return vec3(r*sin(a)*sin(b*.5),.73*cos(b*.5),r*cos(a)*sin(b*.5));'),
('Wave bowl','Square corners rise from a rippling basin.','0f1438 3f24b4 19cceb fdf2c4',38,18,'float r=v*(.69+.13*cos(4.*a));return vec3(r*cos(a),.81*v*v-.42+.09*sin(7.*a+t)*v,r*sin(a));'),
('Rococo','Baroque folds grow around a central column.','1e0a25 9f278c f5a477 fffbd2',72,26,'float r=.49+.17*sin(6.*a+cos(3.*b+t))+.11*sin(4.*b);return vec3(r*cos(a),y*.67,r*sin(a));'),
('Saddle','A textile roof catches the light on opposing corners.','111e20 095f5e 49d290 eefd5a',18,18,'return vec3(x*.64,y*.64,.61*(x*x-y*y)+.095*cos(a+t));')]
for i,r in enumerate(more,13):sculpt(i,r)
