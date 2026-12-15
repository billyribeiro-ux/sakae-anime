from atlas import *
def draw(n,title,strap,d,transform,quant,environment,ink,width,framing,pose,add='',pal=''):
 dep,i,w=lookup(8,n)
 data=repeat(quant,line(d,ink,width),transform)
 areas,cols,rows=[
 ('"number plate" "title plate" "caption plate" "button plate"','27fr 73fr','auto 1fr auto auto'),
 ('"plate number" "plate title" "plate caption" "plate button"','61fr 39fr','auto auto 1fr auto'),
 ('"title number" "plate plate" "caption button"','66fr 34fr','auto 1fr auto'),
 ('"number title" "plate plate" "button caption"','32fr 68fr','auto 1fr auto'),
 ('"plate title" "plate number" "plate caption" "button caption"','52fr 48fr','auto 1fr auto auto')][pose]
 mobile,heights=[('"number button" "title title" "plate plate" "caption caption"','auto auto 1fr auto'),('"plate plate" "title title" "caption caption" "button number"','1fr auto auto auto'),('"title title" "plate plate" "caption caption" "number button"','auto 1fr auto auto')][n%3]
 src=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{gsap}} from 'gsap';
  import {{DrawSVGPlugin}} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){{
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{{
      gsap.fromTo(strokes,{{drawSVG:'{n%4*6}% {41+n%8*5}%'}},{{
        drawSVG:'{n%5*3}% 100%',duration:{2+n%5*.32:.2f},stagger:{{amount:1.32,from:'{["end","center","start","edges"][n%4]}'}},
        ease:'{["power2.inOut","sine.inOut","power1.inOut"][n%3]}',yoyo:true,repeat:-1
      }});
    }});
    return ()=>{{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();}};
  }}
</script>
<main class={{{{proof}}}}>
  <small>Plate {n+1:02}　/　{quant} pens</small>
  <h1>{title}</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      {environment}
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {{@attach trace}}>
        {data}
      </g>
    </svg>
  </figure>
  <p>{strap}</p>
  <button aria-pressed={{proof}} onclick={{()=>proof=!proof}}>{{proof?'Restore':'Carbon copy'}}</button>
</main>
<style>
{theme_for(w,29+n,pal)}
  main {{height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:{mobile};grid-template-columns:1fr 1fr;grid-template-rows:{heights}}}
  small {{grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}}
  h1 {{grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}}
  figure {{grid-area:plate;position:relative;overflow:hidden;margin:0;{framing}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  p {{grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}}
  button {{grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}}
  .proof .strokes {{filter:drop-shadow({7+n%5*3}px {9+n%3*5}px @b);transform:{pair(n)}}}
  .proof button {{color:@p;background:@i}}
  @media(min-width:968px){{
    main {{grid-template-areas:{areas};grid-template-columns:{cols};grid-template-rows:{rows};gap:3dvh 3vw;padding:5dvh 4vw}}
    h1 {{font-size:min({[4.4,6.1,5.3,6.3,6][pose]}vw,10dvh)}}
    p {{font-size:min({[2.1,3.3,2,2.3,3.5][pose]}vw,5.6dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .strokes {{transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}}
  }}
  {add}
</style>"""
 saveScene(dep,i,w,title,f'Build a plotter study named {title}. {strap} Stagger {quant} strokes with GSAP DrawSVG. A carbon-copy control should offset the marks.',f'Animate actual path lengths with a {2+n%5*.32:.2f}s draw cycle and radial or linear repetition, so the visible free ends form a secondary pattern. Reflow a proofing sheet for 390×844 and 1440×900. Own the plugin animation with a media context.',src,['gsap','gsap/DrawSVGPlugin'])
def rot(k,start=0):return f"'rotate('+(j*{k}+{start})+')'"
def sh(x,y):return f"'translate('+(j*{x})+' '+(j*{y})+')'"
def scale(b,s):return f"'scale('+({b}+j*{s})+')'"
draw(0,'Switchback','A single elbow repeats until it becomes a stair.','M-309 -212H-98V-38H89V188H273',sh(9,-8),17,dot(181,145,82,'@a'),'@i',7,'background:@b',3,'h1{text-transform:uppercase}')
draw(1,'Lamp Room','Light spills through a row of narrow slits.','M-44 -93L-119 -221Q0 -313 119 -221L44 -93',rot(17),21,dot(0,0,87,'@a')+dust(81),'@i',2,'background:radial-gradient(@b,transparent 69%)',1,'h1{font-style:italic}')
draw(2,'Chrome Rail','A cold strip of metal loops back on itself.','M-335 125C343 261 -241 -299 163 -221S-126 255 302 17',sh(4,9),19,dot(9,-41,157,'@b'),'@i',4,'background:linear-gradient(145deg,@c,@b,@p,@b);border-radius:12rem 0',2)
draw(3,'Loud Hail','Three corners carry a shout through the room.','M-247 -177L314 10L-222 220Z',scale(.22,.091),10,word('!',0,154,419,201,'@b'),'@a',12,'background:@i;rotate:6deg',4,'h1{text-transform:uppercase}')
draw(4,'Colonnade','Thin arches close around a small courtyard.','M-145 230V-85A145 147 0 0 1 145 -85V230',sh(16,0),15,dot(-113,-38,165,'@b')+rect(-327,221,688,44,0,'@a'),'@i',4,'border-radius:50% 50% 0 0',0,'svg{translate:-12% 0}')
draw(5,'Speck','A tiny prism scatters the spectrum across the page.','M-300 -244L-36 0L302 -122',"'rotate('+(j*3.8)+')'",25,dot(0,0,153,'@a')+dot(-23,21,104,'@c'),'@i',6,'background:conic-gradient(from 50deg,@b,@p,@a,@b);border-radius:50%',3)
draw(6,'Sweep Arc','A rotating receiver searches for a weak echo.','M0 -79V-225A225 225 0 0 1 151 -166L61 -61',rot(23),15,rings(9,'@b',3,33)+line('M-288 0H290M0 -271V269'),'@a',9,'background:'+stage(4)+';border:1px solid',1,'h1{text-transform:uppercase}')
draw(7,'Kite Tail','A loop of string drifts across a paper sky.','M-411 111Q-197 -233 32 -44T389 -193',sh(5,15),9,path('M-3 -217L131 -153L39 -9L-93 -104Z','@a')+sun('@b',189,39,111),'@i',5,'border-bottom:6px double',2)
draw(8,'Long Span','The weight of a deck bends each cable.','M-313 -220Q-92 273 241 -164',sh(7,11),17,rect(-360,159,712,44,0,'@a')+poles(4,'@b',251),'@i',5,'background:'+stage(8),0)
draw(9,'Seed Stitch','An almond shape grows into a lace collar.','M0 0Q-156 -135 0 -247Q145 -145 0 0',rot(24),15,dot(0,0,62,'@c')+translate(petal('@b',10),63,0),'@i',6,'border-radius:50%;background:@a',4)
draw(10,'Coil Book','Each page winds through the spine.','M-36 224V-227Q121 -181 207 -211V236Q119 167 -36 224',"'translate('+(-j*16)+' 0) rotate('+(j*1.8)+')'",15,rect(-229,-194,496,404,5,'@b'),'@i',4,'outline:1px solid;rotate:-3deg',1)
draw(11,'Nocturne','A tuning fork draws the sound of dusk.','M-227 -240V-79Q-227 202 24 84V-237',sh(15,17),17,dust(51)+sun('@a',92,-101,114),'@i',4,'background:'+stage(9),3)
draw(12,'Torque','A square rotates against its own shadow.','M-161 -161H161V161H-161Z',rot(8),11,rose(8,'@b'),'@a',14,'background:@i;outline:9px solid @b',0,'svg{rotate:17deg}')
draw(13,'Glass Weir','Water meets a polished ledge and folds.','M-315 -197H-124C98 -197 -89 236 128 236H336',sh(4,-13),16,rect(-318,84,307,211,0,'@b')+dot(226,-109,123,'@c'),'@i',7,'background:linear-gradient(35deg,@a,transparent);border-radius:0 18rem',2)
draw(14,'Grid Iron','Parallel streets run into an unexpected corner.','M-309 -58H-124V62H47V-53H257',sh(5,31),9,rect(-189,-201,259,431,0,'@b'),'@i',18,'background:@a',4,'svg{translate:0 -17%;rotate:-18deg}h1{text-transform:uppercase}')
draw(15,'Dry Fern','A frond unfolds in pairs around a central rib.','M0 140Q-98 239 -222 120Q-99 44 0 140Q88 41 221 128Q114 222 0 140',sh(0,-35),10,line('M0 -303V313','@b',18)+dot(-88,-88,124,'@a'),'@i',3,'border-radius:0 50% 0 50%;border:2px solid',1)
draw(16,'Plasma','Excited gas traces a bright knot in a tube.','M-282 0C-189 -298 151 284 283 0S-243 292 -282 0',rot(9),19,dot(0,0,185,'@b'),'@a',5,'background:'+stage(1),3,'figure{border-block:2px solid @b}')
draw(17,'Watermark','One brush passes through a pale moon.','M-338 114Q-187 -134 -78 26T241 -37L345 -177',sh(0,9),12,oval(-41,-61,176,164,'@a'),'@i',3,'background:'+stage(2)+';border-radius:50% 0',0,'h1{font-style:italic}')
draw(18,'Roll Angle','A bank of curved ticks bends around the axis.','M-251 0Q0 -268 251 0',rot(15),12,word('90°',0,38,111,238,'@a')+dot(-289,0,25,'@i'),'@b',13,'background:'+stage(7),2)
draw(19,'Shutter','Overlapping corners narrow the opening.','M0 -78L-133 -224L-237 -127L-61 -28',rot(30),12,dot(0,0,246,'@i')+dot(0,0,67,'@b'),'@p',11,'background:@a;border-radius:50% 50% 0 0',4)
draw(20,'Twin Comet','Two threads of dust orbit an unseen star.','M-357 -35C-129 -316 228 299 324 11',sh(0,14),11,dot(-247,-113,81,'@c')+dot(243,121,137,'@a')+dust(61),'@i',6,'background:linear-gradient(67deg,@b,transparent);border-radius:3rem 18rem',1)
draw(21,'Mallow','A trumpet flower turns to face the sun.','M0 72C-127 -57 -217 -197 0 -234Q229 -199 0 72',rot(37),9,burst(0,0,283,149,9,'@b')+dot(0,0,77,'@c'),'@i',7,'border-bottom:1rem solid @a',0)
draw(22,'Cedar Gate','A pine branch bends down to mark the entrance.','M-254 241L-236 -131Q-63 -48 55 -109L224 241',scale(.28,.061),13,ray(4,dot(-104,5,59,'@a')),'@i',6,'background:'+stage(5),3)
draw(23,'Paper Quarry','A survey line loops around a new excavation.','M-302 -87L-177 -197L27 -159L191 -223L311 -53L182 147L12 243L-298 153Z',scale(.17,.073),14,rect(-61,-58,111,97,0,'@a'),'@i',4,'background:'+stage(4)+';rotate:-8deg',4)
draw(24,'Drift Test','Two frequencies trace the edge of a signal.','M-363 0H-279L-219 -63L-163 87L-82 -89L0 103L43 -90L128 60L213 -13H355',sh(0,21),12,bars('@b',7)+dot(204,-152,68,'@a'),'@i',5,'outline:1px solid',2,'svg{translate:0 -17%}h1{text-transform:uppercase}')
