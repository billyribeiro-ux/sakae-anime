from atlas import *
def found(n,title,a,b,mask,mark,x,y,r,width,sz,rot,css='',palette='',c='@i',s='@p',offset=0):
 dep,i,w=lookup(6,n)
 label=['Optical size','Japanese ink','Binary face','Holographic type','Plant type','Industrial cut','Polished edge','Editorial series','Cinema type','Modernist print'][n%10]
 chars=['▒░■▀▪','123456789','-+:=|!','♡♢♧♤','草木雲雨','aeiou','XYZVWT','+○□◈','✵⁂*+','AENO'][n%10]
 # slot layouts for case, ring and cap
 align=['row','row-reverse','column','column-reverse'][n%4]
 layout=['space-between','space-around','space-evenly'][n%3]
 v=' '.join([str(z)for z in [-420,-310,840,620]])
 lab=letters(a,x,y,width,sz,c,s,8,rot,'class="run" paint-order="stroke fill"')
 shape=group(mask,'class="plate"')+lab+group(mark,'class="gauge"')
 src=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{ gsap }} from 'gsap';
  import {{ ScrambleTextPlugin }} from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {{
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({{repeat:-1,repeatDelay:.96}});
      for (const text of ['{b}','{a}']) {{
        reveal.to(type,{{scrambleText:{{text,chars:'{chars}',speed:.52}},duration:1.9,ease:'sine.inOut'}},'+=.76');
      }}
    }});
    return ()=>{{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();}};
  }}
</script>

<main class={{{{inverted:invert}}}}>
  <header>
    <h1>{title}</h1>
    <small>Type Foundry　/　{n+1:02}</small>
  </header>
  <figure>
    <svg viewBox="{v}" role="img" aria-label="{a} alternating with {b}" {{@attach engrave}}>
      {shape}
    </svg>
  </figure>
  <footer>
    <span>{a} → {b}</span>
    <button aria-pressed={{invert}} onclick={{()=>invert=!invert}}>{{invert?'Positive':'Negative'}}</button>
  </footer>
</main>

<style>
{theme_for(w,n*5+2,palette)}
  main {{isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:{layout};padding:5dvh 5vw;height:100dvh}}
  header,footer {{display:flex;gap:1.3em;align-items:center;justify-content:space-between}}
  header {{flex-direction:{align};text-align:{'center' if n%4>=2 else 'left'}}}
  h1 {{margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}}
  small {{font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}}
  span {{font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}}
  figure {{height:51dvh;position:relative;margin:0}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  .gauge,.plate {{transform-box:fill-box;transform-origin:center}}
  .inverted figure {{filter:invert(1) hue-rotate({n*67%360}deg)}}
  button[aria-pressed=true] {{background:@i;color:@p}}
  @media(min-width:970px) {{
    main {{display:grid;grid-template-areas:{['"copy type" "bar type"','"type copy" "type bar"','"type type" "copy bar"','"copy bar" "type type"'][n%4]};grid-template-columns:{['30% 70%','68% 32%','54% 46%','43% 57%'][n%4]};grid-template-rows:{['1fr auto','1fr auto','1fr auto','auto 1fr'][n%4]};gap:2dvh 0}}
    header {{grid-area:copy;flex-direction:{'column-reverse' if n%4<2 else 'row'};align-items:{'start' if n%4<2 else 'center'}}}
    h1 {{font-size:min({[5.7,5.3,4,3.4][n%4]}vw,10dvh)}}
    footer {{grid-area:bar;{'flex-direction:column;align-items:stretch' if n%4<2 else 'margin-left:4vw'}}}
    figure {{grid-area:type;height:100%}}
    span {{font-size:1.8vw}}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .gauge {{animation:tick {2.36+n%8*.33:.2f}s ease-in-out alternate infinite}}
    .plate {{animation:tick {4.14+n%5*.42:.2f}s ease-in-out alternate-reverse infinite;animation-delay:-1s}}
    figure {{transition:filter .54s}}
    @keyframes tick {{to{{transform:{pair(n)}}}}}
  }}
  {css}
</style>"""
 saveScene(dep,i,w,title,f'Create an animated foundry proof called {title}. Mechanically decode {a} into {b} using GSAP ScrambleText, with a toggle for negative film.',f'The metal proof shifts beneath the word as isolated symbols settle into a legible second state. Use {pair(n)} and a sinusoidal reveal in 390×844 and 1440×900 arrangements. Pin both strings in the accessible label.',src,['gsap','gsap/ScrambleTextPlugin'])
found(0,'Plinth Bold','PIER','PILE',path('M-373 171V-200H391V55H-144V171Z','@b'),rows(8,rect(-140,98,44,144,0,'@a'),69,0),0,45,0,704,258,0)
found(1,'Mori Ink','mizu','kaze',dot(-122,62,236,'@b')+dot(-2,-157,100,'@a'),wave('@i',132,5),14,80,0,618,257,8,'main{background:'+stage(2)+' @p}')
found(2,'Packet','TX00','RX01',bars()+rect(-307,-92,611,178,6,'@p'),rows(9,rect(-311,165,50,55,10,'@a'),71,0),-6,47,0,563,172,0,'header{border-top:.6rem solid @a;padding-top:1rem}')
found(3,'Vapour Soft','ice','gas',halo(31,315,'@a',3),dot(207,-166,97,'@c','@i',3)+rose(6,'@b').replace('path ','path transform="translate(-234 136) scale(.39)" '),0,89,0,505,316,-11,'h1{font-style:italic} figure{background:radial-gradient(@b,transparent 68%)}')
found(4,'Arum','Flora','Frond',translate(petal('@a',7),167,-18),translate(petal('@b',5),-192,103),22,21,0,672,239,14)
found(5,'Blunt Caps','ZAP','BAM',rose(14,'@a')+word('!',267,-98,231,123,'@b'),word('!',-266,213,243,148,'@b'),0,93,0,612,261,-7,'figure{background:'+stage(0)+';outline:2px solid;rotate:-3deg} h1{text-transform:uppercase}')
found(6,'Cold Plate','FAST','SLOW',rect(-326,-141,660,269,137,'@c','@a',21),halo(4,371,'@b',8),0,71,0,608,198,0,'figure{background:linear-gradient(42deg,@b,@p,@b);border-radius:50%}')
found(7,'Gesso','Roman','Italic',path('M-307 224V-71A263 197 0 0 1 220 -71V224Z','@b'),translate(rings(8,'@a',7),178,97),-12,-21,0,606,168,0,'figure{border-block:5px double @i}.run{font-style:italic}')
found(8,'Blue Hour','night','light',dust(93)+skyline('@b'),dot(237,-126,106,'@a'),-96,157,0,557,297,-19)
found(9,'Unit Grotesk','ABC','XYZ',rows(3,rect(-355,-250,187,480,0,'@b'),249,0),dot(-239,-181,85,'@a')+dot(240,183,85,'@a'),0,80,0,626,255,0)
found(10,'Margin','BOOK','PAGE',rect(-361,-242,722,460,0,'@i')+line('M0 -240V221','@p',7),rows(8,line('M-280 0H265','@p',7),0,23),12,-40,0,562,170,0,'figure{rotate:6deg}',c='@p',s='@i')
found(11,'Nebula','ultra','super',bundle('@a'),ray(9,dot(0,-228,36,'@i')),-8,91,0,659,227,-13,'main{background:'+stage(9)+' @p}')
found(12,'Two Hills','hill','mist',mountain()+sun('@a',120,-81,120),wave('@i',169,3),-17,101,0,428,329,0)
found(13,'Glide','UP','DN',rows(11,line('M-381 102L387 -188','@b',12),0,18),rows(3,path('M184 54L248 -61L312 54Z','@a'),0,91),-113,93,0,492,275,-19,'header{border-bottom:3px solid;padding-bottom:1rem}')
found(14,'Sweet Stem','bloom','fruit',line('M-398 254C153 51 -102 -312 398 -233','@b',38),ray(5,oval(13,-189,35,93,'@a')),0,74,0,642,212,11,'figure{border-radius:50%;background:'+stage(1)+'}')
found(15,'Axis Book','form','void',oval(0,0,327,239,'@c','@i',4),rows(6,oval(0,143,294,28,'none','@a',6),0,19),-17,31,0,498,203,0)
found(16,'Beam Text','WALL','DOOR',poles(18,'@b',52)+rect(-311,-136,620,238,0,'@p'),line('M-323 -190H327V188H-323Z','@i',6),-8,55,0,579,183,0,'figure{clip-path:polygon(2% 0,100% 24%,97% 100%,3% 88%)}')
found(17,'Dark Lens','Film','Dust',ray(37,path('M-8 -245H7V-100H-8Z','@b')),line('M-301 135H214L312 78','@a',12),-22,78,0,530,338,-8)
found(18,'Polar Axis','axial','orbit',rings(13,'@a',4),dot(221,-118,73,'@c','@i',5)+dot(-244,185,116,'@b'),0,52,0,601,191,-6,'main{background:'+stage(7)+' @p}')
found(19,'Heavy Slab','LOUD','MUTE',rect(-345,-203,581,306,0,'@a')+rect(-220,-77,579,290,0,'@b'),word('×',-261,249,217,191),9,79,0,667,206,0,'figure{rotate:11deg}h1{rotate:-4deg}')
found(20,'Oblique Cut','left','right',path('M-361 0L-59 -220V-108H346V96H-59V201Z','@a'),rows(3,dot(88,190,35,'@b'),98,0),28,58,0,503,208,0,'figure{rotate:-18deg}')
found(21,'Rail Display','PLAZA','BLOCK',skyline('@b')+bars('@a',5),rect(-361,139,723,32,6,'@i'),0,79,0,648,159,0)
found(22,'Ripple','Drop','Pool',rows(7,oval(0,-20,325,59,'none','@a',8),0,33),dot(134,-175,93,'@c'),0,41,0,466,242,-15,'main{background:'+stage(8)+' @p}')
found(23,'Petite','fern','rose',translate(ray(13,oval(0,-124,22,108,'@b')),-178,-55),translate(ray(8,oval(0,-83,28,88,'@a')),177,96),0,114,0,563,297,8)
found(24,'Solid State','010','101',rows(3,rect(-371,-169,222,326,28,'@i'),258,0),rows(9,rect(-358,-244,42,27,0,'@a'),83,0),0,93,0,687,306,0,'figure{background:'+stage(4)+'}',c='@p',s='@i')
