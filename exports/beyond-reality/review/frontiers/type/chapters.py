from atlas import *
def chapter(n,name,copy,note,back,front,layout=0,drift='',sky='',style='',colors='',camera=''):
 dep,i,w=lookup(3,n)
 layouts=[('"title field" "copy field" "bar field"','41fr 59fr','auto 1fr auto'),('"field title" "field copy" "field bar"','56fr 44fr','1fr auto auto'),('"title title" "field field" "copy bar"','58fr 42fr','auto 1fr auto'),('"field title" "field copy" "field bar"','61fr 39fr','auto 1fr auto'),('"title copy" "field field" "bar bar"','47fr 53fr','auto 1fr auto')]
 ar,col,ro=layouts[layout]
 mobile=['"title" "field" "copy" "bar"','"field" "title" "copy" "bar"','"title" "copy" "field" "bar"'][n%3]
 height=['auto 1fr auto auto','1fr auto auto auto','auto auto 1fr auto'][n%3]
 script=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{ prefersReducedMotion }} from 'svelte/motion';
  const chapters={json.dumps(copy.split('|'),ensure_ascii=False)};
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  function turn(){{
    window.scrollTo({{top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'}});
  }}
</script>

<svelte:window bind:scrollY={{y}} bind:innerHeight={{height}}/>
<main>
  <article>
    <header><small>Chapter {n+1:02}</small><h1>{name}</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{back}</g>
        <g class="dolly"><g class="subject">{front}</g></g>
      </svg>
    </figure>
    <p aria-live="polite">{{notes?'{note}':chapters[page]}}</p>
    <footer>
      <output>0{{page+1}} / 03</output>
      <button aria-pressed={{notes}} onclick={{()=>notes=!notes}}>{{notes?'Story':'Note'}}</button>
      <button onclick={{()=>{{ notes=false;turn() }}}}>{{page===2?'Return ↑':'Next ↓'}}</button>
    </footer>
  </article>
</main>

<style>
{theme_for(w,18+n,colors)}
  main {{height:300dvh}}
  article {{position:sticky;top:0;box-sizing:border-box;height:100dvh;display:grid;overflow:clip;grid-template-areas:{mobile};grid-template-rows:{height};gap:2.4dvh 3vw;padding:4dvh 5vw}}
  header {{grid-area:title;align-self:center}}
  small,output {{font:600 clamp(.81rem,1.15vw,1.34rem) system-ui;text-transform:uppercase;letter-spacing:.13em}}
  h1 {{font-size:clamp(2.05rem,8.5vw,5.9rem);margin:.11em 0 0;line-height:.98;letter-spacing:-.04em}}
  p {{grid-area:copy;font-size:clamp(1.29rem,5.1vw,3.1rem);line-height:1.16;text-wrap:balance;margin:0;align-self:center}}
  footer {{grid-area:bar;display:flex;align-items:center;justify-content:space-between;gap:.3rem}}
  button {{min-width:30%;font-size:clamp(1rem,1.55vw,1.75rem);min-height:7dvh;padding:.2em}}
  button[aria-pressed=true]{{background:@i;color:@p}}
  figure {{grid-area:field;position:relative;min-height:0;margin:0;overflow:hidden;background:{sky or stage(n+2)}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  @media(min-width:980px) {{
    article {{grid-template-areas:{ar};grid-template-columns:{col};grid-template-rows:{ro};padding:5dvh 4vw;gap:3dvh 4vw}}
    h1 {{font-size:min({min(5.8,45/max(map(len,name.split()))):.2f}vw,10dvh)}}
    p {{font-size:min(2.9vw,5dvh)}}{['','header{text-align:right}','p{font-size:min(2.3vw,4dvh)}','p{font-style:italic}','footer{justify-self:center;width:60vw}'][layout]}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .subject {{animation:rise {2.63+n%6*.34:.2f}s ease-in-out alternate infinite}}
    @keyframes rise {{to{{transform:{drift or pair(n)}}}}}
    @supports (animation-timeline:scroll()) {{
      .dolly,.terrain {{animation:focus linear both;animation-timeline:scroll(root block)}}
      .terrain {{animation-name:track}}
      @keyframes focus {{50%{{transform:{camera or pair(n+3)}}}to{{transform:scale(1.58) rotate(-13deg)}}}}
      @keyframes track {{50%{{transform:translateX(-17%) scale(1.19)}}to{{transform:scale(2);opacity:.31}}}}
    }}
  }}
  {style}
</style>"""
 saveScene(dep,i,w,name,f'Create a visual short story about {name}. {copy.split("|")[0]} Build a three-chapter CSS scroll timeline, an annotation toggle and forward control.',f'Float the main motif toward {drift or pair(n)} and let scroll magnify it 1.58× while the backdrop dissolves. Use a stacked 390×844 story frame and 1440×900 magazine grid. Disable movement for reduced motion. Window bindings detach when removed.',script)
def ferry(c='@a'):return path('M-161 36H165L111 99H-101Z',c,'@p',5)+path('M-117 23L0 -156V23ZM16 -114L110 23H16Z','@i','@p',3)
def gate(c='@i'):return path('M-96 153V-68A96 96 0 0 1 96 -68V153Z',c)+dot(53,14,12,'@p')
def lantern():return rect(-77,-121,154,237,73,'@a','@i',5)+rows(2,rect(-42,-131,84,33,5,'@i'),0,233)+line('M0 -117V-382','@i',8)
def boat(c):return rect(-106,-104,213,222,13,c,'@i',5)+dot(0,0,60,'@p')
chapter(0,'Midnight Watch','An orange light shivers across the inlet.|A keeper leans out to hear the tide.|By sunrise, the answering lamp is dark.','The lighthouse keeps its own time.',skyline('@b')+wave('@p',133,5),lantern(),0,'rotate(17deg)','radial-gradient(ellipse,@b,transparent 68%)')
chapter(1,'Ice Shelf','A frozen coastline starts to sing.|A crack travels as far as the eye can see.|New water carries the sound away.','Pressure turns small cracks into long notes.',wave('@b',-135,12),path('M-185 0L-44 -183L146 -68L167 14L22 153Z','@a','@i',7)+path('M-185 0L-39 11L146 -68L22 153Z','@i'),3)
chapter(2,'Final Lap','One kilometre of empty track remains.|The rider leans into the final curve.|The stopwatch catches up at dusk.','The loop closes just beyond the line.',rows(7,rect(-317,-222,626,433,202,'none','@b',6),0,19),rows(2,dot(-114,19,85,'@a','@i',13),228,0)+line('M-111 19L-38 -99L39 23H-111M39 23L94 -52L132 47','@i',12),2,'translate(92px,-11px)','@p')
chapter(3,'Side B','A box of tapes arrives without a name.|The second side holds a conversation.|You recognise your childhood kitchen.','Each tape holds one whole afternoon.',poles(13,'@b',86),rect(-191,-110,382,222,19,'@a','@p',8)+rows(2,dot(-95,-11,51,'@i')+dot(-95,-11,28,'@p'),190,0),1,'rotate(-12deg)','@p')
chapter(4,'Clay Memory','Wet clay keeps the curve of a thumb.|A warm kiln fixes every ridge.|Years later, a stranger finds a perfect fit.','The clay carries a record of touch.',rows(16,oval(0,-102,246,127,'none','@b',3),0,16),path('M-87 -157H83Q131 -126 70 -86Q204 23 71 161H-77Q-208 21 -79 -84Q-141 -139 -87 -157Z','@a')+oval(-2,-149,89,19,'@i'),4)
chapter(5,'Probe Seven','A signal reaches the edge of the solar wind.|The last photograph shows an empty frame.|A pinprick of light comes into focus.','The dot marks a place once called home.',dust()+halo(8,224,'@b',3),rows(2,rect(-204,-52,132,104,8,'@i'),280,0)+rect(-56,-89,112,178,5,'@a'),0,'rotate(21deg)')
chapter(6,'First Orchard','The first seed falls in a ruined square.|Rain fills the old paving joints.|Fruit appears on every street.','The orchard grows through the cracks.',poles(12,'@b',84)+waves('@a'),rect(-11,32,22,176,2,'@p')+dot(0,-49,143,'@i')+rows(3,dot(-93,-33,25,'@a'),94,0),1)
chapter(7,'Salt Bird','A folded bird slips into the surf.|Its wings draw dark veins of salt.|The next wave returns a blank sheet.','Tides wash out all but the creases.',wave('@b',117,7)+sun('@a',89,-105,112),path('M-189 -141L17 0L192 -108L103 37L-9 142Z','@i')+path('M-189 -141L17 0L-9 142Z','@c'),3,'translate(-38px,-57px)','@p','figure{border-radius:40% 40% 0 0}')
chapter(8,'Vault Room','A stone arch rises below the old arcade.|The door opens for a single day.|An entire summer escapes into the city.','The foundations predate the market.',loop(11,'<rect x={-115-j*26} y={-172-j*19} width={230+j*52} height={347+j*38} rx="104" fill="none" stroke="@b" stroke-width="9"/>'),gate('@a'),2,'scaleX(.54)')
chapter(9,'Soft Nova','A new star appears during the rehearsal.|A violinist plays one long note.|The last sound fades with the light.','The conductor counts in pulses of blue.',dust(141)+rings(11,'@b',2,24),rose(13,'@a')+dot(0,0,65,'@i'),4,'rotate(38deg)')
chapter(10,'Pull Cord','A lever sticks at the end of the shift.|The factory floor falls silent.|Through the roof, someone hears a wren.','The lever controls the whole floor.',bars('@b'),line('M0 -348V66','@i',19)+dot(0,71,107,'@a','@i',13),1,'translateY(102px)','@p')
chapter(11,'Cold Bloom','A flower opens on a sheet of metal.|Dawn melts the edges of its petals.|Water runs into the letterbox.','A window makes its own garden.',rings(22,'@b',3),petal('@a',8)+dot(0,0,71,'@c'),0,'rotate(24deg)','radial-gradient(ellipse,@b,transparent 58%)')
chapter(12,'Port Order','The first container leaves the ship.|Two crews trade places in the rain.|The last crate arrives with no address.','The manifest ends at number 42.',skyline('@b'),rect(-179,-107,359,214,7,'@a','@i',10)+word('42',3,65,164,246,'@i','@a',2),3,'translate(31px,-49px)','linear-gradient(0deg,@b 36%,transparent 36%)')
chapter(13,'Sunday Train','The station opens one morning a week.|A steam engine arrives from the hills.|Every seat holds a bunch of flowers.','The florist owns the branch line.',mountain()+dust(54,'@c'),rect(-125,-99,251,201,29,'@i')+rows(2,dot(-57,86,48,'@p','@a',8),114,0)+rect(-88,-67,176,79,5,'@a'),1,'translateX(-62px)')
chapter(14,'Blue Witness','A cat waits in a late cinema.|The screen flickers back to life.|On the screen another cat is waiting.','The projection booth has been empty for years.',rows(14,rect(-352,-278,31,612,5,'@b'),54,0),path('M-163 -141L-22 -49L153 -131L179 22Q12 221 -167 34Z','@p','@i',7)+rows(2,oval(-81,3,29,44,'@a'),162,0),4,'scale(1.21)')
chapter(15,'Sky Clock','A clock face hangs above the runway.|Every aircraft sets its own minute.|The last pilot stops the hands.','Each landing adds a minute to the day.',ray(47,rect(-4,-245,8,66,2,'@b')),line('M-76 -92L0 0L114 -109','@i',19)+dot(0,0,34,'@a'),3,'rotate(72deg)','radial-gradient(circle,@b,transparent 54%)')
chapter(16,'Autumn Boat','A boat returns with a cargo of leaves.|The leaves turn the river gold.|A child saves one inside a book.','These trees only grow upstream.',wave('@b',54,9)+sun('@a',-98,-115,121),ferry('@i'),2,'rotate(-16deg)','linear-gradient(to top,@b,transparent 36%)')
chapter(17,'Copper Sky','Dust rises above the copper mine.|The ore train stops at an empty town.|An old sign points to a vanished lake.','The lake survives as a name.',mountain('@i'),line('M0 -132V256','@p',19)+path('M-152 -109H54V-155L179 -29L61 76V24H-152Z','@a','@p',6),0,'rotate(-9deg)')
chapter(18,'Silk House','A caterpillar disappears inside silk.|Fourteen nights pass on the same branch.|Morning unfolds a pair of wings.','A thread ties this house to a single leaf.',dust(53,'@b')+line('M-511 229Q-37 -51 517 184','@b',37),rows(2,oval(-86,-8,79,139,'@a','@i',6)+dot(-84,-37,34,'@i'),172,0)+oval(0,0,23,141,'@i'),1,'scaleX(.56)')
chapter(19,'Neon Rain','Pink lights flicker on in the rain.|A puddle doubles the size of the city.|One taxi crosses both bridges at once.','The streets shimmer until the sun returns.',skyline('@b')+wave('@a',32,7),rows(5,rect(-121,-177,28,354,14,'@c'),57,0),4,'skewX(-22deg)')
chapter(20,'Bitter Orange','A single orange rolls down the aisle.|It stops at a pair of empty shoes.|The orchestra plays on in the dark.','This is the last night of the season.',poles(18,'@b',53),dot(0,28,132,'@a')+path('M6 -76Q11 -196 149 -163Q82 -75 6 -76','@i'),3,'translateX(-87px) rotate(-24deg)','@p')
chapter(21,'Third Bell','A bell rings inside an empty gallery.|Two tones merge in the high ceiling.|The third finds a crack in the roof.','The room is part of the instrument.',rows(6,rect(-322,-241,103,474,48,'none','@b',5),114,0),dot(0,88,59,'@i')+path('M-152 78Q-108 35 -109 -52A113 113 0 0 1 115 -52Q118 29 167 78Z','@a'),1,'rotate(23deg)')
chapter(22,'Speed Trap','A sprinter runs on a circular track.|The numbers on the clock turn red.|One second arrives before the runner.','The final lap is only a rumour.',rings(12,'@i',13,24),dot(0,0,137,'@b')+word('01',0,50,151,219,'@i','@b'),0,'translateX(81px)','@a')
chapter(23,'Flat Pack','A letter comes with instructions.|The page folds into a small table.|Dinner is served for one.','The return address is a furniture shop.',bars('@a'),path('M-169 -39L27 -122L178 -28L-23 63Z','@c','@p',7)+path('M-169 -39L-23 63V152L-169 66Z','@i'),2,'rotate(-14deg)','@b')
chapter(24,'Bright Well','A well reflects a bright winter planet.|Water rises to the edge of the wall.|The stars spill over the side.','A little sky escapes each night.',dust(114,'@c')+wave('@b',118,9),dot(0,0,125,'@a')+oval(0,0,213,39,'none','@i',9),3,'rotate(-23deg)','linear-gradient(36deg,@b,transparent 56%)')

