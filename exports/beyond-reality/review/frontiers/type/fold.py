from depth import *
def cut(n,title,tag,outer,fold,opening,material,moving,front,shape,layout,paper='',css='',colors=''):
 dep,i,w=lookup(12,n)
 fid=idcode(12,n)
 fold=group(fold,'class="ridge"')
 plate=group(material,'class="depth"')
 shapeLayer=group(outer,'class="paper"')
 if dep==1:
    front=group(front,'class="word"')
    genre='kinetic lettering'
    mot='.word {animation:leaf 3.71s ease-in-out infinite alternate;animation-delay:-1.6s}'
 else:
    genre='vector relief'
    mot=''
 grid,columns,rows=[
 ('"panel title" "panel text" "panel key"','65fr 35fr','1fr auto auto'),
 ('"title panel" "text panel" "key panel"','37fr 63fr','auto 1fr auto'),
 ('"title text" "panel panel" "panel panel" "key key"','54fr 46fr','auto 1fr 1fr auto'),
 ('"panel panel" "title text" "title key"','49fr 51fr','1fr auto auto'),
 ('"title key" "panel panel" "text text"','63fr 37fr','auto 1fr auto'),
 ('"panel title" "panel text" "key text"','54fr 46fr','auto 1fr auto')][layout]
 tiny,r=[('"title" "panel" "text" "key"','auto 1fr auto auto'),('"panel" "title" "text" "key"','1fr auto auto auto'),('"title" "text" "panel" "key"','auto auto 1fr auto')][n%3]
 paper=paper or stage(4)
 src=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let apart=$state(false);
</script>
<main class={{{{apart}}}}>
  <h1>{title}</h1>
  <figure>
    <svg role="img" aria-label="{tag}" viewBox="-360 -302 720 604">
      <defs>
        <mask id="{fid}" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {opening}
        </mask>
      </defs>
      {plate}
      <g class="flutter">{moving}</g>
      <g class="cut">
        <g mask="url(#{fid})">{shapeLayer}</g>
      </g>
      {fold}
      {front}
    </svg>
  </figure>
  <p>{tag}</p>
  <button aria-pressed={{apart}} onclick={{()=>apart=!apart}}>{{apart?'Close layers':'Explode layers'}}</button>
</main>
<style>
{theme_for(w,n*7+3,colors)}
  main {{display:grid;grid-template-areas:{tiny};grid-template-rows:{r};padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}}
  h1 {{grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}}
  figure {{position:relative;grid-area:panel;overflow:hidden;margin:0;background:{paper};{shape}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  .cut,.ridge {{filter:drop-shadow({6+n%8}px {10+n%7}px 7px color-mix(in oklch,@i 31%,transparent))}}
  p {{grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}}
  button {{grid-area:key;min-height:7dvh;align-self:center}}
  .apart .cut {{transform:translate({62-n*4}px,72px) rotate({(n%5-2)*11}deg)}}
  .apart .ridge {{transform:translate(-53px,-91px) rotate({14-n*2}deg)}}
  .apart button {{background:@i;color:@p}}
  @media(min-width:950px) {{
    main {{grid-template-areas:{grid};grid-template-columns:{columns};grid-template-rows:{rows};gap:3dvh 4vw;padding:5dvh 4vw}}
    h1 {{font-size:min({[5.4,5.9,6.1,6.8,7,6.3][layout]}vw,11dvh)}}
    p {{font-size:min({[2.7,2.7,2.22,2.28,2.37,3.37][layout]}vw,5.7dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .flutter {{animation:leaf {3.15+n%6*.6:.2f}s cubic-bezier(.3,.64,.42,1) infinite alternate}}
    {mot}
    .cut,.ridge {{transition:transform .9s cubic-bezier(.18,.83,.18,1)}}
    @keyframes leaf {{to{{transform:{pair(n)}}}}}
    .depth {{animation:bed {4+n%4*.7:.2f}s ease-in-out infinite alternate}}
    @keyframes bed {{to{{transform:scale(1.12) rotate({-7+n%5*4}deg)}}}}
  }}
  {css}
</style>"""
 saveScene(dep,i,w,title,f'Craft a layered paper {genre} titled {title}. {tag} Cut a physical opening with an SVG mask and let the viewer separate the sheets.',f'Use a luminance aperture and soft offset shadow to lift the top sheet. A cubic-bezier(.3,.64,.42,1) shift {pair(n)} behind the gap supplies depth. Keep the stack centered for 390×844 and 1440×900 and offer direct control with reduced motion.',src)
def sheet(c='@a'):return rect(-321,-251,642,502,8,c)
def orb(r=204):return dot(0,0,r,'black')
def arch(c='black'):return path('M-163 198V-28A163 164 0 0 1 163 -28V198Z',c)
def textcut(s,L,H,y=75,a=0):return word(s,0,y,H,L,'black','none',0,a)
def petals(k,c):return ray(k,oval(0,-114,37,99,c))
cut(0,'Small Court','Light passes through a brass arch.',sheet('@b'),rect(-228,161,465,47,2,'@i'),arch(),sheet('@p')+arches('@i'),sun('@a',37,-71,104),line('M-100 254V197H116V254','@p',12),'border-radius:50% 50% 0 0',0)
cut(1,'Wonder Disc','Two prisms share a rainbow.',dot(0,0,251,'@a'),path('M-136 -19L91 -178L116 146Z','@c'),burst(0,0,225,119,9,'black'),bundle('@b'),rings(12,'@i',11,18),dot(41,19,44,'@b'),'border-radius:50%',2,'linear-gradient(147deg,@p,@c,@b)')
cut(2,'Tea Shade','A folded fan opens on the garden.',path('M-282 137Q0 -442 282 137Z','@i'),path('M-268 142L0 263L259 142Z','@b'),dot(0,17,114,'black'),sun('@p',0,17,114),sun('@a',44,44,81),line('M-202 146H212','@c',6),'border-bottom:3px double',1,stage(9),'h1{font-style:italic}')
cut(3,'Rose Cut','Petals turn inside a green collar.',dot(0,0,257,'@b'),petals(5,'@a'),petals(8,'black'),dot(0,0,240,'@c'),shine('@i'),dot(0,0,57,'@p'),'border-radius:55% 0',3,stage(2))
cut(4,'North View','The instrument sees an approaching ridge.',rect(-321,-228,642,461,49,'@i'),rows(4,dot(-171,204,11,'@a'),42,0),rect(-252,-167,507,319,139,'black'),sheet('@p')+mountain('@b'),rings(6,'@a',4,31),line('M-139 0H143M0 -91V87','@p',7),'outline:1px solid',4,stage(4),'h1{text-transform:uppercase}')
cut(5,'White Crane','A wing rises through a paper sky.',dot(0,0,262,'@c'),path('M-301 83L167 199L31 44Z','@b'),path('M-216 -102L201 -159L94 79L-177 128Z','black'),mountain('@i'),dot(-81,-43,99,'@a'),path('M0 92L-145 -199L169 123Z','@p','@i',4),'border-radius:0 0 50% 0',5,'linear-gradient(@b,@p)')
cut(6,'Halo Tape','A sliver of iridescent film threads the cuts.',sheet('@i'),bundle('@c'),rows(5,rect(-266,-212,78,428,38,'black'),113,0),sheet('@b'),dot(0,0,238,'@a'),dot(209,-138,72,'@p'),'rotate:-6deg',2,'linear-gradient(56deg,@a,@b,@c)')
cut(7,'Relay Box','The signal travels through a bank of holes.',sheet('@b'),rect(-259,81,515,102,19,'@i'),rows(6,dot(-217,-76,35,'black'),89,0),bars('@i'),rect(-326,-177,327,254,7,'@a'),word('07',0,162,91,201,'@a'),'outline:2px solid @b',0,stage(7))
cut(8,'Rain Fold','Rain finds a channel through the stone.',path('M-292 -237H290L194 257H-112Z','@b'),path('M-292 -237L-111 254L-217 -11Z','@i'),path('M-164 -179H119L16 193Z','black'),wave('@p',-226,15),rows(7,line('M-171 -253L-261 279','@a',16),63,0),dot(154,138,59,'@c'),'border-radius:0 50% 0 0',3,'@p')
cut(9,'Shell Garden','A shell opens onto a hidden tide.',burst(0,0,273,237,21,'@c'),ray(9,rect(-11,-271,23,111,9,'@b')),orb(165),sheet('@p')+waves('@b'),wave('@a',-104,11),dot(-56,85,73,'@i'),'border-radius:50%',1,stage(8))
cut(10,'Honey Maze','Bees pass between six golden rooms.',burst(0,0,272,235,6,'@a'),ray(6,dot(0,-231,26,'@b')),ray(6,dot(0,-135,57,'black')),rings(11,'@b',12),petals(5,'@c'),dot(0,0,61,'@i'),'border-bottom:2rem solid @b',4,stage(1))
cut(11,'Bamboo Door','A narrow opening frames the moon.',sheet('@p'),rows(5,rect(-276,-256,21,506,0,'@i'),124,0),rect(-215,-186,439,361,0,'black'),mountain('@b'),sun('@a',63,-24,127),line('M-324 203H321','@i',27),'outline:2px solid;outline-offset:-1rem',5,'@b')
cut(12,'Lunar Dust','Stardust gathers in the open orbit.',dot(0,0,252,'@a'),oval(0,0,329,81,'none','@c',24),dot(37,-74,164,'black'),dust(161)+dot(12,62,182,'@b'),halo(9,168,'@c',6),dot(219,89,34,'@i'),'border-radius:5rem 0',0,stage(9),'svg{rotate:18deg}')
cut(13,'Stone Loop','An arch returns in its own shadow.',sheet('@i'),arches('@b'),arch(),sheet('@a'),halo(8,192,'@p',12),rect(-323,249,651,17,1,'@c'),'border-radius:0 45%',2,stage(2))
cut(14,'Pilot Lamp','A rotating lamp sends a bearing.',ray(3,rect(-82,-269,165,228,32,'@b')),dot(0,0,81,'@i'),ray(3,dot(0,-161,56,'black')),rings(11,'@a',3,23),ray(5,path('M0 0L-51 -235H59Z','@a')),word('N',0,32,94,69,'@p'),'border:2px solid @b',1,stage(4))
cut(15,'River Bowl','The current bends inside a shallow cup.',path('M-327 -124Q0 498 327 -124Z','@i'),oval(0,-124,327,61,'@b'),dot(0,44,95,'black'),bundle('@b'),wave('@a',-94,12),oval(0,195,131,29,'@a'),'border-block:3px double @i',4,'@p')
cut(16,'Lantern Hall','Rows of light descend a folded stair.',rect(-299,-247,598,489,15,'@i'),rows(7,rect(-238,-137,161,29,0,'@b'),49,42),rows(7,dot(-194,-188,24,'black'),51,42),sheet('@p'),dot(0,0,172,'@a'),line('M-249 207H253','@a',11),'rotate:5deg',3,stage(7))
cut(17,'Berry Door','A leaf shelters a cluster of fruit.',path('M-249 173Q-243 -293 248 -236Q311 267 -249 173Z','@b'),line('M-283 215L184 -163','@i',19),rows(3,dot(-148,23,53,'black'),112,-69),sheet('@c'),ray(3,dot(0,-94,103,'@a')),dot(53,147,73,'@a'),'border-radius:51% 0',0,stage(5))
cut(18,'Glitter Kite','A ribbon shines between the folds.',path('M0 -274L278 -61L0 279L-278 -61Z','@c'),path('M-269 -59L0 268L0 -66Z','@a'),path('M0 -181L159 -48L0 141L-158 -48Z','black'),sun('@b',0,-46,164),rings(9,'@i',12),line('M0 -268V242','@p',14),'border-radius:50%',5,'conic-gradient(@b,@p,@a,@b)')
cut(19,'Tea Seal','A single blossom marks the wrapping.',dot(0,0,211,'@a'),line('M-329 77Q0 9 316 117','@b',21),petals(5,'black'),dot(0,0,202,'@p'),translate(sun('@i'),110,177),dot(0,0,37,'@c'),'border-block:6px double',2,stage(4))
cut(20,'Letter Loft','The word ARC cuts a window into a stairwell.',sheet('@i'),rect(-251,159,486,62,7,'@a'),textcut('ARC',561,256,68),sheet('@p'),bars('@b',19),word('ARC',0,117,266,570,'none','@c',5),'border-radius:40% 40% 0 0',0,stage(7))
cut(21,'Wave Code','A pulse travels through the word DATA.',rect(-348,-179,696,359,34,'@b'),rows(8,rect(-266,137,32,12,0,'@p'),76,0),textcut('DATA',591,221,63),sheet('@i'),poles(22,'@a',44),word('DATA',9,67,223,611,'none','@p',4),'outline:1px solid',1,stage(4))
cut(22,'Wax Paper','A word melts through the folded sheet.',sheet('@a'),path('M-321 -251H-91L-321 -76Z','@c'),textcut('Melt',524,289,81,-7),sheet('@b'),wave('@c',-212,16),word('Melt',0,102,286,522,'none','@i',5,-7),'rotate:7deg',3,stage(8))
cut(23,'Leaf Type','The letters GROW open in a spring wreath.',oval(0,0,342,198,'@b'),translate(petals(7,'@a'),253,-122),textcut('GROW',539,173,57),sheet('@c'),petal('@p',12),word('GROW',0,69,173,543,'none','@i',4),'border-radius:50% 0',2,stage(4))
cut(24,'Plasma Cut','A neon arc lights the counters of GLOW.',burst(0,0,281,222,13,'@a'),oval(0,0,323,141,'none','@c',13),textcut('GLOW',464,173,46,8),dot(0,0,247,'@p'),bars('@b'),word('GLOW',0,56,177,471,'none','@i',4,8),'border-radius:0 14rem',4,'linear-gradient(161deg,@p,@b)')
