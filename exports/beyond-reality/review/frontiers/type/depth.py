from travel import *
def canopy(c='@i'):
 return rows(13,path('M-461 283L-372 -117L-311 289Z',c),69,0)
def cliffs(c='@i'):
 return path('M-479 -348L-279 -337L-298 -114L-261 36L-183 224L195 243L269 182L249 -44L311 -328H464V356H-478Z',c)
def hills(c='@b'):
 return path('M-456 36Q-283 -222 -141 -63T137 11Q228 -85 453 67L473 336H-465Z',c)
def stream(c='@p'):
 return path('M-35 -62C368 67 -409 102 -266 378H53C-237 94 342 98 -35 -62Z',c)
def bank(c='@i'):
 return path('M-467 74L-296 138L-152 240L61 182L214 267L430 88V338H-464Z',c)
def arches(c='@i'):return rows(4,path('M-409 263V-59H-189V264H-221V67A78 75 0 0 0 -378 67V264Z',c),210,0)
def cloud(c,x,y,f=1):
 return group(path('M-139 11Q-139 -23 -74 -25Q-12 -131 42 -31Q87 -51 111 -21Q153 -22 161 11Z',c),f'transform="translate({x} {y}) scale({f})"')
def valley(n,title,text,note,horizon,life,border,position,ground,style='',view='-408 -300 816 600',tint=''):
 dep,i,w=lookup(11,n)
 s,p,k,libs=writing(text,note,w,1)
 s=s.replace('smoothWheel:true','smoothWheel:true,respectReducedMotion:true')
 s=s.replace('if(prefersReducedMotion.current) return;','if(prefersReducedMotion.current) return;')
 mobile=['"mast" "land" "words" "step"','"words" "land" "mast" "step"','"land" "mast" "words" "step"'][n%3]
 rows=['auto 1fr auto auto','auto 1fr auto auto','1fr auto auto auto'][n%3]
 grid,cols,row=[
 ('"mast step" "land land" "words words"','64fr 36fr','auto 1fr auto'),
 ('"land mast" "land words" "land step"','59fr 41fr','1fr auto auto'),
 ('"words step" "land land" "mast mast"','59fr 41fr','auto 1fr auto'),
 ('"mast land" "words land" "step land"','42fr 58fr','auto 1fr auto'),
 ('"land land" "mast words" "mast step"','51fr 49fr','1fr auto auto'),
 ('"mast words" "land land" "step step"','48fr 52fr','auto 1fr auto')][position]
 wide=position in(0,2,4,5)
 heading=min(7,round([58,35,85,35,44,42][position]/max(map(len,title.split()))*1.34,2))
 src=f"""{s}
  <article>
    <h1>{title}</h1>
    <figure>
      <svg viewBox="{view}" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky">{horizon}</g>
        <g class="distant"><g class="life">{life}</g></g>
        <g class="bank">{border}</g>
      </svg>
    </figure>
    {p}
    {k}
  </article>
</main>

<style>
{theme_for(w,n*3+1,tint)}
{navcss}
  article {{box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:{mobile};grid-template-rows:{rows};padding:4dvh 5vw;gap:2.6dvh 3vw}}
  h1 {{grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}}
  figure {{grid-area:land;margin:0;position:relative;overflow:hidden;background:{ground}}}
  svg {{position:absolute;inset:0;width:100%;height:100%}}
  p {{grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}}
  footer {{grid-area:step;align-self:center}}
  @media(min-width:960px) {{
    article {{grid-template-areas:{grid};grid-template-columns:{cols};grid-template-rows:{row};padding:4dvh 4vw;gap:3dvh 4vw}}
    h1 {{font-size:min({heading}vw,{10 if wide else 15}dvh)}}
    p {{font-size:min({2.58 if wide else 3.38}vw,5.4dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .life {{animation:glide {3.02+n%6*.75:.2f}s ease-in-out infinite alternate}}
    @keyframes glide {{to{{transform:{pair(n+1)}}}}}
    @supports(animation-timeline:scroll()) {{
      .sky,.bank,.distant {{animation:advance linear both;animation-timeline:scroll(root block)}}
      .bank {{animation-name:rush}}
      .distant {{animation-name:veer}}
      @keyframes advance {{to{{transform:scale(1.54) translateX({n%7*4-12}%)}}}}
      @keyframes rush {{to{{transform:scale({2.8+n%3*.6:.1f}) translateY(16%)}}}}
      @keyframes veer {{50%{{transform:{pair(n+3)} scale(1.33)}}to{{transform:{pair(n+8)} scale(2.19)}}}}
    }}
  }}
  {style}
</style>"""
 saveScene(dep,i,w,title,f'Direct a three-depth landscape journey called {title}. Let Lenis drive the scroll and use native timelines to move through the scenery. {note} Include a short reading note and a way to advance without scrolling.',f'Layer the horizon behind a drifting subject and foreground silhouette. A .135 wheel lerp smooths input, foreground zoom outpaces the sky and the portrait cut at 390×844 widens at 1440×900. Destroy the Lenis instance with its host.',src,libs)
valley(0,'Sector Ice','Radio noise fills the pass.|We send a pulse into the ice.|A second ridge answers.','The echo maps an unseen slope.',dust(72)+mountain('@b'),rings(7,'@a',6,28)+line('M-207 0H216M0 -213V206','@i',3),bank(),3,'linear-gradient(@p,@b)','h1{text-transform:uppercase}figure{outline:1px solid}')
valley(1,'Magenta Dunes','The first dune shines like glass.|A pink sun rolls down its face.|A second sun climbs into view.','Two layers of dust double the sun.',sun('@b',141,-182,168)+hills('@a'),sun('@c',-142,-82,124),waves('@b')+translate(waves('@i'),57,98),0,'linear-gradient(@p,@c)','figure{border-radius:11rem 0 0 0}')
valley(2,'Via Alta','The old road climbs on arches.|A little carriage casts a long shadow.|The valley opens below.','A viaduct carries the upper road.',mountain('@b')+arches(),rect(-163,-163,192,103,18,'@a')+rect(-128,-143,113,48,0,'@c'),bank('@b'),4,'@p','figure{border-block:4px solid @a}')
valley(3,'Snow Court','Fresh snow hushes the path.|A paper lantern turns above us.|A moss garden waits at the gate.','The lantern is suspended by one thread.',sun('@a',-163,-64,112)+mountain('@b'),line('M113 -311V-126','@i',9)+oval(113,-51,72,114,'@c','@i',8),poles(4,'@i',280)+waves('@p'),1,'linear-gradient(@p,@c)','figure{border-radius:50% 50% 0 0}h1{font-style:italic}')
valley(4,'River Fern','We follow a twist of blue.|Two dragonflies cross the current.|The banks close behind us.','The water cuts a double bend.',hills('@a')+stream('@b'),translate(ray(4,oval(0,-64,23,69,'@c','@i',3)),29,-32),translate(petal('@i',7),-298,237)+translate(petal('@b',10),366,207),2,'linear-gradient(68deg,@b,@p)')
valley(5,'Port Lights','The ferry slips into a black bay.|Three lights sway above the deck.|A dark shore rises in silence.','The lights are painted on silk.',dust(85)+skyline('@b')+waves('@i'),rows(3,dot(-192,-104,39,'@a')+line('M-192 -67V69','@a',4),174,0),translate(wave('@p',149,6),66,7),3,'radial-gradient(@b,@p 68%)','h1{font-style:italic}figure{border-radius:50% 0}')
valley(6,'High Speed','The train leaps out of a tunnel.|Rails flash like white teeth.|The endpoint is a dot of red.','The rails meet at the vanishing point.',ray(27,path('M-22 -475H12L0 -51Z','@b')),dot(0,0,98,'@a')+word('!',0,51,157,67),path('M-319 316L-63 79H-23L-147 321ZM312 312L65 79H28L134 312Z','@i'),5,'@p','h1{text-transform:uppercase}figure{rotate:-4deg}')
valley(7,'Lost Cloister','A fountain runs in an empty court.|A marble bird leans over the water.|Its reflection takes flight.','The court was built around the spring.',arches('@b')+rect(-109,36,219,256,0,'@a'),path('M-166 -161L16 -64L143 -147L22 33Z','@i')+dot(112,-107,34,'@i'),wave('@p',129,7),1,'linear-gradient(@c,@b)','figure{border:5px double @a}')
valley(8,'Open Road','A sign announces the coast.|We turn before the tunnel.|The horizon changes colour.','The road ends just before the beach.',mountain('@b')+path('M-52 -12L-307 310H91L19 -12Z','@i'),line('M201 185V-87','@i',18)+rect(81,-152,246,101,0,'@a')+word('SEA',202,-69,78,189),bank('@a'),0,'@p','h1{text-transform:uppercase}')
valley(9,'Salt Mirror','Wind writes on the flats.|A silver disc appears below the horizon.|We stand between two skies.','The shallow pool reflects the sun.',sun('@a',121,-137,145)+rect(-440,-8,886,332,0,'@b'),oval(116,97,154,94,'@c')+rows(6,line('M-294 28H348','@i',5),0,26),path('M-439 101L-141 296L422 194V319H-439Z','@p'),4,'linear-gradient(@b,@p)','figure{border-radius:16rem 16rem 0 0}')
valley(10,'Orchid Pass','Red petals point toward the ridge.|A bee lifts off a heavy lip.|Mist closes around us.','The pass blooms one week each spring.',hills('@b')+cloud('@c',-169,-133),petal('@a',6)+dot(0,0,87,'@c'),bank('@i'),3,'linear-gradient(145deg,@p,@b)','figure{clip-path:ellipse(50% 50%)}')
valley(11,'Blue Springs','A blue pool gathers in a hollow.|Bubbles magnify the stones.|A prism breaks at the surface.','The stones bend the reflected sky.',mountain('@a')+waves('@b'),rows(4,dot(-195,-23,84,'none','@c',12),129,-23),wave('@i',151,5),2,'linear-gradient(@p,@b,@a)','figure{border-radius:0 0 7rem 7rem}')
valley(12,'Red Quarry','Fresh cuts run along a wall.|A brass lift descends beneath us.|We catch the scent of wet stone.','Each layer records an earlier sea.',poles(17,'@b',62)+mountain('@i'),line('M-43 -341V-61M74 -341V-61','@i',8)+rect(-97,-83,219,177,4,'@a')+rows(3,rect(-73,-51,36,73,1,'@p'),69,0),bank('@p'),1,'@p','figure{border-right:2rem solid @a}')
valley(13,'Early Plum','A plum tree holds the last snow.|One branch gives up its burden.|Petals brighten the temple path.','A branch is drawn with one wet line.',sun('@a',-163,-111,116)+line('M-387 224Q-46 -91 131 -82L374 -198','@i',21),translate(ray(5,oval(0,-62,52,64,'@c','@b',6)),81,-83),waves('@b')+translate(waves('@p'),31,67),0,'@p','h1{font-style:italic}')
valley(14,'Echo Point','The station sends a bearing.|A bright cursor follows the ridge.|We reach the transmitter at noon.','The instrument scans from west to east.',rows(8,line('M-427 64L-317 -91L-203 12L-67 -77L90 14L209 -161L421 -30','@b',6),0,31),dot(198,-137,72,'none','@a',9)+line('M199 -323V247M-426 -137H437','@i',4),bank(),5,stage(4),'h1{text-transform:uppercase}')
valley(15,'Skate Bowl','The concrete dips underfoot.|A wheel traces the lip.|We drop into open air.','Four ramps meet below the camera.',rows(6,line('M-408 -114Q0 324 409 -114','@b',29),0,58),dot(-95,-82,131,'@a')+dot(-95,-82,57,'@i'),path('M-410 231L410 31V315H-413Z','@i'),4,'@p','h1{text-transform:uppercase}figure{rotate:3deg}')
valley(16,'Gallery Hill','A stair rises through a garden.|A bust leans out of the shade.|The view restores its missing gaze.','The stair was built for the sculpture.',hills()+rows(9,rect(-238,-23,419,24,1,'@c'),0,44),oval(0,-141,93,126,'@a')+rect(-123,-61,229,55,0,'@i'),cliffs('@b'),1,'@p','figure{border-radius:50% 50% 0 0}')
valley(17,'Hill Climb','A red flag leads the cyclists.|The leaders crest the rise.|A new line forms below.','The flag marks the last bend.',path('M-429 159L420 -136V325H-435Z','@b')+line('M202 0V-242','@i',12)+path('M208 -238H354L209 -117Z','@a'),dot(-131,-39,74,'none','@i',14)+dot(52,-87,74,'none','@i',14)+line('M-131 -39L-91 -149L52 -87Z','@a',13),bank('@p'),2,'@p','h1{text-transform:uppercase}figure{border-bottom:.7rem solid}')
valley(18,'Sky Hook','A steel hook rises above the city.|Clouds slide across the glass.|The last beam finds its home.','The tower bends in the wind.',skyline('@b')+cloud('@c',185,-184),line('M-31 -341V-32Q-88 136 132 -48','@i',34)+rect(-287,13,582,67,22,'@a'),bank('@i'),3,'linear-gradient(135deg,@b,@p,@c)','figure{clip-path:polygon(12% 0,100% 0,89% 100%,0 100%)}')
valley(19,'Silent Pines','A light slides between the trunks.|Snow fills an animal track.|The forest goes quiet again.','The light is a late winter moon.',dust(145)+hills('@b'),dot(93,-121,139,'@a'),canopy('@i'),1,'linear-gradient(@p,@b)','h1{font-style:italic}figure{border-radius:0 12rem}')
valley(20,'Bloom Road','A lane unwinds below the orchard.|A single apple drops.|Its seeds roll into a ditch.','A low wall keeps the fruit in place.',hills('@b')+stream('@i'),dot(23,-69,113,'@a')+oval(81,-191,62,30,'@i'),rows(6,rect(-408,142,128,142,62,'@p'),145,0),4,'@c','figure{border-radius:6rem 0}')
valley(21,'Prism Bay','We drift into a violet inlet.|A sail divides the sky.|The wake turns green.','Two pigments meet in the water.',sun('@a',-119,-124,163)+waves('@b'),path('M-51 -255V66H173ZM-76 -171V66H-197Z','@c')+path('M-248 81H239L139 163H-158Z','@i'),wave('@a',199,4),0,'linear-gradient(18deg,@p,@b,@p)')
valley(22,'South Gate','Two walls carry the weight of a city.|The outer door swings inward.|A second shadow crosses the road.','The gate is a hinge in the city wall.',skyline('@b')+path('M-117 254V-104A117 117 0 0 1 117 -104V254Z','@p'),path('M-117 191V-118L37 -64V227Z','@a'),cliffs('@i'),5,'@p','figure{border-bottom:1rem solid @a}')
valley(23,'Star Train','A train leaves the orbital loop.|We watch the planet shrink.|The next stop appears on radar.','The carriage follows the outer rail.',dust(137)+dot(61,-33,201,'@b')+halo(2,351,'@i',6),rect(-273,-102,249,79,41,'@a')+rows(5,dot(-227,-62,14,'@p'),41,0),translate(rings(4,'@i',13,42),309,278),3,'radial-gradient(@b,@p 66%)','svg{rotate:-16deg}h1{text-transform:uppercase}')
valley(24,'Sunken Path','The trail slips into a hollow.|Steam escapes a warm stone.|Morning lifts the cover of fog.','A cedar branch marks the fork.',hills('@b')+stream('@c'),oval(-108,2,117,64,'@i')+rows(3,line('M-79 -49Q-172 -112 -114 -211','@a',9),36,0),bank('@a'),2,'linear-gradient(@p,@c)','h1{font-style:italic}')
