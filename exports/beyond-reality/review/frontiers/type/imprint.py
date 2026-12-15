from atlas import *
def imprint(n,title,wording,explain,lines,pattern,object,frame,offset,css='',colors=''):
 dep,i,w=lookup(9,n)
 fid=idcode(9,n)
 assert len(wording.split())==len(lines)
 stamps=''.join(word(z,x,y,size,width,'white','none',0,angle)for z,(x,y,size,width,angle)in zip(wording.split(),lines))
 edge=stamps.replace('fill="white" stroke="none" stroke-width="0"','fill="none" stroke="@i" stroke-width="3"')
 slot=['"rail type" "rail print" "rail print"','"print rail" "print type" "print type"','"type rail" "print print" "print print"','"print print" "type rail" "type rail"','"print type" "print rail" "print rail"'][offset]
 cols=['29fr 71fr','64fr 36fr','52fr 48fr','48fr 52fr','59fr 41fr'][offset]
 heights=['auto 1fr auto','1fr auto 1fr','auto 1fr 1fr','1fr auto auto','1fr auto auto'][offset]
 tiny=['"type" "print" "rail"','"print" "type" "rail"','"type" "rail" "print"'][n%3]
 mobrow=['auto 1fr auto','1fr auto auto','auto auto 1fr'][n%3]
 src=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  let lift=$state(false);
</script>

<main class={{{{lift}}}}>
  <h1>{title}</h1>
  <figure>
    <svg role="img" aria-label="{wording}" viewBox="-380 -300 760 600">
      <defs>
        <mask id="{fid}" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          {stamps}
        </mask>
      </defs>
      {object}
      <g mask="url(#{fid})">
        <rect x="-432" y="-331" width="864" height="662" fill="@i"/>
        <g class="print">{pattern}</g>
      </g>
      <g class="register">{edge}</g>
    </svg>
  </figure>
  <aside>
    <p>{explain}</p>
    <button aria-pressed={{lift}} onclick={{()=>lift=!lift}}>{{lift?'Set plate':'Lift plate'}}</button>
  </aside>
</main>

<style>
{theme_for(w,n*3+1,colors)}
  @property --press{fid} {{
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }}
  main {{display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:{tiny};grid-template-rows:{mobrow};padding:4dvh 5vw;gap:2.3dvh 3vw}}
  h1 {{grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}}
  aside {{grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}}
  p {{margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}}
  button {{min-width:32%;padding:.41em;min-height:7dvh}}
  figure {{grid-area:print;position:relative;overflow:hidden;margin:0;{frame}}}
  svg {{position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}}
  .register {{transform:translate({n%5+3}px,{n%9+6}px)}}
  .print {{translate:var(--press{fid}) {n-12}px}}
  .lift .register {{transform:translate({-57+n}px,{48-n*4}px) rotate({14-n*2}deg)}}
  .lift figure {{filter:hue-rotate(119deg)}}
  .lift button {{background:@i;color:@p}}
  @media(min-width:960px){{
    main {{grid-template-areas:{slot};grid-template-columns:{cols};grid-template-rows:{heights};gap:3dvh 4vw;padding:5dvh 4vw}}
    h1 {{font-size:min({[7,5.8,6.1,6.5,6.3][offset]}vw,11dvh)}}
    aside {{{'flex-direction:column;align-items:stretch;justify-content:space-around' if offset in(0,1,4)else 'align-self:center'}}}
    p {{font-size:min({[2.85,2.9,1.9,1.84,3][offset]}vw,5.4dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .register,figure {{transition:transform .67s ease-out,filter .62s}}
    .print {{animation:slide {3.16+n%8*.36:.2f}s ease-in-out alternate infinite}}
    @keyframes slide {{to{{--press{fid}:{[-142,134,99,-174][n%4]}px;transform:{pair(n+3)}}}}}
  }}
  {css}
</style>"""
 saveScene(dep,i,w,title,f'Turn “{wording}” into an experimental two-plate type print. {explain} Use an actual SVG text mask, animate a registered CSS property, and expose an alignment control.',f'Each heavy word cuts a clear stencil for moving ink. Keep the registration line and {pair(n+3)} motion independent. Fit the pattern as an illustration from 390×844 to 1440×900 and let reduced motion keep manual alignment.',src)
def broad(a=0,y=93,x=0):return [(x,y,338,666,a)]
def tall(a=0,b=0,s=247):return [(0,-17,s,614,a),(0,199,s,621,b)]
def strands():return rows(23,line('M-445 -242Q-24 -99 421 -268','@a',13),0,27)
def lace():return repeat(18,line('M-401 -223L-155 81L43 -152L382 253','@p',11),sh(0,29))
def sh(a,b):return f"'translate('+(j*{a})+' '+(j*{b})+')'"
imprint(0,'Cold Cast','ALLOY','Cold metal collects a second skin.',broad(-13),bundle('@a'),rect(-312,-202,617,352,154,'@b'),'background:linear-gradient(43deg,@c,@b,@p,@b);border-radius:50%',4)
imprint(1,'Shock Value','BIG BANG','Noise punches through twin slabs.',tall(6,-6),poles(29,'@b',33),rose(10,'@a'),'background:@p;outline:5px solid;rotate:5deg',2,'h1{text-transform:uppercase}')
imprint(2,'Reel Burn','End','Heat opens the last frame.',broad(8,148,-9),dust(346,'@p')+sun('@a',17,63,171),rows(5,rect(-328,-247,670,65,4,'@b'),0,113),'border-radius:2rem;background:radial-gradient(@a,transparent 70%)',1,'svg{font-style:italic}')
imprint(3,'Gilt Edge','Art Folio','A ribbon of gold crosses a proof.',[(0,-5,265,362,0),(0,162,178,615,0)],bars('@b',24),oval(0,0,229,262,'@c')+dot(147,147,79,'@a'),'outline:1px solid;outline-offset:-1rem',0)
imprint(4,'Modern Set','DIN','A diagonal cut splits the capitals.',broad(-21),path('M-478 -162L430 196L444 313L-466 -22Z','@a'),rect(-355,-239,250,462,0,'@b'),'border-bottom:3rem solid @a',3,'h1{text-transform:uppercase}')
imprint(5,'Signal Loss','ECHO','A weak return breaks into squares.',[(0,71,211,701,0)],loop(101,'<rect x={j*37%808-422} y={j*79%322-144} width="63" height="18" fill="@b"/>'),rings(8,'@a',4,33),'background:'+stage(4),4,'svg{font-style:italic}figure{outline:1px solid}')
imprint(6,'Masonry','WALL','Brick courses shift beneath the type.',broad(0),rows(10,line('M-491 -289H452','@p',18),0,63)+poles(8,'@a',158),path('M-321 240V-44Q0 -386 321 -44V240Z','@b'),'background:'+stage(2)+';border-radius:50% 50% 0 0',1)
imprint(7,'Pearl Jam','POP','Interference turns into bubbles.',[(0,162,429,644,7)],rings(22,'@c',13,26),dot(-169,-107,108,'@a')+dot(93,99,176,'@c'),'background:conic-gradient(@p,@a,@b,@p);border-radius:0 12rem',3)
imprint(8,'Tea Paper','Cha','Leaves stain a delicate proof.',broad(11,104),petal('@a',5),sun('@b',-135,-41,168)+line('M-341 151Q-231 97 300 176','@a',9),'border-block:2px solid @i',0,'h1{font-style:italic}')
imprint(9,'Stem Press','Rose hip','A berry leaves its shape behind.',[(0,11,236,682,-6),(42,176,201,427,9)],ray(8,oval(0,-177,34,180,'@c')),dot(221,71,139,'@a')+dot(-171,-102,157,'@b'),'border-radius:0 50%;background:'+stage(5),2)
imprint(10,'Twin Steel','12 34','Linked weights exchange places.',[(-161,21,334,312,-8),(148,191,327,327,6)],halo(16,241,'@a',19),rect(-235,-236,469,464,78,'@c','@b',41),'background:linear-gradient(135deg,@b,transparent);rotate:-6deg',1)
imprint(11,'Exit Sign','AUS','An arrow slices through the station sign.',broad(),path('M-357 -38H98V-117L307 0L98 123V41H-357Z','@a'),rect(-305,-218,597,438,14,'@b'),'background:@a;border-left:5rem solid @i',4,'h1{text-transform:uppercase}')
imprint(12,'Crash Test','NO GO','Hazard stripes split at the fold.',tall(-9,8,315),group(poles(22,'@a',42),'transform="rotate(31)"'),line('M-310 -229L303 219M316 -211L-289 244','@b',69),'background:@p;rotate:5deg',2,'svg{font-style:italic}')
imprint(13,'Private Eye','Spy','A pupil scans the title.',broad(-4),dot(-131,13,126,'@a')+dot(-81,-36,39,'@p'),oval(0,0,327,208,'@b')+dust(51),'background:radial-gradient(@b,transparent 67%)',0,'h1{font-style:italic}')
imprint(14,'Type Rule','serif','A measure of the small details.',[(0,78,275,571,0)],rows(33,rect(-486,-302,13,582,1,'@b'),31,0),rows(13,line('M-324 188V241','@a',5),57,0)+dot(117,-114,116,'@c'),'outline:5px double @b;outline-offset:-6px',3)
imprint(15,'Arc Minute','360°','An angle becomes a field of bearings.',[(0,107,288,669,0)],ray(41,path('M0 0L-21 -422H18Z','@a')),rings(3,'@b',6,126)+line('M-388 0H386M0 -300V300','@b',2),'background:'+stage(2),1,'h1{text-transform:uppercase}')
imprint(16,'Portal Type','IN OUT','Sunlight crosses a concrete doorway.',[(-121,-32,214,356,0),(0,219,259,601,0)],path('M-263 317L158 -344H403L118 352Z','@b'),rect(-269,-255,325,509,9,'@a')+rect(135,-258,146,516,4,'@c'),'background:@p;border-bottom:3rem solid @b',4)
imprint(17,'Night Vine','Ivy','A vine finds the counter of a letter.',broad(-17),lace(),ray(10,oval(0,-136,57,116,'@b')),'border-radius:49%;background:@a',2)
imprint(18,'Fine Rain','Rain','The first downpour spreads the ink.',broad(12),wave('@a',-306,22),rows(9,oval(0,136,166,39,'none','@b',6),0,12)+dot(-126,-141,111,'@c'),'background:'+stage(9),3,'svg{font-style:italic}')
imprint(19,'Silk Shift','Aura','Three soft bands change places.',[(0,102,374,656,-18)],strands(),halo(14,239,'@c',5),'background:linear-gradient(34deg,@p,@a,@b);border-radius:50% 0',1)
imprint(20,'Flash Bulb','Flash','Silver salts flare under a lamp.',broad(-21,81),rose(28,'@a'),dust(78)+shine('@b'),'border-block:3rem solid @b',0,'svg{font-style:italic}')
imprint(21,'Faded Seal','Wax','The seal warms in a hand.',broad(9,128),repeat(19,oval(0,0,101,262,'none','@b',13),"'rotate('+(j*13)+')'"),burst(0,0,252,202,18,'@a'),'background:'+stage(4),3)
imprint(22,'Overprint','CM YK','Colour plates lose their registration.',tall(0,0),dot(137,0,179,'@a')+dot(-137,0,146,'@b'),path('M-340 0L0 -276L330 0L0 278Z','@c'),'background:linear-gradient(to right,@a 24%,@p 24%,@p 78%,@b 78%)',4)
imprint(23,'Deep Cut','RIP','A torn edge interrupts a headline.',broad(-10),path('M-401 31L-117 -24L-188 64L288 -67L195 4L397 -29L413 145H-407Z','@a'),bars('@b',4),'background:@p;outline:1rem solid @b;outline-offset:-1rem',0,'h1{text-transform:uppercase}')
imprint(24,'Flux Line','MELT','Slender reflections run like mercury.',broad(1,93),rows(16,oval(-388,-11,14,204,'@c'),51,0),path('M-402 209Q-147 -312 21 -71T436 -199V308H-412Z','@b'),'background:linear-gradient(@p,@a);border-radius:16rem 16rem 0 0',2)
