from gl import *
def draw(i,row):
 name,subject,control,colors,n,fn=row
 def adapt(s):
    return s[:s.index('   stage(gl.VERTEX')]+"""   stage(gl.VERTEX_SHADER,`uniform vec2 size;
   uniform float time,aperture;
   out vec3 ink;
   out float edge;
   vec2 trace(float u,float f,float k,float t){
     float a=u*6.2831853,b=f*6.2831853,x=u*2.-1.,y=f*2.-1.;
     BODY
   }
   void main(){
     float u=float(gl_VertexID>>1)/360.,f=float(gl_InstanceID)/TOTAL.;
     float t=time*RATE+aperture*2.,k=aperture;
     edge=float(gl_VertexID&1)*2.-1.;
     vec2 center=trace(u,f,k,t);
     vec2 tangent=trace(u+.001,f,k,t)-center;
     vec2 normal=normalize(vec2(-tangent.y,tangent.x)+1e-8);
     vec2 pos=center+normal*edge*WIDTH*(1.25+.53*cos(24.*u-t));
     gl_Position=vec4(pos*min(size.x,size.y)/size,0.,1.);
     float shine=.5+.5*cos(9.*u+4.*f-1.8*t);
     ink=mix(mix(COL1,COL2,f),COL3,shine*shine);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec3 ink;
   in float edge;
   out vec4 pixel;
   void main(){pixel=vec4(ink,.23+.74*(1.-abs(edge)));}
   `);
""".replace('TOTAL',str(n-1)).replace('WIDTH',str(round(.003+.073/n,5)))+s[s.index('   gl.linkProgram'):].replace('gl.drawArrays(gl.TRIANGLES,0,3);',"""gl.enable(gl.BLEND);
     gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
     gl.clearColor(CLEAR,1);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,722,"""+str(n)+');').replace('CLEAR',','.join(str(round(int(colors[z:z+2],16)/255,4)) for z in [0,2,4]))
 lens(i,0,0,0,0,(name,subject,control,colors,'Draw '+subject[0].lower()+subject[1:]+' Extrude the sampled paths along finite-difference normals, taper the ink using cosine waves and blend over the ground.',fn,'',adapt),'filaments',[5,0,7,2,6,1,8,3,4,9][i%10])
rows=[
('Chrysalis','A silk cocoon rolls around its central axis.','Twist','151025 ab4169 ffac63 ffecce',73,'float l=.55+.21*sin(a*3.+b+t);return vec2(l*cos(a+.38*y),(.78+.1*y)*sin(a)+.2*k*cos(b));'),
('Tuning fork','Overtones vibrate between two fixed points.','Tension','031728 05647c 58cce8 ebfe99',55,'return vec2(x*1.65,.79*sin(3.1416*u)*sin(a*(1.+k)+b+t)*cos(.56*b+t));'),
('Rose window','Stained glass petals turn inside a circular frame.','Iris','251535 d74993 8752dc ffef90',41,'float r=.53+.29*cos(8.*a+2.*y+t)+k*y*.15;return r*vec2(sin(a),cos(a));'),
('Hushed','Wind moves across a mountain of violet dust.','Slope','291134 7c458b ff9863 ffe7bf',90,'return vec2(2.*x,y*.58+.13*sin(5.*a+3.*y+t)+(.8+k)*exp(-9.*x*x)*sin(b-t*.56)*.48);'),
('Gilded cage','Gossamer meridians rotate across a tilted globe.','Oblique','1a0e0b c3521a a37d34 ffe096',24,'return .81*vec2(cos(a)*cos(b+t*.4)+k*.45*sin(a),sin(a)-.25*cos(a)*sin(b+t*.4));'),
('Laguna','Water glides over the stepped edge of a salt pond.','Surge','043332 37a19d 1f6866 e4fdac',63,'return vec2(x*2.,y*.62+.23*atan(13.*sin(2.*a+t+.5*b))*k+.23*cos(b+t));'),
('Dovetail','A pair of folded paper birds exchange places.','Wing','111738 f64736 ffbe32 fffbd9',42,'float z=sign(y);return vec2(x*1.27,.23*z+.12*y+(.25+k*.46)*abs(x)*sin(b*.5+t*z+x*3.));'),
('Dunes','Sand settles against a dune as the light recedes.','Erosion','270b0e c72511 fcbc27 f7e184',95,'float z=sin(a*.5);return vec2(1.38*x,.02+.45*cos(x*4.+t*.53)+(.58*y+.3*k*sin(b+t))*z-.31*x);'),
('Black swan','An unbroken knot reflects in the lake.','Bend','080a0e 83639e dea8f3 eaffe7',36,'return vec2(.68*sin(a)+.24*sin(2.*a+t+f),.55*sin(a*2.+y*.39)+k*.35*cos(3.*a+t));'),
('Spin class','A neon spring tumbles down the page.','Coil','270b24 e92d47 9864fc fcfe97',23,'float h=a*5.+t+b*.22;return vec2(.63*sin(h)+x*.49,x*.84+.18*cos(h)*(1.+k)+.06*y);'),
('Sonogram','A whale call trembles across an amber console.','Gain','201c0e 945822 ed7729 f5eaa2',39,'return vec2(1.63*x,.16*y+(.4+.43*k)*sin(a*13.+t+b*.43)*exp(-6.*x*x)*cos(a+t));'),
('Marrow','A lattice of ribs breathes in unison.','Open','2c0d13 ad5d3c ee8173 fff0b2',47,'return vec2(.52*sin(a)*sin(f*3.14)+.09*sin(b+t),y*.9+.17*cos(a+t+b*k)+.1*cos(2.*a));'),
('Whirlpool','Ribbons drain into the center of a deep blue pool.','Turn','04103c 073fdc 00b6c1 bcffde',19,'float h=a*(2.+k*3.)+b+t;return u*vec2(cos(h),sin(h));'),
('Triplicate','Three orbiting ribbons write alternate versions of a letter.','Orbit','17170b ad8f32 fff887 fd6833',42,'float c=floor(f*2.999)*2.094;return vec2(.43*cos(a)+.12*cos(3.*a+b+t)+.42*cos(c+t*.26),.39*sin(a)+.42*sin(c+t*.26)+k*.14*cos(2.*a+b));'),
('Pressure','Contour lines shift across two moving faults.','Shear','180e36 de37c2 626aff fff0a6',112,'return vec2(x*1.85+.15*cos(b+t),y+.14*atan(14.*sin(a*1.6-b*.6+t))+.27*k*sin(a*2.+t));'),
('Bell flare','Sound spreads from the mouth of a brass horn.','Flare','100d0b 793415 fd9741 fff8ad',54,'float r=.048+f*f*.74;return vec2(-.89+1.4*f+.39*r*cos(a),r*sin(a)+.21*k*cos(b+t));'),
('Red thread','A long scarf twists through the air.','Bias','30090d a31826 ff3a12 fbcbae',45,'return vec2(x*2.,.45*cos(a*1.5-t)+.31*y*cos(a*3.+t)+k*.2*sin(b+2.*a));'),
('North gate','An archway repeats into blue mist.','Arc','081d28 2261ac 50b18f dfffb6',54,'float r=.18+f*.75;return vec2(r*cos(a*.5),r*sin(a*.5)-.59+f*.3+.22*cos(t+f*5.)*k);'),
('Octave','Eight notes fan across a circular staff.','Tempo','1e0822 a52c84 fe4763 fff1b4',51,'float h=floor(f*7.99)*.785+t*.25;return vec2(cos(h)*.56+.21*cos(a)+k*.11*sin(b),sin(h)*.56+.26*sin(a+t+b));'),
('Nimbus','A stack of silver halos rises in clear air.','Lift','0b1334 1253a8 9f83bb f3ffff',32,'float r=.27+.36*pow(sin(f*3.14159)+.0001,2.);return vec2(r*cos(a)+k*.3*sin(t+b),y*.84+.28*r*sin(a));'),
('Pendula','Rows of suspended loops sway from a rail.','Swing','072220 197661 50c766 fff395',49,'return vec2(y*1.6+.14*cos(a)+k*.67*u*sin(t+b),1.1-u*(1.59+.24*cos(b+t))+.13*sin(a));'),
('Spindrift','Sea spray drifts off the crest of a breaking wave.','Crest','151a3c 164ea4 48bbc5 fef3cc',79,'float h=4.*u+t*.27+.7*f;return vec2(1.35*x+.7*cos(h)*sin(u*3.14),.63*sin(h)+.48*y+.12*k*sin(6.*h));'),
('Quill','Barbs tilt along the shaft of an ostrich plume.','Sway','130e19 894881 9a7ae3 faebc4',100,'float v=sign(y),g=abs(y);return vec2(.29*sin(g*3.+t)+v*u*(.31+.12*sin(g*3.14)),1.45*g-.86+.29*u+k*.18*sin(a*.5+t));'),
('Field line','Opposing magnetic fields push against one another.','Charge','281011 e84834 2e8ee8 fcf8b1',62,'float r=.07+.61*abs(y);return vec2(sign(y)*(.16+r+r*cos(a)+k*.14*sin(t)),1.52*r*sin(a));'),
('Vesper','A six-pointed star slowly folds into a flower.','Fold','1b1730 6e51c4 b3a0f9 ffd273',56,'float r=.45+.24*cos(6.*a+y+t)*cos(b)+.15*y;return r*vec2(cos(a+k*y),sin(a+k*y));')]
for i,row in enumerate(rows):draw(i,row)
