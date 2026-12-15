from atlas import *
def writing(copy,note,w,mode):
 nav=[("import { gsap } from 'gsap';\n  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';", """  function animate() {
    gsap.registerPlugin(ScrollToPlugin);
    return ()=>{turnTween?.kill();if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep();};
  }
  let turnTween:gsap.core.Tween;
  function turn(){
    turnTween?.kill();
    const top=((page+1)%3)*height;
    if(prefersReducedMotion.current) window.scrollTo({top,behavior:'instant'});
    else turnTween=gsap.to(window,{scrollTo:{y:top,autoKill:true},duration:.89,ease:'power3.inOut'});
  }""",['gsap','gsap/ScrollToPlugin']),("import Lenis from 'lenis';","""  let shuttle:Lenis|undefined;
  function animate(){
    if(prefersReducedMotion.current) return;
    const instance=new Lenis({autoRaf:true,lerp:.135,smoothWheel:true});
    shuttle=instance;
    return ()=>{instance.destroy();shuttle=undefined};
  }
  function turn(){
    const top=((page+1)%3)*height;
    if(shuttle&&!prefersReducedMotion.current) shuttle.scrollTo(top,{duration:.92});
    else window.scrollTo({top,behavior:'instant'});
  }""",['lenis']),('',"""  function turn(){
    window.scrollTo({top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }""",[])][mode]
 script=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{ prefersReducedMotion }} from 'svelte/motion';
  {nav[0]}
  const pages={json.dumps(copy.split('|'),ensure_ascii=False)};
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
{nav[1]}
</script>

<svelte:window bind:scrollY={{y}} bind:innerHeight={{height}}/>
<main{' {@attach animate}' if mode!=2 else ''}>"""
 return script,f"""<p aria-live="polite">{{notes?'{note}':pages[page]}}</p>""","""<footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>""",nav[2]
navcss="""  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:@i;color:@p}"""
def trip(n,place,essay,caption,far,near,plan,dec,heading='',tint=''):
 dep,i,w=lookup(7,n)
 s,p,k,libs=writing(essay,caption,w,0)
 configs=[
 ('"image title" "image story" "image step"','57fr 43fr','1fr auto auto'),
 ('"story step" "image image" "title title"','47fr 53fr','auto 1fr auto'),
 ('"title image" "story image" "step image"','44fr 56fr','auto 1fr auto'),
 ('"title step" "image image" "story story"','62fr 38fr','auto 1fr auto'),
 ('"image title" "image story" "step story"','52fr 48fr','auto 1fr auto')][plan]
 wide=plan in(1,3)
 aerial=['"title" "image" "story" "step"','"image" "title" "story" "step"','"story" "image" "title" "step"'][n%3]
 v=['auto 1fr auto auto','1fr auto auto auto','auto 1fr auto auto'][n%3]
 size=round(min(13,(77 if wide else 35)/len(place)*1.23),2)
 src=f"""{s}
  <article>
    <h1>{place}</h1>
    <figure>
      <svg viewBox="-380 -300 760 600" aria-hidden="true" preserveAspectRatio="none">
        <g class="back">{far}</g>
        <g class="press"><g class="front">{near}</g></g>
      </svg>
      <figcaption>Travel Press　/　No. {n+1:02}</figcaption>
    </figure>
    {p}
    {k}
  </article>
</main>
<style>
{theme_for(w,n+7,tint)}
{navcss}
  article {{height:100dvh;overflow:clip;position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-areas:{aerial};grid-template-rows:{v};padding:3.5dvh 5vw;gap:2dvh 3vw}}
  h1 {{grid-area:title;align-self:center;letter-spacing:-.075em;margin:0;font-size:min({93/len(place):.2f}vw,14dvh);line-height:.96;{heading}}}
  footer {{grid-area:step;align-self:center}}
  p {{grid-area:story;align-self:center;margin:0;line-height:1.17;letter-spacing:-.027em;font-size:clamp(1.38rem,5.9vw,2.46rem);text-wrap:balance}}
  figure {{grid-area:image;margin:0;position:relative;overflow:hidden;{dec}}}
  svg {{position:absolute;inset:0;width:100%;height:100%}}
  figcaption {{position:absolute;{'bottom' if n%2 else 'top'}:0;{'right' if n%3==1 else 'left'}:0;background:@i;color:@p;padding:.68em 1em;font:600 clamp(.78rem,1.4vw,1.98rem) system-ui;letter-spacing:.1em;text-transform:uppercase}}
  @media(min-width:978px) {{
    article {{grid-template-areas:{configs[0]};grid-template-columns:{configs[1]};grid-template-rows:{configs[2]};gap:3dvh 4vw;padding:4dvh 4vw}}
    h1 {{font-size:min({size}vw,{12 if wide else 18}dvh)}}
    p {{font-size:min({2.6 if wide else 3.6}vw,5.4dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .front {{animation:glide {3.15+n%5*.49:.2f}s alternate infinite ease-in-out}}
    @keyframes glide {{to{{transform:{pair(n)}}}}}
    @supports (animation-timeline:scroll()) {{
      .back,.press {{animation:dock linear both;animation-timeline:scroll(root block)}}
      .back {{animation-name:inland}}
      @keyframes dock {{50%{{transform:{pair(n+1)} scale(1.28)}}to{{transform:{pair(n+4)} scale(1.66)}}}}
      @keyframes inland {{50%{{transform:scale(1.42)}}to{{transform:translateX(-15%) scale(1.92);opacity:.52}}}}
    }}
  }}
</style>"""
 saveScene(dep,i,w,place,f'Design an illustrated Travel Press cover about {place} that opens into a three-stop scroll essay. {essay.split("|")[0]} Add a field note and GSAP page navigation.',f'Treat each spread as a sliding paper screen. {caption} Translate the foreground with {pair(n)} and zoom the rear on a document timeline, stack portrait at 390×844 then widen the masthead for 1440×900. Cancel scroll tweens on exit.',src,libs)
if __name__=='__main__':
 trip(0,'Genoa','Long shadows cross the stone quay.|Winches turn under an open window.|We hear the sea beneath the street.','The cranes are still painted by hand.',skyline('@b')+line('M-101 232V-271L252 -175H-231','@i',20),line('M233 -178V21','@i',5)+rect(144,8,172,117,0,'@a'),2,'background:@p;border-block:5px double')
 trip(1,'Kyoto','We step through a ring of gates.|A white fox hides under a lantern.|The last stair ends among pines.','The ink sketch was made before sunrise.',sun('@a',0,0,198)+mountain(),rows(2,rect(-186,-141,32,410,0,'@i'),331,0)+line('M-295 -163Q0 -118 295 -163M-236 -79H236','@i',31),0,'background:@p;border-radius:50% 50% 0 0','font-style:italic')
 trip(2,'Nome','The last runway ends in snow.|An amber beacon counts the seconds.|A plane skims across the ice.','The beacon doubles as a wind marker.',rows(6,line('M-358 211L-12 -223','@b',11),122,0)+rows(5,line('M-400 -120H400','@i'),0,92),path('M-176 44L231 -88L109 107L83 32Z','@a'),3,'background:'+stage(4)+';outline:1px solid','text-transform:uppercase')
 trip(3,'Naivasha','A pink wave moves across the lake.|One bird draws a circle in the mud.|The flock rises on a single beat.','A flamingo stirs food with its feet.',sun('@b',-120,-118,156)+waves(),line('M0 231V40Q187 -144 95 -161Q58 -166 32 -112','@i',25)+oval(-34,32,135,69,'@c'),4,'background:'+stage(8)+';border-radius:0 40% 0 0')
 trip(4,'Tokyo','A million signs fill a taxi window.|One stays lit after the last train.|A cook waves from the doorway.','Rain doubles the neon on the road.',skyline('@b')+rows(8,rect(-322,-201,21,430,2,'@i'),89,0),rect(-181,-222,310,311,37,'@a')+word('24',-20,25,222,230),1,'background:linear-gradient(@c,@p)','font-style:italic')
 trip(5,'Paris','Bridges stitch the banks together.|Two boats slide under a stone arch.|The river draws them back apart.','The pencil follows the left bank.',path('M-400 151V-129H400V151H233A233 205 0 0 0 -233 151Z','@i')+wave('@b',141,6),path('M-173 75H187L129 158H-93Z','@a'),2,'border-bottom:4rem solid @a','text-transform:uppercase')
 trip(6,'Delphi','The road bends into a grove.|Broken columns hold a strip of sky.|A swallow maps the missing roof.','Only three stones cast a shadow.',mountain('@a')+sun('@b',143,-152,98),rows(3,rect(-239,-153,104,402,13,'@i')+rect(-263,-180,153,33,2,'@i'),187,0),0,'border:2px solid @i;border-radius:12rem 0')
 trip(7,'Detroit','The presses sleep in a brick hall.|A radio crackles above the belt.|Steel starts moving to a drum beat.','A discarded cog inspired this cover.',poles(19,'@a',49),burst(0,0,243,189,16,'@b')+dot(0,0,88,'@p'),4,'background:@i;rotate:4deg','text-transform:uppercase')
 trip(8,'Bilbao','A silver wall bends around us.|The sky pours over its lip.|We touch a wrinkle in the city.','The metal folds like a paper boat.',bundle('@i'),path('M-311 168L-211 -145L54 102L298 -101L231 167Z','@a','@p',11),1,'background:linear-gradient(116deg,@b,@c,@b)')
 trip(9,'Cairo','Smoke drifts across a flat roof.|A crescent hangs from one tall spire.|Prayer travels faster than the light.','The roof became a small observatory.',dust(91)+skyline(),sun('@a',-112,-121,137)+sun('@p',-165,-162,131),2,'background:'+stage(1),'font-style:italic')
 trip(10,'Madeira','A wall of green leans over the sea.|The path runs along a narrow canal.|We follow water until it falls.','Here a canal traces the hillside.',mountain()+wave('@a',131,6),path('M-129 -312L82 -315Q-213 17 181 350H28Q-208 111 -129 -312Z','@c'),3,'border-radius:20rem 0 10rem 0')
 trip(11,'Uji','Hands sift green powder into a bowl.|Bamboo beats the tea to a cloud.|Steam settles on a lacquered tray.','A brush keeps the trace of each turn.',oval(0,183,326,37,'@b')+path('M-245 -56Q-184 406 245 -56Z','@i'),oval(-1,-56,246,51,'@a')+rows(5,line('M-28 -8Q67 -77 52 -212','@b',8),16,0),0,'background:'+stage(4))
 trip(12,'Reykjavik','A ribbon of light folds over the bay.|The sky turns the colour of mint.|For a breath it touches the pier.','These curves were drawn in the dark.',dust(80)+mountain(),bundle('@a'),1,'background:linear-gradient(112deg,@p,@b,@p);border-radius:0 8rem')
 trip(13,'Atacama','We leave the marked road behind.|At the antenna the air goes still.|Its dish listens past the mountains.','A single signal takes hours to return.',dust(152)+line('M-211 266L0 17L211 266Z','@b',20),group(path('M-199 -104Q-28 299 199 -104Z','@i')+line('M-143 -63L0 -177L159 -62','@a',15),'transform="rotate(25)"'),2,'background:'+stage(3))
 trip(14,'Bath','A limestone crescent turns to gold.|Rain runs from arch to arch.|Each door becomes a private river.','Warm brass marks the first house.',rows(5,path('M-341 208V-75A62 63 0 0 1 -217 -75V208Z','@i'),148,0),dot(121,-113,119,'@a')+bars('@p',3),4,'background:@b')
 trip(15,'Venice','A striped pole splits the canal.|Our wake pulls the colours apart.|They meet again below a window.','The water makes its own mosaic.',wave('@b',-60,13),rows(6,path('M-52 -266L52 -222V-187L-52 -231Z','@a'),0,72),0,'border:9px double;border-radius:50%')
 trip(16,'Oslo','A skier jumps through clear air.|Two blades write a line of blue.|The crowd holds its breath.','The best view came from the lift.',path('M-400 -111Q87 121 410 106V324H-400Z','@b'),dot(-91,-122,48,'@i')+line('M-143 -108L-156 -21L8 34L-19 -103M-289 -12L102 119','@a',22),3,'background:@p;border-block:4px solid')
 trip(17,'Turin','A motor turns behind glass.|We watch a polished fan unfold.|The museum hums a racing tune.','The machine came from a rooftop track.',rings(14,'@i',4,22),ray(5,oval(-55,-116,71,145,'@a','@p',6))+dot(0,0,66,'@c'),4,'background:'+stage(9)+';border-radius:49%')
 trip(18,'Zurich','A clock starts the platform moving.|We find the last empty seat.|The city becomes a strip of red.','A single minute holds three departures.',bars('@a'),dot(0,0,213,'@p')+line('M0 -143V0L149 79','@i',19)+dot(0,0,29,'@a'),1,'background:@b','text-transform:uppercase')
 trip(19,'Lisbon','An empty tram climbs the hill.|A yellow square floats over us.|The street darkens into the river.','The cable casts a second horizon.',line('M-432 -99L401 -282M-384 291L397 148','@b',18)+dust(),group(rect(-186,-188,351,371,55,'@a')+rect(-133,-146,257,148,16,'@p')+dot(0,100,45,'@i'),'transform="rotate(-11)"'),0,'border-radius:0 0 50% 50%')
 trip(20,'Petra','A narrow path divides the rock.|Sandstone windows face the dawn.|We leave before the stone turns red.','The passage frames the facade.',path('M-421 -312H-61L-141 -97L-74 88L-181 341H-431ZM431 -314H180L127 -78L237 329H421Z','@b'),path('M-114 121V-22L37 -107L178 -22V121Z','@a')+rect(-26,10,79,111,7,'@i'),2,'background:'+stage(2))
 trip(21,'Nara','A deer steps out of the cedar grove.|It bows toward a paper bag.|The path fills with quiet company.','The first visitor arrived on four feet.',poles(11,'@b',81),oval(0,39,122,159,'@a')+line('M-66 -88L-177 -167V-231M99 -78L189 -191V-256','@i',16)+dot(0,121,31,'@i')+dot(-52,12,17)+dot(52,12,17),4,'background:@p;border-radius:50% 0 0 0')
 trip(22,'Svalbard','Our compass circles the north.|Ice locks the little ship in place.|We mark the day with a pencil dot.','A logbook keeps time in pale light.',rings(17,'@b',3,21)+line('M-411 0H419M0 -333V333'),path('M-151 201L-29 -31L164 -219L53 37Z','@a')+dot(0,0,37),0,'background:'+stage(4),'text-transform:uppercase')
 trip(23,'Azores','The blue road follows the lake.|Hydrangeas close behind us.|We carry petals all the way home.','Rain left a mark on the first sketch.',waves('@b')+sun('@a',211,-113,99),petal('@c',7)+dot(0,0,74,'@i'),3,'background:linear-gradient(23deg,@b,@p);border-radius:0 0 0 22rem')
 trip(24,'Macau','Lanterns sway above the crossing.|A thousand lights open at once.|Even the paving starts to glow.','A silk shade filters the city.',skyline('@b')+dust(51),line('M0 -315V-127M0 142V264','@i',21)+oval(0,0,182,206,'@a')+rows(6,oval(0,-148,111,47,'none','@p',6),0,59),2,'background:'+stage(1))
