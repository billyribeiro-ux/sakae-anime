from gl import *
def crystal(i,row,group='crystal'):
 name,desc,pal,shape,stroke=row
 def adapt(script):
    return script.replace("   let frame=0","""   const panel=document.createElement('canvas');
   panel.width=panel.height=512;
   const brush=panel.getContext('2d')!;
   const texture=gl.createTexture();
   brush.fillStyle='~0';
   brush.fillRect(0,0,512,512);
   const swatches=['~1','~2','~3'];
   for(let i=0;i<32;i++){
     brush.fillStyle=swatches[i%3];
     STROKE
   }
   gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,panel);
   gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);
   let frame=0""".replace('STROKE',stroke)).replace("     gl.deleteProgram","     gl.deleteTexture(texture);\n     gl.deleteProgram").replace('RES/surface','860/surface')
 field="""uniform sampler2D plate;
   float bevel(vec2 q,float t,float k){
     SHAPE
   }""".replace('SHAPE',shape)
 body="""vec2 q=rot(.24*sin(t*.48))*p;
     float d=bevel(q,t,k);
     vec2 e=vec2(.003,0.);
     vec2 normal=vec2(bevel(q+e.xy,t,k)-d,bevel(q+e.yx,t,k)-d)/.003;
     vec2 u=.5+q*.57+vec2(t*.091,.055*sin(.53*t));
     float shine=clamp(dot(normal,vec2(.69,.71)),.0,1.);
     col=mix(dark,texture(plate,u).rgb,.23+.16*sin(q.y*4.+t));
     if(d<.0){
       vec2 lens=u+normal*(.17+k*.27)*exp(5.*d);
       vec2 ca=normal*.012;
       col=vec3(texture(plate,lens+ca).r,texture(plate,lens).g,texture(plate,lens-ca).b);
       col=mix(col,vec3(1.),.56*pow(shine,6.)*exp(3.*d));
     }
     col+=vec3(.72,.84,.91)*exp(-110.*abs(d))*(.28+.7*shine);"""
 lens(i,0,0,0,0,(name,desc,['Glass','Lens','Index','Refraction','Bevel'][i%5],pal,'Draw the backdrop on a detached canvas, upload once and filter the mip chain. Estimate the normal of the glass edge with forward differences and split RGB samples along that normal.',body,field,adapt),group,[5,2,4,7,1,8,3,9,0,6][i%10])
def bands(angle,width):
 return f"brush.save();brush.translate(256,256);brush.rotate({angle});brush.fillRect(-435,i*22-352,870,{width});brush.restore();"
def ray(a,b):
 return f"brush.save();brush.translate(256,256);brush.rotate(i*{a});brush.fillRect({b},0,260,9+i*.26);brush.restore();"
def box(x,y,size):
 return f"brush.fillRect({x},{y},{size},{size});"
def discs(x,y,size):
 return f"brush.beginPath();brush.arc({x},{y},{size},0,Math.PI*2);brush.fill();"
rows=[
('Helios','A large glass sun magnifies a radial drawing.','210d17 963127 fa6413 ffcd51','return length(q)-.72;',ray(.19635,34)),
('Islands','Three oval lenses slip past a comb of blue lines.','0b102f 1f4bc2 32bae1 f8f3ca','q.x-=.53*clamp(round(q.x/.53),-1.,1.);return length(q*vec2(1.,.37))-.235;',bands(.28,13)),
('Bubble tea','A handful of glass pearls floats above a field of coral.','220d1c 92326c ec517b ffd97c','float d=1.;for(int i=0;i<9;i++){float h=float(i)*2.4;d=min(d,length(q-.66*vec2(cos(h+t*.22),sin(h+t*.22))*(.2+.09*float(i)))-.157);}return d;',discs('i*83%511','i*171%512','24+i*.71')),
('Loop line','A clear torus distorts an enamel checkerboard.','111d1a 066655 1db880 f9eebc','return abs(length(q)-.55)-.23;',box('i%6*95','Math.floor(i/6)*98','81')),
('Lotus lens','Petal edges collect the color of a woven stripe.','180d31 681bac e14ced f9b3cd','float a=atan(q.y,q.x);return .53*(length(q)-.59-.21*cos(6.*a+t*.46));',bands(-.78,19)),
('Infinity pool','Rounded corners scatter the reflections from a red pool.','360e13 9a171a fb4f37 f4d093','vec2 h=abs(q)-vec2(.72,.29);return length(max(h,0.))+min(max(h.x,h.y),0.)-.15;',discs('64+i%5*97','i*85%512','69')),
('Twin suns','Twin lenses pass over a slotted cobalt screen.','090e32 202891 165dff 72ebfc','q.x=abs(q.x)-.43;return length(q)-.4;',bands(1.57,10)),
('Moon jelly','A distorting dome hangs over a fan of leaves.','101f32 113e7c 0d9997 f9f6b9','return max(length(q-vec2(0.,-.14))-.69,-q.y-.14+.08*sin(q.x*14.+t));',ray(2.41,15)),
('Corner shop','Round lenses repeat on a field of bright tickets.','270d22 7e1645 f14746 fff351','q-=.46*clamp(round(q/.46),-1.,1.);return length(q)-.207;',box('i*117%512','i*83%512','93')),
('Light sheet','A bent glass strip concentrates the light into a thin seam.','17151e 633968 c98549 ffce8d','return .74*abs(q.y-.38*cos(q.x*4.+t))-.17;',bands(.62,16))]
for i,row in enumerate(rows):crystal(i,row)
more=[
('Cut quartz','The facets of a hexagon split the sky into slivers.','160f27 413699 9768d4 ffdcfd','q=abs(q);return max(q.x,dot(q,vec2(.5,.866)))-.65;',ray(.393,4)),
('Petri','A living cell swims over pink cross sections.','2c1826 ac1e59 ff8862 f4eea1','return length(q)-.67+.105*cos(3.*atan(q.y,q.x)+t);',discs('257+167*Math.sin(i*3)','236+173*Math.cos(i*3)','109-i*2')),
('Abacus','Small squares of glass slide over a sequence of numbers.','0b2122 226469 bb764c ffeed7','q-=.34*clamp(round(q/.34),-2.,2.);return max(abs(q.x),abs(q.y))-.141;',"brush.scale(1,-1);brush.font='bold 91px monospace';brush.fillText(String(i),i%5*100,91+Math.floor(i/5)*89);"),
('Chicane','A red and white curve races across the panel.','1e1015 ac251e ff563a fffbe1','float u=q.x-.36*sin(4.*q.y+t);return .66*abs(u)-.21;',bands(-.21,'i*.57+4')),
('Ribbon lens','Flexible lenses roll over a pool of blue confetti.','131233 183993 19c2fc fedca0','q.y+=.15*cos(q.x*4.-t);q.y-=.35*clamp(round(q.y/.35),-1.,1.);return max(abs(q.y)-.127,abs(q.x)-.84);',discs('i*93%601','i*167%512','18+i')),
('Mariner','A compass rose bends around its own reflection.','0b202e 036c7b 09cbba ffce48','float a=atan(q.y,q.x);return .56*(length(q)-.38-.47*pow(abs(cos(a*2.)),5.));',ray(.7854,0)),
('Solar flare','Concentric rings break a sunset into spectral bands.','220d28 8c1033 fd672b fff479','float h=length(q);return abs(h-.24*clamp(round(h/.24),1.,3.))-.09;',bands(.07,20)),
('Eyepiece','A magnifying glass glides above a field of dots.','121d22 194c4c b0e347 f4edba','q-=.41*vec2(cos(t),sin(t));return length(q)-.43;',discs('i%6*92+32','Math.floor(i/6)*90+43',35)),
('Auricle','A cutout heart refracts a circular candy stripe.','260b2c 962468 fb5785 ffe583','q.x=abs(q.x);q.y-=.17;return min(length(q-vec2(.32,.12))-.38,max(q.x-.7,(q.x-q.y-.78)*.7)+max(0.,q.y)*2.);',ray(.19635,7)),
('Origami','A prism folds back on itself.','081b3e 0e4bc1 9672f8 ffa193','q*=rot(.51);return max(abs(q.x)*.87+q.y*.5,-q.y)-.43;',box('i*123%490-46','i*71%525-40','102')),
('Breeze block','A grille of frosted glass divides the garden.','061b0f 165242 a3ad47 ecf6a3','q.x-=.45*clamp(round(q.x/.45),-2.,2.);return max(abs(q.x)-.14,abs(q.y)-.68);',discs('i*67%502+5','i*113%512','74-i')),
('Driftwood','Long slivers of amber follow the grain of a drawing.','29101d 914525 eea65c f9eeca','q.y+=.16*cos(5.*q.x+t);q.y-=.29*clamp(round(q.y/.29),-2.,2.);return length(q*vec2(.14,1.))-.113;',bands(.68,'1+i*.38')),
('Time drop','An hourglass distorts a grid of bright hour marks.','131527 0e5b88 53ccfd ffb650','return max(abs(q.x)-.12-.77*abs(q.y),abs(q.y)-.69);',box('i%6*96','Math.floor(i/6)*91',58)),
('Halves','Two pieces of a mirror pull away from the center.','102329 124476 35c3a8 fff08e','q.x=abs(q.x)-.17;return max(length(q)-.62,-q.x);',bands(1.23,12)),
('Cross light','A clear cross reveals a hidden woven pattern.','161826 3a48a1 f34f2a ffd483','q=abs(q);return max(max(q.x,q.y)-.74,min(q.x,q.y)-.226);',"brush.fillRect(i*16,0,8,512);brush.fillRect(0,i*16,512,8);")]
for i,row in enumerate(more,10):crystal(i,row)
