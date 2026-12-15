from atlas import *
def t(k,name,inv,motif,move,coat='',hue='',canvas='',tilt=0,new='',textStyle='',layout=0):
 dep,i,w=lookup(2,k)
 token='--ink-'+idcode(2,k)
 stamp=f'var({token})'
 wide=['"title title button" "sheet sheet sheet" "line line line"','"sheet title" "sheet line" "sheet button"','"title sheet" "button sheet" "line sheet"','"sheet sheet" "line title" "button title"','"line sheet" "title sheet" "button sheet"','"title line button" "sheet sheet sheet"'][layout]
 cols=['1fr 1fr 24vw','69fr 31fr','30fr 70fr','1fr 1fr','32fr 68fr','26fr 47fr 27fr'][layout]
 high=['auto 1fr auto','1fr auto auto','auto auto 1fr','1fr auto auto','1fr auto auto','auto 1fr'][layout]
 scale=['scaleY(calc(.74 + .38 * Q))','rotate(calc(-7deg + 14deg * Q))','skewX(calc(17deg * Q))','translateY(calc(-58px * Q))','scaleX(calc(.67 + .39 * Q))','skewY(calc(-13deg * Q))','translateX(calc(63px * Q))','rotateY(calc(46deg * Q))'][move]
 d=2.37+k%5*.23
 script=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let inverted = $state(false);
</script>

<main class={{{{inverted}}}}>
  <header><small>{inv}</small><h1>{name}</h1></header>
  <figure>
    <svg role="img" aria-label="{name} in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {motif}
    </svg>
  </figure>
  <p>{coat}</p>
  <button aria-pressed={{inverted}} onclick={{()=>inverted=!inverted}}>{{inverted?'Reset ink':'Flip ink'}}</button>
</main>

<style>
  @property {token} {{
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }}
{theme_for(w,k+8,hue)}
  main {{height:100dvh;box-sizing:border-box;padding:4dvh 4vw;overflow:clip;display:grid;grid-template-areas:{['"title title" "sheet sheet" "line button"','"line button" "sheet sheet" "title title"','"title button" "sheet sheet" "line line"'][k%3]};grid-template-columns:1.4fr 1fr;grid-template-rows:auto 1fr auto;gap:2.6dvh 3vw}}
  header {{grid-area:title;align-self:center}}
  small {{font:600 clamp(.８rem,1.25vw,1.7rem)/1.3 system-ui;letter-spacing:.12em;text-transform:uppercase}}
  h1 {{font-size:clamp(1.88rem,7vw,5rem);line-height:1;letter-spacing:-.04em;margin:.1em 0 0}}
  button {{grid-area:button;padding:.4em;min-height:7dvh;font-size:clamp(1rem,1.42vw,1.5rem);align-self:center}}
  p {{grid-area:line;align-self:center;font:500 clamp(1rem,2.3vw,2.1rem)/1.14 system-ui;text-wrap:balance;margin:0}}
  figure {{position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:{canvas or stage(k+3)}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;rotate:{tilt}deg}}
  text {{paint-order:stroke;stroke-linejoin:round;{textStyle}}}
  .ink {{transform-origin:center;transform-box:fill-box;transform:{scale.replace('Q',stamp)};font-weight:calc(311 + 521 * {stamp})}}
  .inverted figure {{filter:invert(1) hue-rotate(166deg)}}
  @media(min-width:940px) {{
    main {{grid-template-areas:{wide};grid-template-columns:{cols};grid-template-rows:{high};gap:3dvh 3vw;padding:4dvh 3vw}}
    h1 {{font-size:min({colsize(name):.2f}vw,8.4dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .ink {{animation:pull {d:.2f}s cubic-bezier(.4,0,.5,1) alternate infinite}}
    .ink:nth-child(2n) {{animation-delay:-1.09s}}
    .ink:nth-child(3n) {{animation-delay:-.62s}}
    figure {{transition:filter .7s}}
    @keyframes pull {{from{{{token}:0}} to{{{token}:1}}}}
  }}
  {new}
</style>""".replace('８','8')
 saveScene(dep,i,w,name,f'Build a kinetic lettering study called {name}. Use CSS @property to drive the effect, include a print inversion switch and convey this idea. {coat}',f'Use {inv} to motivate the letter movement. A registered number interpolates across {d:.2f}s, staggering transformation and weight. Frame type at 390×844 and reset the print grid at 1440×900. Disable loops for reduced motion, CSS owns disposal.',script)
def ink(s):return flex(s,'ink')
def typ(*args):return ink(word(*args))
def rough(s,c='@i',sz=216,y=80):return typ(s,0,y,sz,582,c)
t(0,'Grain','Ink wash',sun('@a',93,-68,156)+ink(rows(14,line('M-320 -127Q-61 63 316 -176','@b',4),0,27))+typ('Grain',-8,104,287,563,'@i','@p',12,-8),3,'The strokes rise with the grain of the paper.',canvas='@p',textStyle='font-style:italic',layout=1)
t(1,'Mach','Air pressure',ray(47,rect(-5,-222,8,68,0,'@a'))+rough('MACH')+rect(-239,141,480,5,0,'@c'),4,'Air pressure crowds the letters into a dial.',canvas='linear-gradient(0deg,@b,transparent 48%)',layout=3)
t(2,'Peony','Garden lettering',ink(petal('@b',11))+dot(0,0,123,'@a')+typ('Peony',-11,74,242,549,'@i','@p',13,-11),1,'The name unfurls like a flower.',canvas='radial-gradient(ellipse,@c,transparent 69%)',layout=5)
t(3,'Glaze','Chromatic overlap',typ('GLAZE',-9,85,246,561,'@a','none',0,-9)+typ('GLAZE',9,108,234,561,'@b','none',0,11)+rough('GLAZE','@i',246,76),2,'Three inks drift across the same glass.',canvas='linear-gradient(126deg,@p 50%,@c 50%)',layout=2)
t(4,'Mason','Stone casting',rows(6,rect(-336,-229,101,446,41,'@b'),116,0)+typ('MA',0,-21,254,525)+typ('SON',11,181,178,522,'@a','@p',17),0,'A heavy word lands on six narrow columns.',canvas='@p',layout=0)
t(5,'Flick','Rapid exposure',ink(rows(5,word('FLICK',-13,-118,119,559,'none','@i',6),0,73))+typ('FLICK',0,55,153,562,'@b','@p',19),5,'A new frame catches up with the last.',canvas='@a',tilt=-6,layout=1)
t(6,'Thin','Optical glass',halo(22,241,'@a',4)+lettered(0,'Thin',[(-205,63,219,167,3),(-53,88,298,141,-7),(58,99,313,65,8),(169,102,197,141,-5)]),0,'A lens stretches the centre of every stroke.',canvas='radial-gradient(ellipse,@b,transparent 70%)',layout=2)
t(7,'Pale','Cinema signs',dot(0,0,234,'@b')+ink(rows(8,word('Pale',0,131,311,501,'none','@a',6),3,-6))+typ('Pale',0,89,311,503,'@i'),1,'Eight edges follow the silhouette of the title.',canvas='@p',new='figure{border-radius:50%}',layout=4)
t(8,'Press','Swiss plate',ink(poles(11,'@a',88))+typ('P',-134,164,443,273,'@i','@p',5)+typ('RESS',132,184,218,278,'@p','@i',11,-4),4,'Weight moves from one metal block to another.',canvas='@b',layout=3)
t(9,'Loop','Spiral study',ink(turn(16,word('Loop',0,-127,125,239,'@a','@p',4),0,0,164))+typ('Loop',3,95,219,525,'@i','@p',11,-14),1,'A line of type returns to its point of origin.',canvas='radial-gradient(circle,@c,transparent 70%)')

t(10,'Phase','Signal offset',ink(wave('@b',-191,12))+typ('PHASE',0,96,259,536,'@i','@p',21,6),5,'A signal wrinkles the edge of the word.',layout=4)
t(11,'Arc','Prismatic lamp',ink(turn(18,path('M-20 -305L0 -25L23 -305Z','@b'),0,0))+typ('Arc',0,127,378,609,'@i','@a',19),4,'Each pulse bends a little more light.',canvas='@a',layout=0)
t(12,'Moth','Night garden',ink(rows(2,oval(-124,-11,118,219,'@a','@i',3),248,0))+dot(0,0,116,'@b')+typ('Moth',2,82,259,595,'@i','@p',15,-7),3,'Two wings lift one word toward the lamp.',canvas='@p',layout=5)
t(13,'Arch','Keystone',rows(3,rect(-288,-235,167,511,85,'@a'),204,0)+ink(rect(-236,-141,476,343,165,'@p'))+rough('ARCH'),7,'A printed arch turns on its axis.',canvas='@b',layout=1)
t(14,'Melt','Soft indigo',ink(rows(27,rect(-303,-46,13,261,7,'@b'),23,-5))+typ('Melt',-3,69,277,538,'@i','@p',8),0,'Pigment runs between the fibres.',hue='e9e7d2 162039 af3326 597299 e9c684',canvas='linear-gradient(161deg,@p 71%,@b 71%)',layout=2)
t(15,'Wake','Silent film',dot(-99,-31,194,'@a')+ink(wave('@b',51,8))+typ('Wake',0,94,251,559,'@i','@p',9,8),6,'The title drifts beyond the moon.',canvas='linear-gradient(0deg,@p 80%,@b 80%)',layout=3)
t(16,'Pair','Museum label',ink(rows(2,rect(-284,-202,274,402,0,'@b'),303,0))+typ('Pa',-145,68,222,226,'@p')+typ('ir',139,95,252,204,'@i'),1,'Two kinds of type share a folded sheet.',canvas='@p',layout=0)
t(17,'Foil','Silver leaf',ink(halo(25,216,'@b',9))+path('M-320 -222L289 -105L-134 53Z','@a')+typ('Foil',-15,122,347,515,'@i','@p',19),2,'Reflective strips follow the turn of the page.',canvas='linear-gradient(55deg,@b,transparent 48%)',layout=5)
t(18,'Flash','Street display',ink(path('M-333 -154L217 -223L68 -25L322 -44L-144 222L-79 10Z','@a'))+typ('FLASH',-4,69,213,539,'@i','@p',17,-8),6,'A lightning bolt pushes the headline to the right.',canvas='@b',layout=3)
t(19,'Drop','Heavy type',rows(3,rect(-321,-221,192,439,3,'@b'),232,0)+typ('DR',-72,-20,203,397)+typ('OP',83,183,198,414),0,'Two syllables of ink land on separate beats.',canvas='@a',layout=4)
t(20,'Pine','Woodcut',ink(mountain('@b'))+sun('@a',112,-126,79)+typ('Pine',-10,148,347,548,'@p','@i',13,-7),1,'The trees bend against a winter sky.',canvas='linear-gradient(to top,@i 13%,transparent 13%)',layout=1)
t(21,'Ray','Spectral slit',ink(turn(19,rect(-3,-289,46,197,0,'@a'),0,0))+typ('RAY',-13,92,267,570,'@i','@p',21),2,'A spectrum passes through the letterforms.',canvas='radial-gradient(ellipse,@b,transparent 79%)',layout=5)
t(22,'Stem','Leaf margins',ink(rows(7,oval(-241,4,45,191,'@b'),81,0))+lettered(0,'Stem',[(-209,67,217,128,11),(-84,147,247,108,-3),(49,46,232,127,13),(218,112,206,185,1)]),3,'A line of type climbs across the leaves.',canvas='@p',layout=0)
t(23,'Echo','Oscillator',ink(rows(8,word('ECHO',0,83,241,523,'none','@a',4),4,-13))+rough('ECHO'),5,'The word repeats at the edge of hearing.',canvas='linear-gradient(110deg,@b,transparent 61%)',layout=2)
t(24,'Tile','Ceramics',rows(2,rect(-311,-247,607,227,12,'@b'),0,259)+typ('Ti',-98,-43,234,368,'@p','@a',7)+typ('le',119,192,227,343,'@i','@p',9),7,'Two hand-painted tiles turn under a lamp.',canvas='@p',layout=4)

