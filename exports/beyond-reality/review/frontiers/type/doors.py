from depth import *
def portal(n,title,text,info,base,inside,screen,slit,decal,frame,plan,css='',pal=''):
 dep,i,w=lookup(14,n)
 ident=idcode(14,n)
 if dep==2:
    s,p,k,libs=writing(text,info,w,2)
    s=s.replace('  const pages=',"""  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=""")
    trigger=f"""  function activate(host:HTMLElement){{
    gsap.registerPlugin(ScrollTrigger);
    if(!ScrollTrigger.getAll().length){{
      ScrollTrigger.disable();
      ScrollTrigger.enable();
    }}
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{{
      gsap.to(host.querySelector('.veil'),{{
        scale:{3.4+n%4*.61:.2f},rotation:{n%9*9-37},opacity:.05,ease:'power2.in',
        scrollTrigger:{{trigger:host,start:'top top',end:'bottom bottom',scrub:true}}
      }});
    }});
    return ()=>{{
      media.revert();
      if(!ScrollTrigger.getAll().length) ScrollTrigger.disable();
      if(!gsap.globalTimeline.getChildren().some(a=>a.duration()&&a.isActive())) gsap.ticker.sleep();
    }};
  }}
"""
    s=s.replace('</script>',trigger+'</script>').replace('<main>','<main {@attach activate}>')
    host='article';start='<article>';close='</article>'
    add=navcss+' article {position:sticky;top:0}'
    transit=""
    libs=['gsap','gsap/ScrollTrigger']
    brief='Use GSAP ScrollTrigger to move through the aperture over three short chapters, with a reading note and on-screen chapter navigation.'
 else:
    s=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let open=$state(false);
</script>
<main class={{{{open}}}}>"""
    p=f'<p>{{open?\'{info}\':\'{text}\'}}</p>'
    k='<footer><button aria-pressed={open} onclick={()=>open=!open}>{open?\'Close cover\':\'Open cover\'}</button></footer>'
    host='main';start=close=''
    add="""  .open .veil {transform:scale(4) rotate(-23deg);opacity:.08}
  .open button {background:@i;color:@p}
  button {width:100%;min-height:7dvh}"""
    transit="""    .veil {transition:transform 1.23s cubic-bezier(.55,0,.15,1),opacity .82s}
    .mark {animation:type 3.1s ease-in-out infinite alternate}
    @keyframes type {to{transform:translateY(-33px) rotate(-6deg)}}"""
    libs=[]
    brief='Use kinetic lettering on the printed face and a manual aperture to expose its second reading.'
 grid,cols,rows=[
 ('"plate plate" "lead body" "lead turn"','53fr 47fr','1fr auto auto'),
 ('"plate lead" "plate body" "plate turn"','64fr 36fr','auto 1fr auto'),
 ('"lead plate" "body plate" "turn plate"','39fr 61fr','1fr auto auto'),
 ('"lead turn" "plate plate" "body body"','60fr 40fr','auto 1fr auto'),
 ('"body lead" "plate plate" "turn turn"','57fr 43fr','auto 1fr auto'),
 ('"plate lead" "plate body" "turn body"','51fr 49fr','auto 1fr auto')][plan]
 tiny,heights=[('"lead" "plate" "body" "turn"','auto 1fr auto auto'),('"plate" "lead" "body" "turn"','1fr auto auto auto'),('"lead" "body" "plate" "turn"','auto auto 1fr auto')][n%3]
 src=f"""{s}
  {start}
  <h1>{title}</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {base}
      <g class="key">{inside}</g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="{ident}" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          {slit}
        </mask></defs>
        <g mask="url(#{ident})">
          {screen}
          <g class="mark">{decal}</g>
        </g>
      </svg>
    </div>
  </figure>
  {p}
  {k}
  {close}
</main>

<style>
{theme_for(w,n*3+1,pal)}
{add}
  {host} {{display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:{tiny};grid-template-rows:{heights};gap:2.4dvh 3vw;padding:4dvh 5vw}}
  h1 {{grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}}
  p {{grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}}
  footer {{grid-area:turn;align-self:center}}
  figure {{position:relative;grid-area:plate;overflow:hidden;margin:0;{frame}}}
  .veil,svg {{position:absolute;inset:0;width:100%;height:100%}}
  svg {{overflow:visible}}
  @media(min-width:960px){{
    {host} {{grid-template-areas:{grid};grid-template-columns:{cols};grid-template-rows:{rows};gap:3.4dvh 4vw;padding:5dvh 4vw}}
    p {{font-size:min({[2.1,3,3,2.7,2.6,3.5][plan]}vw,5.1dvh)}}
    h1 {{font-size:min({[6.9,5.5,5.5,6.6,6,5.7][plan]}vw,10.7dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .key {{animation:drift {3.64+n%6*.52:.2f}s ease-in-out infinite alternate}}
    @keyframes drift {{to{{transform:{pair(n+4)}}}}}
{transit}
  }}
  {css}
</style>"""
 saveScene(dep,i,w,title,f'Illustrate a passage named {title}. {text.split("|")[0]} {brief}',f'Reveal a private illustration by expanding an inverse mask around an off-center motif. The rear counterweight moves independently with {pair(n+4)}. Keep the portal clipped and its typography free in both 390×844 and 1440×900 layouts, and release motion when leaving.',src,libs)
def film(c='@b'):return rect(-990,-797,1980,1594,0,c)
def hole(r=187):return dot(0,0,r,'black')
def doorway():return path('M-172 247V-71A172 163 0 0 1 172 -71V247Z','black')
def wide():return oval(0,0,338,147,'black')
def card(c='@b'):return rect(-329,-259,658,518,71,c)
portal(0,'Pollen Press','A name folded inside a petal.','A garden spelled in pollen.',petal('@a',13),word('Bloom',0,71,185,544),film('@b'),ray(7,oval(0,-133,42,124,'black')),word('PETAL',4,51,171,666,'@p','@i',8),'border-radius:50%;background:@p',1)
portal(1,'Liquid Index','Colour has an address.','Look for it between wavelengths.',bundle('@a'),word('LUX',0,124,344,601),dot(0,0,279,'@c'),wide(),word('IRIS',0,-134,131,401,'@i'),'background:linear-gradient(56deg,@p,@a,@b);border-radius:0 50%',0)
portal(2,'Secret Key','A word waits under the dial.','The code was the room number.',poles(20,'@i',56),word('452',0,81,243,411,'@a','@p',7),film('@b'),rect(-287,-111,574,221,71,'black'),word('ACCESS',0,-151,105,561,'@i')+rows(13,dot(-256,183,11,'@a'),43,0),'outline:1px solid',2,'h1{text-transform:uppercase}')
portal(3,'Workshop','Type is cast in the yard.','The word takes the shape of a building.',arches('@a'),word('FORM',0,104,273,608,'@p','@i',6),card('@b'),doorway(),word('CAST',0,37,188,601,'@i','@p',4),'background:'+stage(3),3)
portal(4,'Hana Fold','A small word in a paper boat.','The river carries ink home.',wave('@b',-194,14),word('ink',0,93,315,334),dot(0,0,269,'@a'),path('M-254 -144H248L147 136H-118Z','black'),word('paper',0,183,182,562,'@c'),'border-block:4px double @i',5,'h1{font-style:italic}')
portal(5,'The Lobby','A bell rings behind the desk.|A lift arrives without a sound.|One floor is missing.','The hotel plan jumps from six to eight.',bars('@b'),rect(-121,-163,242,352,14,'@a')+word('7',0,95,289,126),film('@c'),doorway(),rect(-186,-271,372,34,2,'@i'),'border-radius:50% 50% 0 0',2)
portal(6,'Stage Dive','The lights cut through the curtain.|A hand breaks through the cloth.|The bass shakes the ceiling.','The crowd counts in double time.',ray(16,path('M-13 -412H16L0 -41Z','@b')),rose(9,'@a'),film('@i'),burst(0,0,294,148,12,'black'),word('!',-248,51,289,105,'@a'),'rotate:-6deg',1,'h1{text-transform:uppercase}')
portal(7,'Lens Test','One reflected line bends.|The lens rolls across the desk.|The whole room turns upside down.','Glass bends each band at a different angle.',bundle('@b'),dot(0,0,151,'@c')+halo(17,168,'@i',3),dot(0,0,269,'@a'),hole(),ray(17,line('M0 -247V-196','@p',12)),'background:linear-gradient(28deg,@p,@c,@b)',3)
portal(8,'Red Signal','A train enters the tunnel.|A red dot grows into a sun.|We emerge in spring.','The signal is painted on the tunnel wall.',mountain('@b'),dot(0,0,153,'@a'),film('@i'),hole(196),rect(-237,-281,465,44,5,'@p')+rect(-242,221,159,39,4,'@p'),'border-radius:48% 0 0 0',0)
portal(9,'The Cellar','A candle burns below the floor.|The bottle fills with a tiny city.|We drink to the lost streets.','The city fits in a single glass.',dust(99)+skyline('@b'),dot(15,-81,121,'@a'),film('@p'),path('M-51 -244H51V-124Q172 -121 172 41V226H-172V41Q-172 -107 -51 -124Z','black'),rows(8,line('M-291 -199H-161','@i',6),0,48),'border-block:3px double @b',4)
portal(10,'Rain Room','One drop falls into the room.|The window turns to water.|A carp swims through the door.','A paper carp marks the rainy season.',wave('@b',-247,21),oval(32,0,127,69,'@a')+path('M-62 0L-192 -89V77Z','@a')+dot(102,-19,16,'@i'),dot(0,0,271,'@c'),wide(),line('M-199 169L136 202','@i',5),'background:'+stage(2),1)
portal(11,'Concrete Sun','A shaft opens above the hall.|Dust moves through a long rectangle.|Afternoon reaches the floor.','This wall has no windows.',poles(17,'@b',61),sun('@a',11,-23,144),film('@i'),path('M-223 246L-108 -224H231L101 246Z','black'),line('M-263 243H242','@b',12),'border-left:3rem solid @b',2)
portal(12,'Plant House','A fern presses against the roof.|Glass lifts like a leaf.|The room spills into the garden.','The roof opens at noon.',hills('@b'),petal('@a',7),card('@c'),path('M-241 51L0 -221L239 51V214H-241Z','black'),line('M0 -247V229M-221 33H221','@i',13),'background:'+stage(8),5)
portal(13,'Glass Portal','A bead of light splits in two.|One colour takes the stairs.|The other floats through a mirror.','A rainbow makes a good compass.',dust(72)+rings(11,'@b',5),dot(-113,8,121,'@a')+dot(123,-3,123,'@c'),oval(0,0,341,241,'@i'),oval(0,0,279,169,'black'),line('M-126 -198H126','@a',13),'background:conic-gradient(@a,@p,@b,@a);border-radius:50%',0)
portal(14,'Radio Well','A dish listens to a dead station.|One pulse becomes a voice.|The voice reads our coordinates.','The signal arrives every seven seconds.',rings(9,'@b',4,31),line('M-253 0H-131L-77 -152L9 127L88 -88L143 0H248','@a',19),film('@p'),rect(-273,-181,552,366,17,'black'),rows(7,rect(-274,211,61,26,0,'@i'),81,0),'outline:1px solid @i',3,'h1{text-transform:uppercase}')
portal(15,'Ferry Window','A break in the fog reveals a pier.|One figure waves above the water.|The pier dissolves behind us.','The crossing takes six minutes.',skyline('@b')+waves('@i'),sun('@a',-73,-36,141),film('@p'),wide(),oval(0,0,342,151,'none','@i',11),'background:'+stage(1),1,'h1{font-style:italic}')
portal(16,'Side Door','The exit leads onto a roof.|The city folds into a map.|A square marks our street.','The map is printed on the door.',poles(17,'@b',51)+bars('@a',17),rect(-96,-137,211,181,0,'@i'),rect(-263,-268,521,532,0,'@a'),rect(-173,-197,346,352,0,'black'),line('M-157 216H146','@i',27),'background:'+stage(2),4)
portal(17,'Wax Museum','A curtain parts for the sitter.|A marble cheek takes on colour.|Someone behind the glass blinks.','The sitter was a keeper of keys.',oval(0,0,181,211,'@c'),oval(21,-21,137,71,'@a')+dot(23,-21,51,'@i'),card('@b'),oval(0,0,207,237,'black'),rows(2,line('M-266 -167V178','@a',18),528,0),'border-radius:50%;background:@p',2)
portal(18,'Warp Gate','The engine starts below the floor.|A ring expands across the deck.|The next star fills the window.','The floor gives the first warning.',dust(87)+ray(18,line('M-37 -251L0 -83','@b',8)),dot(0,0,113,'@a')+dot(11,9,78,'@p'),burst(0,0,281,226,9,'@i'),hole(192),ray(11,dot(0,-215,11,'@a')),'background:linear-gradient(@b,@p,@b)',0)
portal(19,'After Party','A poster tears in the rain.|A second date shows through.|The party starts again.','The second date is tomorrow.',rose(11,'@b'),word('02',0,103,287,396),film('@a'),path('M-391 -62L-183 -146L81 -112L367 -229L311 29L61 143L-394 115Z','black'),word('01',-192,-145,136,211,'@i'),'rotate:5deg',3,'h1{text-transform:uppercase}')
portal(20,'Bamboo Blind','A tree rustles behind the screen.|The bamboo lifts by one knot.|A mountain floats into view.','A breeze reveals the distant peak.',mountain('@b'),dot(0,-51,123,'@a'),film('@p'),rows(7,rect(-276,-209,56,436,6,'black'),82,0),line('M-292 182H289','@i',13),'border-bottom:2rem solid @b',1)
portal(21,'Seed Bank','A seam splits in the shell.|Roots test the outer air.|A green flag breaks the ground.','The seed sleeps for seven years.',hills('@b'),oval(-52,-53,82,134,'@c')+oval(81,-6,73,139,'@a'),dot(0,0,239,'@i'),ray(5,oval(0,-95,64,118,'black')),dot(0,0,54,'@a'),'background:'+stage(5),5)
portal(22,'New Spectrum','One stripe slips through the door.|It curls around a white lamp.|The whole floor glows pink.','The room has no other light.',bundle('@a'),dot(51,0,111,'@c'),film('@b'),path('M-293 -184Q-61 81 281 -193L282 154Q0 -33 -288 213Z','black'),dot(-236,-218,39,'@i'),'border-radius:50% 0',2)
portal(23,'Lost Packet','A number appears in the noise.|The receiver finds a second copy.|We recover the last word.','The message was repeated twice.',bars('@b',17),word('01',0,91,261,336,'@a','@p',7),rect(-318,-217,636,434,14,'@a'),rect(-252,-157,504,314,3,'black'),rows(5,dot(-183,183,11,'@p'),79,0),'background:'+stage(4),4)
portal(24,'House of Air','A skylight frames an empty roof.|One cloud dissolves into the wall.|We climb toward the light.','The stairs lead above the roof.',skyline('@b'),cloud('@a',0,-46,1.5),film('@i'),path('M-285 -209H269L184 218H-164Z','black'),line('M-219 -233H249','@c',12),'border-radius:8rem 0',3)
