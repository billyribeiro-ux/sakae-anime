from atlas import *
def cut(n,title,caption,edge,scene,sky,layout=0,paper='',css='',drift='',base='',extra=''):
 w=n%10
 areas,cols,rowspec,style=[
 ('"head poster" "detail poster" "open poster"','27fr 73fr','auto 1fr auto','p{text-align:right}'),
 ('"poster head" "poster detail" "poster open"','68fr 32fr','1fr auto auto','header{text-align:right}'),
 ('"head detail" "poster poster" "open open"','1fr 1fr','auto 1fr auto','button{justify-self:center;min-width:30vw}p{text-align:right}'),
 ('"open poster" "head poster" "detail poster"','35fr 65fr','auto 1fr auto','header{align-self:end}'),
 ('"poster poster poster" "head detail open"','36fr 41fr 23fr','1fr auto','p{text-align:center}'),
 ('"poster detail" "poster open" "poster head"','62fr 38fr','1fr auto auto','p{text-align:center}')][layout]
 sky=sky or '@a'
 slot=['"head" "poster" "detail" "open"','"detail" "poster" "head" "open"','"head" "poster" "open" "detail"'][n%3]
 motion=drift or pair(n)
 s=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let open = $state(false);
</script>

<main class={{{{ open }}}}>
  <header><small>Window {n+1:02}</small><h1>{title}</h1></header>
  <figure>
    <svg role="img" aria-label="{caption}" viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture{n}" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white">{edge}</g>
        </mask>
      </defs>
      {extra}
      <g mask="url(#aperture{n})">
        <rect x="-490" y="-406" width="980" height="812" fill="{sky}"/>
        {scene}
      </g>
    </svg>
  </figure>
  <p>{caption}</p>
  <button aria-pressed={{open}} onclick={{()=>open=!open}}>{{open?'Restore cutout':'Expand view'}}　↗</button>
</main>

<style>
{palette(w,n//10,base)}
  main {{box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:{slot};grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}}
  header {{grid-area:head;align-self:center}}
  h1 {{font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}}
  small {{font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}}
  figure {{grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:{paper or stage(n)}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  .open .rim {{transform:scale(2.13) rotate({15+n}deg)}}
  p {{grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}}
  button {{grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}}
  button[aria-pressed=true]{{background:@i;color:@p}}
  @media(min-width:960px){{
    main {{grid-template-areas:{areas};grid-template-columns:{cols};grid-template-rows:{rowspec};padding:5dvh 4vw}}
    h1 {{font-size:min(4.5vw,9dvh)}} {style}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .rim {{transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}}
    .tide {{animation:drift {2.46+(n%7)*.33:.2f}s ease-in-out infinite alternate}}
    @keyframes drift {{to{{transform:{motion}}}}}
  }}
  {css}
</style>"""
 saveScene(6,n,w,title,f'Illustrate {title} as a moving world inside a shaped SVG mask. {caption} Let the reader enlarge and restore the cutout.',f'Cut a window over a moving plate. Send its interior toward {motion}, keeping the rim independent so it opens smoothly. Stack the illustration and text at 390×844, spread them at 1440×900. CSS pauses for reduced motion and detaches with the SVG.',s)
W='white'
cut(0,'Keyhole Bay','A lighthouse guards the last of the sun.',dot(0,-109,155,W)+path('M-66 -47L-166 250H166L65 -47Z',W),transform(sun('@c',-49,-104,102))+path('M-59 141L-24 -99H28L61 141Z','@p')+rect(-32,-121,64,38,3,'@i')+waves('@b')+wave('@i',146,4),'@a',0,'repeating-linear-gradient(93deg,transparent 0 13%,@b 13% 13.4%)')
cut(1,'Palm City','A skyline rests in the palm of your hand.',rect(-179,-25,362,259,81,W)+rows(4,rect(-179,-203,72,295,35,W),95,0)+path('M-138 46L-281 -28L-314 21L-102 219Z',W),transform(sun('@a',45,-95,107))+skyline()+bars('@c',12),'@b',1,'@p',drift='translateY(83px)')
cut(2,'Orchid Alps','Mountains fold into a flower.',ray(7,oval(0,-124,97,161,W)),transform(sun('@c',73,-78,98))+mountain('@a')+waves('@i'),'@b',3,'radial-gradient(circle,@c,transparent 62%)')
cut(3,'Fast Lake','A bolt of lightning holds a still lake.',path('M-73 -267H287L72 -73H297L-229 291L-65 46H-309Z',W),transform(wave('@i',-291,22))+dot(-14,7,79,'@p'),'@a',4,'@b',drift='translate(-82px,-25px)')
cut(4,'Lost Lens','A prism bends the horizon into ribbons.',oval(0,0,316,181,W)+dot(0,0,77,'black'),transform(bundle('@c'))+line('M-480 0H510','@i',14),'@b',2,'radial-gradient(ellipse,@a,transparent 66%)',extra=dot(0,0,41,'@i'))
cut(5,'Slate Choir','Shadows climb the pipes of a stone organ.',rows(7,rect(-274,-209,63,439,32,W),81,0),transform(ray(14,path('M-23 -431L69 -404L0 0Z','@b')))+dot(0,0,72,'@i'),'@a',5,'linear-gradient(to bottom,transparent 61%,@b 61%)',drift='rotate(33deg)')
cut(6,'Heron Wing','A folded wing gathers the last light.',path('M-306 -217Q-58 -182 67 -43L315 -156L171 7L101 216L-51 101Z',W),transform(sun('@p',2,-33,93))+mountain('@i'),'@a',1,'linear-gradient(14deg,@b 24%,transparent 24%)','figure{border-radius:45%}')
cut(7,'Pear Season','A warm orchard hides inside the fruit.',path('M-87 -131C-70 -231 74 -231 97 -131S273 78 160 189Q0 296 -160 189C-264 75 -112 -25 -87 -131Z',W)+oval(77,-223,61,31,W),transform(rows(8,rect(-316,38,11,292,0,'@p')+oval(-312,-19,56,96,'@b'),86,0))+waves('@p'),'@a',0,'radial-gradient(ellipse at bottom,@b,transparent 53%)',drift='translateX(-78px)')
cut(8,'Polar Relay','Frost gathers along the signal trace.',ray(6,rect(-41,-267,82,298,22,W)),transform(rings(24,'@p',6,13))+dot(0,0,39,'@i'),'@a',2,'repeating-linear-gradient(0deg,transparent 0 39px,@b 39px 40px)',drift='scale(1.42)')
cut(9,'Flare Index','A star map spins inside the number eight.',letters('8',4,229,437,697,W),transform(dust(146,'@c')+ray(19,oval(0,0,271,118,'none','@i',3))),'@b',3,'linear-gradient(40deg,@a,transparent 48%)',drift='rotate(-44deg)')

cut(10,'Velvet Vinyl','Streetlights turn inside a record.',dot(0,0,253,W)+dot(0,0,97,'black'),transform(skyline('@a')+dust(90,'@c'))+waves('@p'),'@b',4,'radial-gradient(ellipse,@b 16%,transparent 58%)',drift='rotate(39deg)',extra=dot(0,0,82,'@i')+dot(0,0,18,'@p'))
cut(11,'Transit Pin','Two railway lines point toward the centre.',path('M0 265Q-191 32 -191 -67A191 191 0 1 1 191 -67Q191 32 0 265Z',W),transform(poles(17,'@i',62))+dot(0,-54,88,'@p'),'@a',3,'repeating-linear-gradient(150deg,@p 0 49px,@b 49px 51px)',drift='skewX(19deg)')
cut(12,'Vesper Jar','The rim catches a small evening storm.',rect(-167,-187,334,409,56,W)+rect(-192,-244,383,44,8,W),transform(dust(113,'@p'))+path('M-131 143L-78 -49L0 126L39 9L138 157Z','@i')+waves('@b'),'@a',1,'radial-gradient(circle at bottom,@a,transparent 53%)',drift='translateY(69px)')
cut(13,'Street X','A road crossing doubles as a dance floor.',group(rows(2,rect(-61,-341,122,682,4,W),0,0).replace('j*0','j*0')+rect(-341,-61,682,122,3,W),'transform="rotate(45)"'),transform(bars('@p',18)),'@i',0,'@a',drift='rotate(89deg)')
cut(14,'Ripple Bell','Underwater currents strike the chime.',path('M-245 156Q-152 99 -149 -37C-142 -279 137 -279 147 -37Q155 98 246 156Z',W)+dot(0,184,56,W),transform(halo(13,231,'@c',7))+dot(0,-37,68,'@p'),'@a',2,'linear-gradient(125deg,transparent 43%,@b 43%)')
cut(15,'Cut Stone','A forest is carved from the base of a column.',rect(-104,-204,208,406,2,W)+rows(2,rect(-184,-249,368,41,4,W),0,451),transform(rows(9,path('M-357 347L-316 -139L-257 347Z','@i'),78,0))+sun('@p',32,-99,57),'@a',5,'linear-gradient(0deg,@b 40%,transparent 40%)',drift='translate(46px,-23px)')
cut(16,'Lake Fan','Ripples unfold across pleated paper.',turn(12,path('M0 202L-48 -225L51 -225Z',W),0,202,117).replace('j*9.75','j*9.75-54'),transform(wave('@b',-271,17))+dot(121,-78,97,'@a'),'@i',1,'linear-gradient(-30deg,@b 15%,transparent 15%)',drift='rotate(11deg) translateX(72px)')
cut(17,'Frog Choir','The pond swells as a pair of eyes rises.',oval(0,51,262,149,W)+rows(2,dot(-123,-65,88,W)+dot(-123,-65,28,'black'),246,0),transform(waves('@c')+wave('@i',-4,5)),'@b',4,'radial-gradient(ellipse,@a,transparent 68%)',drift='translateY(-49px)')
cut(18,'Deep Rotor','A camera iris catches a volcanic plume.',ray(5,path('M-38 0Q-242 -198 50 -269L39 0Z',W)),transform(dust(188,'@p')+burst(0,0,217,76,14,'@c')),'@a',5,'radial-gradient(circle,@b 28%,transparent 29%)',drift='rotate(73deg)')
cut(19,'Soda Pop','A purple storm bubbles through a tall drink.',path('M-183 -141H184L121 244H-123Z',W)+path('M12 -133L84 -258H198V-233H109L54 -133Z',W),transform(loop(28,'<circle cx={j*51%371-175} cy={j*71%496-212} r={12+j%8*6} stroke="@i" stroke-width="6" fill="none"/>')),'@b',3,'repeating-conic-gradient(@p 0 9deg,@a 9deg 11deg)',drift='translateY(-81px)')
cut(20,'Night Flight','A crescent gathers migrating swifts.',dot(0,0,251,W)+dot(-103,-83,203,'black'),transform(loop(24,'<path d="M-47 -12L0 -1L47 -12L0 13Z" fill="@p" transform={\'translate(\'+(j*69%451-201)+\' \'+(j*31%441-194)+\')\'}/>')),'@c',1,'linear-gradient(17deg,@b,transparent 64%)',drift='translate(66px,-41px)')
cut(21,'Parcel Post','The city travels by express mail.',rect(-281,-163,562,328,21,W)+line('M-293 -164L0 56L286 -162','black',24),transform(skyline('@i'))+dot(97,-33,67,'@b'),'@a',4,'repeating-linear-gradient(70deg,@p 0 66px,@b 66px 73px)')
cut(22,'Hill Fold','A temple is folded into a map.',path('M-291 -146L-103 -211L99 -151L302 -209V164L101 219L-99 162L-291 212Z',W)+line('M-108 -239V251M99 -238V241','black',9),transform(mountain('@b'))+sun('@i',102,-72,77),'@a',0,'radial-gradient(ellipse,@c,transparent 69%)',drift='translateX(-55px)')
cut(23,'Flower Press','Fluorescent petals trap a cloud of confetti.',ray(9,oval(0,-135,79,129,W))+dot(0,0,85,W),transform(loop(53,'<rect x={j*137%616-305} y={j*89%548-267} width="42" height="19" fill="@p"/>'))+dot(0,0,107,'@i'),'@b',3,'@a',drift='rotate(-66deg)')
cut(24,'Pocket Ice','Fractures run across a glacial diamond.',path('M-312 -87L-161 -222H158L313 -87L0 248Z',W),transform(ray(21,line('M0 0L-126 -222L35 -323','@p',5)))+dot(0,0,51,'@c'),'@a',2,'linear-gradient(39deg,@b 31%,transparent 31%)')

