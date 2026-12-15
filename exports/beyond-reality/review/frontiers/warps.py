from gl import *
def warp(i,row):
 name,desc,pal,paint,fx=row
 def adapt(s):
    return s.replace("   let frame=0","""   const atlas=document.createElement('canvas');
   atlas.width=atlas.height=720;
   const ctx=atlas.getContext('2d')!;
   ctx.fillStyle='~0';
   ctx.fillRect(0,0,720,720);
   ctx.translate(360,360);
   const inks=['~1','~2','~3'];
   PAINT
   const tex=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
   gl.generateMipmap(gl.TEXTURE_2D);
   const target=loc('target');
   let px=.5,py=.5;
   const move=(event:PointerEvent)=>{
     const b=surface.getBoundingClientRect();
     px=(event.clientX-b.left)/b.width;
     py=1-(event.clientY-b.top)/b.height;
     draw();
   };
   surface.addEventListener('pointermove',move);
   surface.addEventListener('pointerdown',move);
   let frame=0""".replace("PAINT",paint)).replace('     gl.deleteProgram',"""     surface.removeEventListener('pointermove',move);
     surface.removeEventListener('pointerdown',move);
     gl.deleteTexture(tex);
     gl.deleteProgram""").replace('gl.uniform1f(clock','gl.uniform2f(target,px,py);\n     gl.uniform1f(clock')
 body="""vec2 s=size/min(size.x,size.y);
     vec2 q=p-(target-.5)*s*2.+vec2(.19*cos(t),.21*sin(t*.61));
     float d=length(q),h=atan(q.y,q.x+.00001);
     vec2 uv=p*.47+.5;
     FX
     col=texture(weft,uv).rgb;""".replace('FX',fx)
 lens(i,0,0,0,0,(name,desc,'Force',pal,'Map a pointer into aspect-correct fragment space. Warp the hand-painted texture with an animated field around that point and use mip filtering to stabilize narrow strokes.',body,'uniform sampler2D weft; uniform vec2 target;',adapt),'warps',[1,6,8,3,2,4,0,7,9,5][i%10])
def loop(n,body):
 return 'for(let j=0;j<'+str(n)+';j++){\n     ctx.fillStyle=ctx.strokeStyle=inks[j%3];\n     ctx.save();\n     '+body+'\n     ctx.restore();\n   }'
def disk(x,y,r):return 'ctx.beginPath();ctx.arc('+str(x)+','+str(y)+','+str(r)+',0,Math.PI*2);ctx.fill();'
def spoke(n,body):return loop(n,'ctx.rotate(j*Math.PI*2/'+str(n)+');'+body)
def label(word):return loop(8,'ctx.scale(1,-1);ctx.font="900 112px system-ui";ctx.textAlign="center";ctx.fillText("'+word+'",0,j*90-275,716);')
waves='uv+=q*.19*sin(d*18.-3.*t)*exp(-d)*(.43+k);'
twist='uv=.5+(uv-.5)*rot((.4+k)*sin(t+d)*exp(-1.81*d));'
fold='uv.x+=.19*sin(q.y*7.+t+x)*(.34+k);uv.y+=.06*cos(7.*q.x+t);'
tiles='uv+=.22*floor(vec2(sin(q.y*4.+t),cos(q.x*5.+t))*6.)*(.12+k*.12);'
glass='uv-=q*(.34+k*.21)*(1.-smoothstep(.26,.81,d));'
spiral='uv=vec2(h/6.283+.17*sin(t+d),d*.74-t*.11)*(.74+.6*k);'
rows=[
('Tide type','A stack of broadside letters bends beneath the finger.','071937 414eae 48cfee fff5dd',label('TIDE'),waves),
('Malachite','Green strata curl into a whorl.','071a1b 127d5b 34d697 ffe38a',loop(21,'ctx.rotate(.032*j);ctx.scale(1-j*.044,1-j*.044);ctx.fill(new Path2D("M-287 166L-166 -275L94 -297L307 -96L211 192L17 303Z"));'),twist),
('Stonecrop','Painted flowers trail a watery wake.','270d29 e83439 fe8331 ffeb9d',loop(36,'ctx.translate(j%6*120-300,Math.floor(j/6)*120-300);for(let z=0;z<6;z++){ctx.rotate(Math.PI/3);'+disk(31,0,19)+'}'),fold),
('Spot check','An ink grid swims through a fisheye lens.','221d3b 5c40cf d14d95 f7efae',loop(100,disk('j%10*72-324','Math.floor(j/10)*72-324','31')),glass),
('Turning red','Radial beams follow the orbit of the sun.','251018 932126 f54a22 ffc354',spoke(39,'ctx.fill(new Path2D("M37 0L480 -33L480 33Z"));'),twist),
('Soundcheck','A guitar amplifier grille ripples out of square.','151c30 268bcc 76ddd0 fefadd',loop(16,'ctx.fillRect(j*45-360,-360,6,720);ctx.fillRect(-360,j*45-360,720,6);'),waves),
('Go west','A painted compass card rolls up like a ribbon.','37102b b1285e ff5746 f9e8b3',spoke(16,'ctx.fill(new Path2D("M10 0L174 -42L351 0L174 42Z"));'),fold),
('Futura','Rows of angled letters skip like a broken reel.','130f23 4148d6 f7753a fff3ba',label('MOVE'),tiles),
('Ticker','The city ticker stretches around a corner.','100d16 b33827 ee7535 d2ff69',loop(12,'ctx.scale(1,-1);ctx.font="bold 46px monospace";ctx.fillText((j%2?"4:59  EAST    ↗  EXPRESS":"7:11  WEST    ↘  LIMITED"),-338,j*57-282);ctx.fillRect(-338,j*57-270,662,3);'),fold),
('Straw','Crossed reeds float on the surface of a pond.','182a1c 427735 edc42b fcfcad',loop(48,'ctx.rotate(j%2?1.17:-1.17);ctx.fillRect(-520,j*18-420,1040,6);'),glass)]
for i,r in enumerate(rows):warp(i,r)
more=[
('Soft focus','An outsize lens drags across the word FOCUS.','0e1238 265fbb 9acafc fff1e2',label('FOCUS'),glass),
('Whelk','A fan of dotted ridges folds into a shell.','290b1b af335f ef6d42 ffb946',spoke(42,'for(let i=0;i<12;i++){'+disk('54+i*25',0,'i*.71+3')+'}'),waves),
('Shuffle','Paint chips exchange places across an invisible grid.','101c3c 124b82 108f88 f4dfa4',loop(64,'ctx.fillRect(j%8*90-358,Math.floor(j/8)*90-358,86,86);'),tiles),
('Pin stripe','Fine blue lines orbit a pool of indigo.','131229 4539b4 3c9cff ffafdd',loop(35,'ctx.fillRect(j*21-360,-360,9,720);'),spiral),
('Soft serve','Vanilla swirls break through a layer of raspberry.','391228 bf1650 f57257 ffefbb',loop(21,'ctx.translate(0,j*36-360);ctx.fill(new Path2D("M-360 0Q-210 -76 0 0T360 0V18Q160 100 0 18T-360 18Z"));'),twist),
('Orient','A fish scale pattern bends like a brass sail.','1c1413 93432f cc8525 ffd777',loop(81,'ctx.translate(j%9*80-320,Math.floor(j/9)*80-320);ctx.fill(new Path2D("M-38 0A38 38 0 0 1 38 0L0 38Z"));'),waves),
('Meridian','Inky meridians skate over a turning globe.','0a252d 0b725e 50cfa4 ffe3ae',loop(25,'ctx.rotate(.09*j);ctx.beginPath();ctx.ellipse(0,0,290,113,0,0,Math.PI*2);ctx.lineWidth=6;ctx.stroke();'),glass),
('Half tone','Letterforms fold into a stack of diagonal creases.','101739 19589b ff665b ffed94',label('HALF'),fold),
('Ring test','A red target dissolves into a moving mosaic.','240e32 8a156e fb4b47 fca368',loop(15,disk(0,0,'353-j*23')),tiles),
('Circuit','The pulse of a green trace wraps around a cylinder.','041713 167663 53cc93 dbff60',loop(16,'ctx.translate(0,j*45-360);ctx.lineWidth=7;ctx.stroke(new Path2D("M-360 0H-149L-90 42H60L131 -10H360"));'),spiral),
('Silhouette','Hard shadows stretch beneath a canopy of leaves.','18182a 53428a 8372bc fb8ab9',spoke(24,'ctx.translate(174,0);ctx.rotate(.78);ctx.fill(new Path2D("M-150 0Q0 103 150 0Q0 -106 -150 0"));'),twist),
('Odd hours','Clock marks spin around the rim of a glass dial.','1e1b14 855328 dc9d40 fdf1bc',spoke(60,'ctx.fillRect(j%5?221:138,-8,j%5?85:172,16);'),fold),
('Cherry fizz','Bubbles break against a moving lens.','180d27 6c2382 eb144c ffa84c',loop(76,disk('j*61%720-360','j*179%720-360','9+j%41')),glass),
('Out of phase','Diagonal lines collide inside a prism.','041a29 006fa3 04bbb6 fff2d6',loop(24,'ctx.rotate(-.74);ctx.fillRect(-510,j*44-520,1020,28);'),tiles),
('Soft tunnel','A page of display lettering funnels into a storm.','1d0c1d 783d93 dc3b66 ffb365',label('SOFT'),spiral)]
for i,r in enumerate(more,10):warp(i,r)
