from art import *
def stage(i,row):
 name,desc,pal,n,shape,angle,view=row
 dep,num,wid=locate('scrolls',i)
 scroll=dep==2
 s="""<script lang="ts">
 import type { Attachment } from 'svelte/attachments';
 let progress=$state(0);
 CONTROL
 const float:Attachment<SVGElement>=layer=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(ROTdeg)'}],{duration:DURATION,iterations:Infinity});
   const sync=()=>{
     if(reduce.matches||document.hidden)orbit.pause();else orbit.play();
   };
   sync();
   reduce.addEventListener('change',sync);
   document.addEventListener('visibilitychange',sync);
   return ()=>{
     reduce.removeEventListener('change',sync);
     document.removeEventListener('visibilitychange',sync);
     orbit.cancel();
   };
 };
</script>
<main TRACK>
 <article style:--phase={progress}>
   <header><strong>Plate　NO</strong><span>EDITION</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="DESC">
     <circle cx="300" cy="300" r="285" fill="none" stroke="~3" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(COUNT) as _,i (i)}
         <g transform={'rotate('+(i*360/COUNT)+' 300 300)'}>
           <g class="blade">SHAPE</g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="~3"/>
     <circle cx="300" cy="300" r="8" fill="~0"/>
    </svg>
   </figure>
   <section><h1>TITLE</h1><p>DESC</p></section>
   <footer>ACTION<output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from ~0 l c h);color:~3;font:500 16px/1.4 system-ui;min-height:HEIGHTdvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid #ffffff47;padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,~2 calc(var(--phase)*100%),#ffffff36 0)}
 output{order:2;text-align:right;width:4ch}
 BUTTON
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*ANGLEdeg)) translateY(calc(var(--phase)*-21px))}
 h1{font:FONTWT clamp(2rem,MOBvw,9rem)/.94 'FONTFACE',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(DESKvw,15dvh)}
   ALT
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>"""
 if scroll:
    ctl="""const track:Attachment<HTMLElement>=host=>{
   const read=()=>{
     const b=host.getBoundingClientRect();
     progress=Math.max(0,Math.min(1,-b.top/Math.max(1,b.height-innerHeight)));
   };
   read();
   window.addEventListener('scroll',read,{passive:true});
   window.addEventListener('resize',read);
   return ()=>{
     window.removeEventListener('scroll',read);
     window.removeEventListener('resize',read);
   };
 };"""
    btn='';act='<span>Scroll to turn ↓</span>'
 else:
    ctl=''
    btn="""button{background:~3;color:~0;border:0;border-radius:48px;min-height:48px;font:650 1rem system-ui;padding:0 1.42rem;cursor:pointer}
 @media(prefers-reduced-motion:no-preference){.field,.blade{transition:transform 1.1s cubic-bezier(.7,.04,.13,1)}}"""
    act="""<button aria-expanded={progress===1} onclick={()=>progress=1-progress}>{progress?'Fold screen':'Unfold screen'}</button>"""
 alt=['section{text-align:right;justify-self:end}p{margin-left:auto}', 'figure{grid-column:2;grid-row:2}section{grid-row:2;grid-column:1}', 'figure{grid-column:2;grid-row:2}section{align-self:end;grid-row:2;grid-column:1;padding-bottom:7dvh}', 'section{align-self:start;padding-top:6dvh}', 'section{border-left:2px solid;padding-left:2em}', 'figure{grid-column:2;grid-row:2}section{grid-row:2;grid-column:1;text-align:center}p{margin-inline:auto}'][view]
 variants={
 0:('f9b853 942820 291629 201123','<path fill="~1" d="M28 124H162L197 55H391L431 124H572Q597 124 597 151V481Q597 508 570 508H27Q3 508 3 481V151Q3 124 28 124"/><path fill="~0" d="M34 157H133V219H34Z"/><circle cx="300" cy="300" r="202" fill="#ffe9bb"/>','translate(93 93) scale(.69)'),
 1:('13335a 326faf f8ad44 fffff1','<rect x="50" width="500" height="595" rx="248" fill="~1"/><path fill="~2" d="M50 318L149 207L211 305L319 139L436 291L497 226L550 289V361H50Z"/><path fill="~0" d="M50 328H550V356A250 240 0 0 1 50 356Z"/><circle cx="300" cy="315" r="187" fill="~0" stroke="~3" stroke-width="3"/>','translate(112 127) scale(.625)'),
 3:('f8f3d3 1c594a e66528 142a22','<path fill="~1" d="M277 565Q4 601 19 373Q243 348 277 565M323 565Q584 594 578 335Q325 386 323 565"/><path d="M300 570V250M298 552L89 439M300 541L511 417" fill="none" stroke="~2" stroke-width="12"/>','translate(109 -5) scale(.64)'),
 8:('2a2130 b6844d eb8443 fff1a1','<path fill="none" stroke="~3" stroke-width="6" stroke-dasharray="10 7" d="M37 127Q25 10 157 10H441Q564 10 564 129L413 496Q304 678 188 501Z"/><circle fill="~1" cx="157" cy="130" r="86"/><circle fill="~2" cx="434" cy="130" r="86"/><path fill="~0" d="M106 79H206V179H106ZM392 88H476V172H392Z"/>','translate(112 207) scale(.63)'),
 9:('efded7 842840 ed5227 27182c','<path fill="~1" d="M300 0L600 300L300 600L0 300Z"/><path fill="~0" d="M300 75L525 300L300 525L75 300Z"/>','translate(96 96) scale(.68)'),
 10:('efe1ff 9f628e d64e66 291436','<path d="M300 84V514Q300 603 382 570Q407 559 401 535" fill="none" stroke="~3" stroke-width="18"/><path fill="~1" d="M140 550L116 602H482L457 550Z"/>','translate(46 -9) scale(.84 .66)'),
 5:('722149 c24567 f9b138 fff3c0','<path fill="~2" d="M20 208L183 342L300 155L427 343L580 200L497 538L117 538Z"/><path fill="~1" d="M103 467H512L499 508H113Z"/><circle fill="~3" cx="20" cy="207" r="19"/><circle fill="~3" cx="580" cy="207" r="19"/>','translate(134 -25) scale(.56)'),
 17:('edeafd 27204c 6343b3 161845','<path fill="~2" d="M21 228L225 23H571V370L379 578H21Z"/><path fill="~0" d="M21 311L311 23H337L21 337M245 578L571 252V281L275 578"/>','translate(87 87) scale(.71)'),
 18:('fff0cd 9d2052 fb6673 382043','<path fill="~1" d="M3 232L286 315L87 574L64 464L4 490L203 316L2 351ZM580 37L306 313L584 537L577 413L600 395L403 304L599 158Z"/>','translate(66 66) scale(.78)'),
 19:('1b2151 334bcc 99e2ff f0f8ff','<path fill="~1" d="M32 513L166 112L252 320L393 54L565 513Z"/><path fill="~2" d="M396 54L405 513H570ZM166 113V513H35Z"/>','translate(172 227) scale(.43)'),
 21:('efd5bf 79102e 923639 2a1527','<path stroke="#305837" stroke-width="13" fill="none" d="M368 74Q158 322 273 532"/><path fill="#43765c" d="M335 152Q138 172 127 12Q296-7 335 152M241 358Q262 240 522 225Q517 331 241 358"/><path fill="~2" d="M150 463H380L346 593H183Z"/>','translate(198 -28) scale(.56)'),
 24:('f1be3a b5331f 9e2d25 300e29','<path fill="~3" d="M67 598V245A233 233 0 0 1 533 245V598Z"/><path fill="#fffbd7" d="M97 556V245A203 203 0 0 1 503 245V556Z"/><path fill="~0" d="M97 556L465 121L503 245L503 556Z"/>','translate(92 19) scale(.7)'),

 }
 if i in variants:
    pal,decor,offset=variants[i]
    s=s.replace('     <circle cx="300" cy="300" r="285"', '     '+decor+'\n     <g transform="'+offset+'">\n     <circle cx="300" cy="300" r="285"').replace('    </svg>', '     </g>\n    </svg>').replace('#ffffff47','color-mix(in oklch,~3 34%,transparent)').replace('#ffffff36','color-mix(in oklch,~3 20%,transparent)')

 for k,v in {'CONTROL':ctl,'TRACK':'{@attach track}' if scroll else '', 'ACTION':act,'EDITION':'Scroll studies' if scroll else 'Folding screens','HEIGHT':'250' if scroll else '100','NO':str(i+1).zfill(2),'BUTTON':btn,'DESC':desc,'COUNT':str(n),'SHAPE':paint(shape),'ROT':str(360 if i%2 else -360),'DURATION':str(19000+(i%8)*2300),'ANGLE':str(angle),'MOB':str(round(min(17,109/len(name)),2)),'DESK':str(round(min(12,51/max(map(len,name.split()))),2)),'ALT':alt}.items():s=s.replace(k,v)
 write(dep,num,'scrolls',name,wid,'Build an interactive rotating screen. '+desc+(' Pin the drawing and let scrolling unfold its elements.' if scroll else ' Add an accessible button to fold and unfold it.'),desc+' Layer a constant-speed Web Animations rotation with '+('a clamped scroll fraction' if scroll else 'an eased binary transition')+' applied at the hinge of each blade.',colorize(s,pal.split()),font=[0,9,2,1,6,5,0,7,8,4][wid])
rows=[
('Copper iris','A shutter opens one copper leaf at a time.','270e18 913021 f57b24 fff3a9',17,'1300 300Q173 122 291 28L340 115Z;2300 300L291 28L340 115Z;3(294 72 9',71,2),
('Astrolabe','An articulated compass follows the horizon.','101831 22539a 44cbd2 f5e6b4',12,'1294 299L273 106L300 30L327 106L306 299Z;2300 227V41L315 107Z;-33300 38L300 196;3(300 220 11',-112,0),
('Scallop','A scallop shell fans out in the sun.','2b123d 872761 ed6484 ffd898',19,'1300 302Q215 73 299 40Q371 76 300 302;2300 302Q216 83 299 40Q271 93 300 302;-32300 250V72',43,3),
('Seed bank','A seed pod releases a constellation of beads.','0a261e 256d53 a6c655 f4ecb7',21,'1295 298L269 118L310 58L319 150Z;2(300 117 23;3(300 60 12;3(300 182 7;2(300 202 6',-75,1),
('Control dial','A bank of gauges rotates around the pilot light.','071c28 065e79 099fb5 ffcb6f',9,'1294 298V129H308V298Z;1(300 111 56;0(300 111 45;2(300 111 36;0(300 111 23;3300 121L312 67L308 126Z',135,5),
('Crown royal','A jester’s crown turns into a gleaming sun.','23112a 8c235e f54758 ffc559',11,'1300 294L240 158L300 19L358 158Z;2300 294V19L358 158Z;3(300 47 11;3(299 195 21',-92,4),
('Wave press','A wave of cobalt ink opens around a central pin.','091337 2843a9 549ffb fff0bb',13,'1300 299Q147 181 307 69Q340 27 371 61Q209 112 300 299;2300 299Q200 124 336 66Q238 148 300 299;3(340 53 8',116,0),
('Cicada','An emerald wing unfolds along a delicate vein.','161d20 147769 36d8a7 ffe290',8,'1301 298Q156 135 297 28Q463 119 301 298;2310 266Q394 102 297 28Q347 120 310 266;-32301 291L297 35M282 147L230 102M301 207L362 118',-47,2),
('Pulley','Wheels of brass drive an endless chain.','29191a 8b4530 e0a34c fffadc',6,'1(300 167 68 123;0(300 167 51 108;2(300 107 43;0(300 107 27;3(300 107 9;2(300 209 36;3(300 209 14',-163,3),
('Oxide','A rust-red lattice shifts into alignment.','1a1019 a33c34 f96943 ffeebe',27,'1294 286L266 89L303 27L315 226Z;2300 285L303 27L315 226Z;-32297 51L291 159',87,1)]
for i,row in enumerate(rows):stage(i,row)
more=[
('Sugar glass','Thin petals of spun candy fold like a paper umbrella.','37132d bd2564 f48696 fff9aa',16,'1300 300L242 90L358 84Z;2311 239L242 90L300 28L358 84Z;3300 26L358 84L299 73Z',-67,5),
('Satellite','Folding solar collectors catch the light.','121635 3d4e9b 687ffa f7bf53',10,'1292 295V64H309V295Z;2247 68H353V184H247Z;-32248 106H353M248 144H353M300 68V183;3(300 218 11',109,1),
('Hemlock','A whorl of needles springs from a seed.','0f2019 28553c 86b347 fcea87',31,'1298 292L259 109L305 36Z;2303 283L307 86L330 133Z;3(304 69 5',-119,3),
('Heliostat','Six glass mirrors chase an invisible star.','21172e 853a83 e99ec1 fef3cb',6,'0294 293V149H308V293Z;1196 141L233 46H363L397 141L300 222Z;2233 46L300 222L363 46L300 105Z;3300 222L396 141L377 88Z',61,0),
('Acrobat','Aerialists in bright suits swing around a miniature trapeze.','271420 a12338 f44829 fff384',12,'-34260 48L300 136L338 48;2(300 97 15;1292 119L278 186L300 199L321 185L309 119Z;-29298 193L268 259M302 193L328 246',-112,4),
('Kestrel','A wing folds into a sunburst of bronze feathers.','201624 843b26 e98735 f9de95',14,'1300 289Q155 86 328 40Q304 164 300 289;2300 289Q219 73 328 40Q250 103 300 289;-32300 274L295 116',82,2),
('Diatom','A microscopic organism unfurls a ring of perforated fins.','071f25 04646a 41cbc2 f1fa82',22,'1(300 161 30 110;2(300 78 11;0(300 115 16;0(300 165 18;0(300 210 13;3(300 243 8',-145,0),
('Rendezvous','Four mechanical arms carry bright rings into alignment.','191233 493cc0 9a94fe ffa76c',4,'1273 295V93H327V295Z;2(300 127 89;0(300 127 57;3(300 127 30;1(300 127 18;3(300 261 7',146,5),
('Satin bow','Lengths of satin tighten into a pinwheel.','210e15 951832 f65544 ffdb98',9,'1300 298C24 139 377 -19 317 192L298 275Q355 17 300 298;2300 298Q55 160 318 72Q168 125 300 298;3(310 90 7',-98,1),
('Obelisk','Dark blue crystal spires pivot out of the stone.','090e27 27316f 3985f6 ebedd6',13,'1300 289L248 166L285 43L331 151Z;2285 43L331 151L300 289Z;3285 43L271 145L249 166Z',49,4),
('Capillary','Fine copper loops sweep open like a feather fan.','22141a 773038 e07338 f9c170',24,'-26300 276C135 183 257 54 300 56Q373 122 300 276;-33300 242Q244 177 276 78;1(300 83 14',-73,2),
('Poinsettia','An origami blossom opens to reveal its gold center.','231627 831840 d8344e ffcd69',8,'1300 300L184 152L292 44L384 149Z;2292 44L300 300L384 149Z;3300 295L248 178L349 178Z',86,3),
('Transit map','Color-coded routes diverge from a central terminus.','14232a 137b77 e05633 f7e9bd',13,'-29300 300L291 216L245 174L244 80;-19300 300L314 169L286 99V40;3(244 80 12;3(286 39 11;3(245 174 10;3(314 167 8',-75,0),
('Slip knot','Woven loops tighten around the heart of a knot.','16182c 5133a8 b15fc6 f7cf97',11,'-29300 280C99 72 408 30 288 279;-39300 272Q412 188 330 89;1(313 105 21',-139,1),
('First light','A radiant window opens on rows of lemon-yellow glass.','281830 7d354e ef7d21 fff683',26,'1292 285L269 86L303 22L327 86L309 285Z;2302 254L303 22L327 86Z;3290 121L302 41L313 121Z',96,5)]
for i,r in enumerate(more,10):stage(i,r)
