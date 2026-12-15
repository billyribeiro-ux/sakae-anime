from atlas import *
def ink(n,title,subtitle,motif,back='',layout=0,shape='',wm='',freq='',direction='',canvas='',strength=31,explicit=''):
 dep,i,w=lookup(4,n)
 speed=round(2+(n%7)*.28,2)
 fx=round(.007+n%6*.003,4); fy=round(.009+n%7*.007,4)
 frequency=freq or f'{fx} {fy}'
 y='RGB'[n%3]
 x='RGB'[(n+1)%3]
 z=[('"top display" "title display" "btn display"','32fr 68fr','auto 1fr auto'),('"display top" "display title" "display btn"','63fr 37fr','auto 1fr auto'),('"title top btn" "display display display"','36fr 42fr 22fr','auto 1fr'),('"display display display" "top title btn"','33fr 38fr 29fr','1fr auto'),('"btn display" "top display" "title display"','33fr 67fr','auto 1fr auto'),('"display title" "display btn" "display top"','71fr 29fr','auto auto 1fr')][layout]
 placement=['"title title" "display display" "top btn"','"top btn" "display display" "title title"','"display display" "title title" "top btn"'][n%3]
 ax=direction or pair(n+4)
 script=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let agitated = $state(false);
  const amount = $derived(agitated ? {strength+63} : {strength});
</script>

<main>
  <header><small>Liquid print　{n+1:02}</small><h1>{title}</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="{subtitle}">
      <defs>
        <filter id="pool{n}" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="{frequency}" type="fractalNoise" seed="{11+n}" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={{amount}} xChannelSelector="{x}" yChannelSelector="{y}"/>
        </filter>
      </defs>
      {back}
      <g filter="url(#pool{n})">
        <g class="wash">{motif}</g>
      </g>
    </svg>
  </figure>
  <aside>{subtitle}</aside>
  <button aria-pressed={{agitated}} onclick={{()=>agitated=!agitated}}>{{agitated?'Let settle':'Stir ink'}}</button>
</main>

<style>
{theme_for(w,n+22,explicit)}
  main {{box-sizing:border-box;display:grid;grid-template-areas:{placement};grid-template-columns:1.35fr 1fr;grid-template-rows:{'1fr auto auto' if n%3==2 else 'auto 1fr auto'};height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}}
  header {{grid-area:title;align-self:center}}
  small {{font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}}
  h1 {{font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}}
  aside {{grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}}
  figure {{position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:{canvas or stage(n+1)};{shape}}}
  svg {{position:absolute;width:100%;height:100%;inset:0;overflow:visible}}
  button {{grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}}
  button[aria-pressed=true] {{background:@i;color:@p}}
  @media(min-width:960px) {{
    main {{grid-template-areas:{z[0]};grid-template-columns:{z[1]};grid-template-rows:{z[2]};padding:4dvh 4vw;gap:3dvh 4vw}}
    h1 {{font-size:min({colsize(title):.2f}vw,9dvh)}}
    {['header{text-align:right}','aside{border-top:2px solid;padding-top:1rem}','aside{font-size:min(2vw,5dvh)}','header{text-align:center}','header{align-self:end}','aside{align-self:end}'][layout]}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .wash {{animation:ink {speed}s ease-in-out alternate infinite}}
    @keyframes ink {{to{{transform:{ax}}}}}
  }}
  {wm}
</style>"""
 saveScene(dep,i,w,title,f'Create a living SVG print for {title}. {subtitle} Simulate an ink bath with an feDisplacementMap filter and a stir control.',f'Flow a drawn plate toward {ax} through two octaves of noise at {frequency}. Mix the {x} and {y} channels. Increase displacement from {strength} to {strength+63} on request. Frame at 390×844 and widen at 1440×900. Stop motion by media preference or removal.',script)
ink(0,'Solar Slush','Rain strikes a fluorescent sun.',sun('@a',0,0,197)+wave('@p',-29,9),dust(93),0,'border-radius:50%',freq='.005 .078',direction='translateY(51px)')
ink(1,'Algae Silk','A ribbon of algae turns under dark water.',bundle('@a')+bundle('@c').replace('12"','4"'),sun('@b',-19,41,189),3,direction='translateX(-99px) skewY(17deg)',canvas='linear-gradient(@p,@b)')
ink(2,'Mist Gate','A garden wall appears in the fog.',rows(5,rect(-224,-166,58,369,8,'@i'),98,0)+rect(-269,-58,540,31,2,'@i'),sun('@a',23,-121,133),1,'border-radius:44% 44% 0 0',direction='skewX(16deg)',canvas='linear-gradient(to top,@b 20%,transparent 20%)')
ink(3,'Furnace','Brass ribbons drift in the heat.',rows(12,oval(0,5,171,37,'none','@a',8),0,-11)+rows(8,rect(-149,-154,13,321,6,'@c'),38,0),rect(-236,-225,472,450,163,'@b'),5,direction='rotate(-27deg)',freq='.063 .006')
ink(4,'Ionosphere','A weather signal bends above the radar.',rings(18,'@a',7,12)+path('M0 0L29 -231L193 -109Z','@i'),ray(41,rect(-4,-249,7,36,1,'@b')),2,direction='rotate(58deg)',canvas='@p')
ink(5,'Number Soup','Digits float in a vat of dye.',word('7',9,178,508,342,'@i','@p',13),bars('@a'),1,'border:9px solid @i',strength=59,direction='rotate(19deg)',canvas='@b')
ink(6,'Screen Fever','A red curtain floats across an empty screen.',poles(15,'@a')+dot(0,-1,127,'@i'),rect(-301,-221,593,441,19,'@b'),4,'border-block:13px solid @b',direction='skew(-11deg) scaleY(.81)',freq='.034 .002')
ink(7,'Mirror Beam','A glass shaft splits the passing cloud.',rows(6,path('M-53 -234L113 246L152 246L-19 -234Z','@a'),42,0)+dot(-53,11,138,'@c'),halo(11,202,'@b',4),0,'border-radius:50% 0',direction='translateX(-138px)',canvas='linear-gradient(130deg,@p,@b)')
ink(8,'Plaster Rose','A white cast softens at the edges.',petal('@c',12)+dot(0,0,88,'@a'),dot(0,0,238,'@b'),2,direction='rotate(54deg)',canvas='@p',strength=44)
ink(9,'Wet Signal','Cyan ink escapes the registration crosses.',rows(2,rect(-223,-163,169,321,3,'@a'),232,0)+dot(-41,51,146,'@b'),rows(8,line('M-356 0H-283M-320 -43V41','@i',5),99,0),3,direction='rotate(-32deg)',freq='.018 .044')
ink(10,'Moon Basin','A moonlit pool catches the colour of thunder.',dot(0,0,186,'@a')+dot(-86,-64,154,'@p')+wave('@c',87,5),dust(97,'@b'),5,direction='translateY(-41px)',canvas='radial-gradient(ellipse,@b,transparent 73%)')
ink(11,'Seed Cloud','Seeds spiral into the blue hour.',loop(129,'<circle cx={Math.cos(j*2.399)*19*Math.sqrt(j)} cy={Math.sin(j*2.399)*19*Math.sqrt(j)} r={5+j%9} fill="@a"/>'),sun('@b',0,0,247),1,'border-radius:48% 0',direction='rotate(-48deg)',canvas='@p')
ink(12,'Raked Sand','A line in the sand becomes a wave.',loop(18,'<ellipse rx={89+j*14} ry={43+j*13} stroke="@i" stroke-width="5" fill="none"/>')+sun('@a',69,-46,71),'',2,direction='skewX(21deg)',canvas='linear-gradient(57deg,@c 25%,transparent 25%)')
ink(13,'Copper Dome','Venetian glass softens a line of arches.',rows(4,path('M-242 193V-51A67 67 0 0 1 -108 -52V193','none','@a',29),129,0),sun('@i',71,-84,131),4,direction='translate(-69px,-7px)',freq='.063 .018')
ink(14,'Echo Dye','Colour climbs a tuning fork.',path('M-168 -208V-44Q-135 128 14 61Q162 116 180 -44V-208M0 61V222','none','@a',54),rings(12,'@b',4),0,'border:1px solid @i',direction='scaleX(.75) rotate(-14deg)')
ink(15,'Slug Set','A block of type bleeds into its outline.',rows(5,word('BOLD',0,-111,113,451,'@i','@p',3),0,76),rose(9,'@b'),3,direction='skewY(17deg)',strength=41,canvas='@a')
ink(16,'Ice Peel','A silver skin lifts from a screen.',rect(-187,-174,374,348,18,'@c')+path('M-181 174L187 -174V176Z','@a')+line('M-188 174L187 -176','@i',18),poles(18,'@b',47),5,direction='rotate(16deg)')
ink(17,'Red Drift','The field of red shifts across a skyline.',sun('@a',0,0,201)+skyline('@p'),rows(9,line('M-379 2H389','@i',3),0,24),2,'border-bottom:8px solid @i',direction='rotate(-12deg)',canvas='@c')
ink(18,'Thin Vessel','A tall clay bottle warps in the firing.',path('M-53 -229H58V-134Q183 -74 121 196H-132Q-164 -124 -53 -139Z','@a')+rows(8,line('M-121 -63Q0 -22 116 -61','@i',6),0,29),dot(0,0,187,'@b'),1,'border-radius:18rem 18rem 0 0',direction='scaleX(.7)')
ink(19,'Cinder Fall','Sparks tumble through a velvet night.',loop(74,'<path d="M-16 0L0 -53L19 0Z" fill="@a" transform={\'translate(\'+(j*179%621-310)+\' \'+(j*233%460-216)+\')\'}/>'),mountain('@b'),4,direction='translate(-81px,76px)')
ink(20,'Chlorophyll','Leaves leak dark green onto cotton.',ray(9,path('M0 0Q-141 -81 0 -249Q103 -96 0 0','@a','@p',5))+dot(0,0,66,'@c'),rings(16,'@i',2),0,direction='rotate(31deg)',canvas='radial-gradient(circle,@b,transparent 66%)')
ink(21,'Particle Weather','Clouds brush the edge of a radio dish.',path('M-233 -109Q0 264 223 -109Z','@a')+line('M0 52L-47 214M0 57L46 214','@i',14)+dot(0,-151,47,'@c'),halo(7,180,'@b',4),3,direction='rotate(19deg)',freq='.021 .055')
ink(22,'Wave Pool','Indigo washes over flat stones.',wave('@i',-195,14),rows(3,oval(-127,29,61,167,'@b'),127,0),2,'border-radius:100% 0 / 28% 0',direction='translate(92px,-19px)',canvas='@p')
ink(23,'Electric Veil','A spectrum crawls over a black sun.',rows(23,rect(-273,-216,16,447,8,'@a'),24,0),dot(0,0,208,'@i'),1,'border-radius:50%',direction='skewX(-17deg)',canvas='conic-gradient(@p,@b,@p)')
ink(24,'Layer Cake','Sandstone curves through the quarry wall.',rows(13,rect(-285,-190,574,21,2,'@a'),0,31)+mountain('@i'),sun('@b',0,0,242),4,direction='translateY(89px)',freq='.008 .023')

