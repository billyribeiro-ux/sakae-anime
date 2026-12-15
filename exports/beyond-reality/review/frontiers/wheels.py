from raster import *
def form(i,row):
 title,desc,label,pal,n,path,body=row
 setup="""const mould=new Path2D('SHAPE');
   const inks=['~1','~2','~4','~3','~1','~2','~0','~1'];
   const {sin,cos,PI}=Math;""".replace('SHAPE',path)
 draw="""ctx.fillStyle='~0';
     ctx.fillRect(0,0,w,h);
     ctx.save();
     ctx.translate(w/2,h/2);
     ctx.scale(s/720,s/720);
     ctx.globalCompositeOperation='MODE';
     for(let j=0;j<COUNT;j++){
       const f=j/COUNT,a=2*PI*f;
       ctx.save();
       BODY
       const sheen=ctx.createConicGradient(t*.42+a,0,0);
       inks.forEach((ink,l)=>sheen.addColorStop(l/(inks.length-1),ink));
       ctx.fillStyle=sheen;
       ctx.fill(mould,'evenodd');
       ctx.lineWidth=1.25;
       ctx.strokeStyle='~0';
       ctx.stroke(mould);
       ctx.restore();
     }
     ctx.restore();""".replace('MODE',['source-over','screen','source-over','lighter','source-over'][i%5]).replace('COUNT',str(n))
 if i<10:
    draw=draw.replace("ctx.globalCompositeOperation", """const flap=Math.min(1,Math.max(0,.43+k+.12*sin(t*2)));
     ctx.beginPath();
     ctx.moveTo(0,0);
     ctx.arc(0,0,1050,-PI/2,-PI/2+2*PI*flap);
     ctx.closePath();
     ctx.clip();
     ctx.globalCompositeOperation""")
 if 'cos(' not in body:setup=setup.replace(',cos','')
 if 'sin(' not in body and i>=10:setup=setup.replace('sin,','')
 if "'source-over'" not in draw:draw=draw.replace('ctx.fillStyle=sheen','ctx.globalAlpha=.49;\n       ctx.fillStyle=sheen')
 tile('colorwheels',i,(title,desc,label,pal,body),setup,'',draw,1270)
ellipse="M-90 0A90 46 0 1 0 90 0A90 46 0 1 0 -90 0Z"
leaf="M-124 0Q-19 -116 123 0Q-19 116 -124 0Z"
ring="M-110 0A110 110 0 1 0 110 0A110 110 0 1 0 -110 0ZM-76 0A76 76 0 1 0 76 0A76 76 0 1 0 -76 0Z"
shard="M-16 -130L64 0L-16 130L-38 0Z"
bar="M-97 -31H97V31H-97Z"
fat="M-155 0C-155 -126 76 -148 133 -34C177 149 -154 153 -155 0Z"
rows=[
('Aperture','A copper shutter uncovers a ring of enamel scales.','Iris','201124 89364a ff8832 ed4762 ffe891',40,leaf,'ctx.rotate(a+t*.2);ctx.translate(197,0);ctx.rotate(.84+.4*sin(t+3*a));'),
('Melt','A ribbon of glass slides into the light.','Reveal','06111f 23428a 179dd9 8848bf fcffdf',34,ellipse,'ctx.translate((f-.5)*590,141*sin(a+t));ctx.rotate(.46*cos(a+t)+.4);'),
('Fan dance','A folded fan opens over a deep red curtain.','Fan','231012 9b222d feb22f ea4625 fff8b3',24,shard,'ctx.rotate((f-.5)*3.4+.27*sin(t));ctx.translate(0,-167);ctx.scale(1,1+f*.25);'),
('Vortex disc','Interlocking rings form a luminous turquoise spiral.','Turn','0b1734 08365d 1e9783 3d5ce1 e0ff84',18,ring,'ctx.rotate(a*2+t*.24);ctx.translate(f*192,0);ctx.scale(.22+f,.22+f);'),
('Flight case','A stack of mirrored slats opens like a venetian blind.','Light','092723 0c7c64 e4e94b f26c34 fcf9a1',22,bar,'ctx.rotate(.87);ctx.translate(67*cos(a-t),f*436-218);ctx.scale(1.47+.71*sin(a+t),.28);'),
('Spoiler','A silver rotor turns beneath a black cover.','Cover','111623 394695 69bdef 696383 f9fdff',11,"M-12 -14L69 -14L223 -148L67 69Z",'ctx.rotate(a+t*.4);ctx.translate(60,0);'),
('Nickel arc','A silver arch grows from overlapping discs.','Sweep','101f22 205674 46b1b0 e0815c faefd0',34,fat,'ctx.rotate((f-.5)*3.7+.17*sin(t));ctx.translate(0,-213);ctx.scale(.37,.61);'),
('Roulette','A wheel of lacquered keys appears under a spotlight.','Reveal','1a1610 943516 c55514 f2c641 fffadd',43,bar,'ctx.rotate(a+t*.32);ctx.translate(214,0);ctx.scale(.8+.31*sin(t*2+6*a),.44);'),
('Fuchsia','Butterfly wings open in a velvet display case.','Reveal','260b29 6d0e66 e2388c 4c2cad ffcda2',14,leaf,'ctx.rotate(a+t*.14);ctx.translate(169,0);ctx.scale(.79+.48*cos(2*a+t),.89);'),
('Night watch','A dial of cut crystal rises out of darkness.','Mask','09101c 17498f 2fbae0 592a89 f9fcee',24,shard,'ctx.rotate(a+t*.12);ctx.translate(197,0);ctx.rotate(.77+sin(t+a*4)*.31);'),
('Oboe','An acoustic wave becomes a procession of brass keys.','Pitch','1c1121 8a352e c19432 d66c35 fff1b4',48,ellipse,'ctx.translate(570*f-285,76*sin(a*2+t));ctx.rotate(PI/2);ctx.scale(.92+k*cos(a+t)*.8,.18);'),
('Votive','Little flames gather around a glass reliquary.','Radius','180f18 812029 ed532a b72532 f5ca61',21,"M0 -100Q79 17 0 54Q-41 21 0 -100Z",'ctx.rotate(a+.31*t);ctx.translate(0,-109-k*147);ctx.rotate(.38*cos(t+5*a));'),
('Weightless','A pile of silver washers floats in the calm.','Drift','081e31 056792 18bac7 7255b4 fff7c8',13,ring,'ctx.translate(191*cos(3*a+.5*t),192*sin(a+t*.27));ctx.scale(.45+.55*f,.4+k*.4);'),
('Amber kite','A flock of neon kites moves around a shifting center.','Span','1c1214 8a3014 f7c83d de4529 fff29b',16,shard,'ctx.rotate(a+t*.29);ctx.translate(163,0);ctx.rotate(.93+a+t*.26);ctx.scale(.37+k,.7);'),
('Rook','Chess pieces are recast as towers of copper.','Stack','1e0f25 83273c cf5b52 65349b fff79f',42,ellipse,'ctx.translate((j%3-1)*179,202-Math.floor(j/3)*(24+7*k+7*cos(t+j%3)));ctx.scale(.85,.62);')]
for i,row in enumerate(rows):form(i,row)
more=[
('Dahlia','An optical flower unfolds in two layers of petals.','Bloom','27102c 8b2199 ff476a ff803a fdf594',39,leaf,'ctx.rotate(a+t*.15);ctx.translate(j%2?181:86,0);ctx.rotate(k*.78+.13*sin(a*6+t));'),
('Fossil jazz','A spiral of tiny records plays a silent scale.','Whorl','121a27 14368e 00b6b6 da3681 fde5ad',27,ring,'ctx.rotate(a*2.6+.32*t);ctx.translate(239*f,0);ctx.scale(.23+k*f,.23+k*f);'),
('Strawberry','A curved sheet of pink tiles moves like a sail.','Bend','1f102d 65165e ff5955 cc257f ffe3bc',49,bar,'const x=j%7-3,y=Math.floor(j/7)-3;ctx.translate(x*70,y*69+56*sin(x*k+t));ctx.rotate(.31*sin(a+t));ctx.scale(.33,.88);'),
('Siren','A warning beacon blooms into a luminous crown.','Sweep','1f0718 92213f eb2c24 f7781b fdfdcc',15,"M-10 0L-156 -67L-169 44Z",'ctx.rotate(a+t*.43);ctx.translate(-48-91*k,0);'),
('Carillon','A row of gilded bells swings in sequence.','Tempo','16101c 7a562e f3ba49 b37e42 fffed1',9,"M-12 -90Q-80 0 -105 40L105 40Q80 0 12 -90Z",'ctx.translate(f*603-263,132*sin(a+t));ctx.rotate(k*cos(a+t));ctx.scale(.4,.95);'),
('Slide guitar','Nickel strings slide over turquoise lacquer.','Bend','0b1b2c 185079 14e2a5 db6c23 e9f9f4',18,shard,'ctx.translate(496*(f-.5),27*sin(a+t));ctx.rotate(.28*cos(a+t));ctx.scale(.36,1.3+k);'),
('Buttercups','Golden cups nod on slender, sweeping stems.','Breeze','082027 907624 f3a00e a1d381 fff494',9,'M-5 201Q-46 70 -3 -81Q-34 -98 -33 -150L-16 -129L0 -160L17 -129L36 -150Q37 -100 3 -81Q-32 70 5 201Z','ctx.translate((j-4)*63,45+65*cos(a));ctx.rotate((.16+k*.24)*sin(t+a));ctx.scale(.88,.98+.23*cos(a*3+.2*t));'),
('Spinning top','A tower of polished rings lists to one side.','Lean','180c28 5835a4 dd36d9 651652 fcf3b3',30,ellipse,'ctx.rotate(k*.32*sin(t));ctx.translate(50*cos(a+t),f*421-195);ctx.scale(.42+1.65*sin(f*PI),.47);'),
('Mainspring','A spring tightens into a stack of red wire coils.','Torque','1b1321 682240 d8314a 72204c fde778',21,ring,'ctx.translate(99*sin(a+t),f*421-210);ctx.scale(.96+k*.48,.34);'),
('Dovetail joint','Alternating wedges lock into a turning puzzle.','Lock','111932 105084 349fd3 6b77cf fffbc2',17,'M23 0L177 -43L234 0L177 43Z','ctx.rotate(a+t*.17);ctx.translate(44*k,0);ctx.rotate(.17*sin(t+3*a));')]
for i,row in enumerate(more,15):form(i,row)
