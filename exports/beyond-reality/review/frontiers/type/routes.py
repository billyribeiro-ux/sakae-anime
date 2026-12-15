from atlas import *
def ride(n,name,start,end,pathd,back,car,pace,env='',more='',spin='auto',tint='',detail=''):
 w=(n+5)%10
 ident=f'trail{n}'
 layout,col,row,aside=[
 ('"title panel" "chart panel" "control panel"','30fr 70fr','auto 1fr auto','header{text-align:right}'),
 ('"panel title" "panel chart" "panel control"','68fr 32fr','1fr auto auto','aside{align-self:end}'),
 ('"title chart control" "panel panel panel"','30fr 44fr 26fr','auto 1fr','aside{text-align:center}'),
 ('"chart panel" "title panel" "control panel"','32fr 68fr','auto 1fr auto','aside{text-align:center}'),
 ('"panel panel" "chart title" "control control"','1fr 1fr','1fr auto auto','button{justify-self:center;width:30vw}header{text-align:right}'),
 ('"panel control" "panel title" "panel chart"','66fr 34fr','auto 1fr auto','aside{align-self:start}')][(n+n//5)%6]
 mob=['"title title" "panel panel" "chart control"','"panel panel" "title title" "control chart"','"chart control" "panel panel" "title title"'][n%3]
 intervals=6+n%8
 s=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let chart = $state(false);

  function survey(svg:SVGSVGElement) {{
    const rail=svg.querySelector('path[data-rail]') as SVGPathElement;
    const length=rail.getTotalLength();
    svg.querySelectorAll('[data-stop]').forEach((mark,index)=>{{
      const point=rail.getPointAtLength(index*length/{intervals});
      mark.setAttribute('transform','translate('+point.x+' '+point.y+')');
    }});
  }}
</script>

<main class={{{{chart}}}}>
  <header><small>Atlas route {n+1:02}</small><h1>{name}</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="{start} to {end}" role="img" {{@attach survey}}>
      {back}
      <path data-rail="" d="{pathd}" fill="none" stroke="@p" stroke-width="11"/>
      <path d="{pathd}" fill="none" stroke="@i" stroke-width="4" stroke-dasharray="10 7"/>
      {{#each Array.from({{length:{intervals+1}}},(_,j)=>j) as step (step)}}
        <g data-stop="">
          <circle r={{step===0||step==={intervals}?11:5}} fill="@i" stroke="@p" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{{step+1}}</text>
        </g>
      {{/each}}
      <g class="car">{car}</g>
    </svg>
  </section>
  <aside>{start}<br/>→ {end}</aside>
  <button aria-pressed={{chart}} onclick={{()=>chart=!chart}}>{{chart?'Hide stops':'Map stops'}}</button>
</main>

<style>
{palette(w,(n//10+3)%4,tint)}
  main {{display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:{mob};grid-template-columns:1fr 1fr;grid-template-rows:{'1fr auto auto' if n%3==1 else 'auto 1fr auto'};gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}}
  header {{grid-area:title;align-self:center}}
  h1 {{font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}}
  small {{font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}}
  aside {{grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}}
  section {{position:relative;min-height:0;grid-area:panel;overflow:hidden;background:{env or stage(n+1)};{more}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  text {{font:800 22px system-ui;fill:@i;stroke:@p;stroke-width:6;paint-order:stroke;opacity:0}}
  .chart text {{opacity:1}}
  .chart .car {{opacity:.4}}
  .car {{offset-path:path("{pathd}");offset-distance:44%;offset-rotate:{spin};offset-anchor:0px 0px}}
  button {{grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}}
  button[aria-pressed=true] {{background:@i;color:@p}}
  @media(min-width:940px) {{
    main {{grid-template-areas:{layout};grid-template-columns:{col};grid-template-rows:{row};gap:3dvh 4vw;padding:5dvh 4vw}}
    h1 {{font-size:min(4.55vw,10dvh)}}{aside}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .car {{animation:ride {pace}s ease-in-out alternate infinite}}
    text {{transition:opacity .42s}}
    @keyframes ride {{from{{offset-distance:0%}}to{{offset-distance:100%}}}}
  }}
  {detail}
</style>"""
 saveScene(6,25+n,w,name,f'Illustrate a route called {name} from {start} to {end}. Animate its traveler with CSS offset-path and mark {intervals+1} points at equal path distances with SVG getPointAtLength.',f'Survey the path once on attachment. Move the physical traveller between terminals over {pace}s and keep it at 44% for a reduced-motion poster. Reflow from 390×844 to 1440×900 and use native SVG coordinates. CSS and the one-shot geometry require no frame loop.',s)
def wheel(x,y):return dot(x,y,12,'@i','@p',3)+dot(x,y,4,'@c')
def train():return rect(-62,-32,125,61,14,'@a','@p',5)+rows(3,rect(-49,-21,24,19,3,'@i'),36,0)+wheel(-34,28)+wheel(33,28)
def sail():return path('M-63 11H58L40 41H-37Z','@i','@p',3)+path('M-45 3L6 -68V3ZM17 -47L55 3H17Z','@a','@p',3)
def plane():return path('M-68 -7L-52 -18L-22 -14L-43 -61L-18 -61L16 -14Q81 -11 73 4Q70 13 18 13L-28 58H-48L-24 11L-52 9L-68 20Z','@a','@p',4)
def bird():return path('M-69 -8Q-43 -37 21 -21Q65 -14 47 11Q7 64 -69 -8','@a','@i',5)+path('M-32 21L-48 -67L9 5Z','@i')+dot(34,-4,6,'@p')
def eye():return dot(0,0,49,'@a','@i',6)+dot(0,0,21,'@p')
def globe():return dot(0,0,141,'@b')+halo(7,142,'@i',2)
ride(0,'Funicular','Old city','High gate','M-251 179L-79 77L48 -28L237 -173',skyline('@b')+line('M-318 228L315 -227','@a',26),train(),4.7,'linear-gradient(145deg,transparent 43%,@b 43%)')
ride(1,'Reed Boat','Mouth','Still pond','M-248 -98C132 -316 339 -54 109 43S-160 167 -12 191',wave('@b',-65,8)+dot(-101,-98,98,'@c'),sail(),6.2,'@p','border-radius:46%','0deg')
ride(2,'Night Heron','Estuary','Reed bed','M-237 66Q-98 -263 54 -103T251 -5',sun('@c',73,-2,171)+waves(),bird(),4.8,'linear-gradient(to top,@b 11%,transparent 11%)',spin='0deg')
ride(3,'Orbit Tax','Station 4','Low orbit','M-211 33A214 157 0 1 1 211 -33A214 157 0 1 1 -211 33',globe()+dust(),rect(-27,-44,54,88,8,'@a')+rows(2,rect(-73,-22,39,43,1,'@i'),106,0),7.3,'radial-gradient(circle,@b,transparent 64%)','border:1px solid @b')
ride(4,'Comet Ferry','Blue cloud','Sun spot','M-227 -156C-72 193 8 -232 123 99L221 161',dust(84)+halo(17,211,'@c',3),burst(0,0,57,19,7,'@a','@i',4),5.6,'linear-gradient(41deg,@b,@p 64%)')
ride(5,'Velvet Line','Theatre','Hotel','M-253 117H-94Q-32 117 -30 25V-103H125Q194 -103 231 -174',skyline()+bars('@p',12),train(),6.8,'linear-gradient(20deg,@b,transparent 53%)',spin='0deg')
ride(6,'Post Flight','East base','West cape','M-214 -114C212 311 -32 -274 226 64',rows(4,rect(-371,-390,115,811,0,'@b'),223,0),plane(),4.9,'@c')
ride(7,'Lake Wind','Steps','Vineyard','M-217 145Q48 116 122 -30Q259 -230 -189 -174',mountain('@b')+wave('@i',56,5),sail(),7.1,'linear-gradient(24deg,@b,transparent 36%)','border-radius:18rem 18rem 0 0','0deg')
ride(8,'Slalom','Wind wall','Finish','M-134 -168L161 -98L-123 -3L126 91L-138 191',rows(6,rect(-288,-251,36,510,0,'@b'),101,0),eye(),5.1,'@c','border-radius:2rem')
ride(9,'Sapphire Sub','Trench','Airlock','M-209 -129C-266 154 83 229 188 92Q270 -37 115 -160',wave('@b',-245,16)+dust(),oval(0,0,71,36,'@a','@i',5)+rows(3,dot(-32,-1,10,'@p'),31,0),6.8,'radial-gradient(circle,@b,transparent 62%)',spin='0deg')

ride(10,'Sand Train','Dunes','Water tower','M-242 115C-63 -114 -22 164 245 -127',sun('@a',66,-89,115)+mountain('@b'),train(),5.2,'linear-gradient(0deg,@c 21%,transparent 21%)')
ride(11,'Gold Leaf','Grove','Courtyard','M-121 -164C-281 104 97 -143 163 28S-288 99 12 174',poles(16,'@b')+dot(0,-87,123,'@a'),path('M-54 41Q-51 -36 63 -60Q63 23 -54 41','@c','@i',4)+line('M-57 41L44 -41'),7.2,'linear-gradient(to top,@b,transparent 74%)','border-radius:45%')
ride(12,'Bee Trail','Flower','Clover bank','M-222 75C-184 -287 138 -177 97 36C65 221 -148 68 -4 -6L226 -104',petal('@b',8)+sun('@c',0,0,89),rows(2,oval(-28,-42,29,41,'@i'),55,0)+oval(0,0,54,33,'@a','@p',6)+line('M-12 -29V29M14 -29V29','@p',9),6.6,'radial-gradient(ellipse,@b,transparent 72%)',spin='0deg')
ride(13,'Red Shift','Ramp','Apex','M-236 168C-64 47 29 85 46 -67L53 -179H214',bars('@c',15)+line('M-322 296L131 -355','@b',89),plane(),5.75,'@p','border-inline:1px solid')
ride(14,'Glass Loop','Prism','Facet','M-215 22C-171 -275 34 257 178 103S143 -223 31 -73S-181 244 -215 22',rings(21,'@b',4),eye(),6.9,'conic-gradient(@c,@b 29%,transparent 64%,@c)','border-radius:50%')
ride(15,'Moon Cab','Stairwell','Stage door','M-227 -138V83Q-227 177 -113 174H75Q218 153 218 27V-136',dot(0,-32,177,'@b')+dust(),rect(-67,-14,143,54,23,'@a')+rect(-39,-47,79,57,18,'@a')+wheel(-39,38)+wheel(41,38),5.6,'linear-gradient(9deg,@b 25%,transparent 25%)',spin='0deg')
ride(16,'Freight','Box yard','Dock 3','M-231 134L-93 10H57L241 -119',rows(5,rect(-361,-198,129,437,5,'@a'),148,0)+bars('@p',13),rect(-63,-36,126,72,4,'@i','@p',5)+rows(5,rect(-48,-22,11,43,2,'@c'),21,0),4.3,'@b','border:5px solid')
ride(17,'River Crane','Hilltop','Lake','M-224 -165Q-116 216 48 -22T216 138',mountain()+sun('@c',0,37,132),bird(),6.3,'radial-gradient(ellipse,@c,transparent 71%)','border-radius:90% 0 / 24% 0','0deg')
ride(18,'Flip Side','Label A','Label B','M-177 0A177 177 0 1 0 177 0A177 177 0 1 0 -177 0',dot(0,0,223,'@i')+rings(11,'@p',2)+dot(0,0,85,'@b'),burst(0,0,58,28,9,'@a','@p',7),5.8,'repeating-linear-gradient(36deg,@a 0 36px,@b 36px 54px)')
ride(19,'Arctic Mail','Shelf','Inlet','M-222 94Q51 -187 97 -27T-93 137Q-71 -46 192 -107',mountain('@b')+dust(51,'@c'),rect(-61,-41,122,82,11,'@a','@i',6)+line('M-59 -37L0 6L59 -37','@i',5),6.9,'linear-gradient(0deg,@a 17%,transparent 17%)')
ride(20,'Stone Wheel','Quarry','North wall','M-251 -125L-66 59L33 -42L228 133',rows(6,path('M-353 298V-184Q-303 -247 -250 -184V298','none','@b',12),117,0),eye()+ray(9,line('M0 -48V-25','@i',7)),5.46,'linear-gradient(137deg,@b,transparent 49%)','border-bottom:9px solid')
ride(21,'Pine Trail','Ridge','Gate','M-217 96L-65 -43L6 42L152 -114L210 -126',rows(7,path('M-387 183L-327 -185L-275 183Z','@b'),106,0),burst(0,0,43,27,5,'@a','@p',6)+dot(0,0,14,'@p'),5.23,'radial-gradient(ellipse,@c,transparent 65%)','border-radius:40% 40% 0 0')
ride(22,'Snail Path','Mushroom','Fern','M-209 124C-236 -155 -136 -231 117 -123Q323 -40 131 103Q38 166 -17 39T44 -48',bundle('@b')+dust(),oval(0,26,68,17,'@a')+dot(-11,-9,43,'@i')+dot(-11,-9,24,'@a'),7.81,'@p',spin='0deg')
ride(23,'Range Test','Echo','Receptor','M-257 0Q-115 -322 4 -7T247 0',poles(19,'@b',47)+dot(0,0,144,'@p')+halo(7,181,'@i',2),path('M-61 -53L67 0L-61 53L-31 0Z','@a','@p',7),4.91,'repeating-linear-gradient(0deg,transparent 0 50px,@a 50px 52px)')
ride(24,'Halo Run','Outer ring','Bright side','M-224 47A229 156 34 1 1 214 22Q217 261 -224 47',shine('@c')+dust(88),dot(0,0,38,'@a','@p',5)+oval(0,0,69,18,'none','@i',6),6.5,'radial-gradient(ellipse,@b,transparent 69%)','border-radius:23% 0')

