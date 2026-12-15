<script lang="ts">
 import {sites,type Site} from '../catalog'
 import {photo,url} from '../site'
 let {s}:{s:Site}=$props()
 const treatments=['Spiral','Span','Orbit','Arch','Fold','Mosaic','Mirror','Wave','Prism','Flight']
 let pick=$state(0), sign=$state(1)
 let active=$derived(sites[s.seed-s.variant+(s.variant+pick)%10])
 let count=$derived(String(pick+1).padStart(2,'0'))
 function advance(d:number){
  sign=Math.sign(d)||1
  pick=(pick+d+10)%10
 }
 function turn(e:KeyboardEvent){
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
 }
 function gesture(node:HTMLElement){
  let start=0,height=0,id=-1
  const down=(e:PointerEvent)=>{if(e.isPrimary){start=e.clientX;height=e.clientY;id=e.pointerId}}
  const up=(e:PointerEvent)=>{
   if(id!==e.pointerId)return
   id=-1
   const dx=e.clientX-start
   if(Math.abs(dx)>Math.max(42,Math.abs(e.clientY-height)))advance(dx<0?1:-1)
  }
  node.addEventListener('pointerdown',down)
  window.addEventListener('pointerup',up)
  return ()=>{node.removeEventListener('pointerdown',down);window.removeEventListener('pointerup',up)}
 }
</script>
<section class={'passage mode'+s.style} style:--sign={sign} data-step={pick} style:--dial={pick*-36+'deg'}>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <header><span class="pin"></span>{s.direction} <span class="plate"> {treatments[s.style]} &nbsp; / &nbsp; {s.number}</span></header>
 <h1 style:--chars={Math.max(s.name.length,4)}>{s.name}</h1>
 <div class="viewer" {@attach gesture}>
 <div class="tracer" aria-hidden="true"></div>
 {#key pick}
 <figure>
 {#if s.style===5||s.style===8}
 <div class="tiles" class:glass={s.style===8} role="img" aria-label={active.alt}>
 {#each Array(9) as _,i (i)}
 <i style:--i={i} style:--x={i%3} style:--y={Math.floor(i/3)}><img draggable="false" src={photo(s,pick)} alt=""/></i>
 {/each}
 </div>
 {:else}
 <img draggable="false" src={photo(s,pick)} alt={active.alt}/>
 {/if}
 </figure>
 {/key}
 {#each [-1,1] as d (d)}
 <button class="satellite" class:prev={d<0} aria-label={d<0?'Previous photograph':'Next photograph'} onclick={()=>advance(d)} onkeydown={turn}>
 {#key pick}<img draggable="false" src={photo(s,pick+d)} alt=""/>{/key}
 </button>
 {/each}
 </div>
 <footer>
 <div class="tools">
 <button class="control" aria-label="Step back" onclick={()=>advance(-1)} onkeydown={turn}>←</button>
 <span class="meter">{count}<small>/ 10</small></span>
 <button class="control" aria-label="Step forward" data-action onclick={()=>advance(1)} onkeydown={turn}>→</button>
 </div>
 <a href={url(active,true)} aria-live="polite">{active.name} ↗</a>
 </footer>
</section>
<style>
.passage{position:relative;isolation:isolate;min-height:max(100dvh,660px);display:grid;grid-template-rows:auto auto 1fr auto;gap:16px;overflow:clip;background:#151718;color:#fffef9;padding:0 var(--gap) 26px;--w:min(65vw,46dvh);--radius:0;--drift:18%;--off:2%;--tilt:0deg}
.passage:before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#090e17c7,#10172067 46%,#08090be8);z-index:-1;backdrop-filter:blur(8px)}
header,.tools,footer,.meter{display:flex;align-items:center}
header{gap:10px;padding-right:60px;height:74px;font:500 clamp(14px,1.35vw,24px) Archivo;letter-spacing:-.025em}
.pin{width:15px;height:15px;background:var(--accent);border-radius:50%;box-shadow:inset 0 0 0 4px #0002}
.plate{margin-left:auto;display:none}
.plate,small{font:500 clamp(11px,1vw,15px) Mono;letter-spacing:.04em;text-transform:uppercase}
.passage h1{font:540 min(calc(110vw / var(--chars)),22vw,14dvh)/.94 Bricolage;letter-spacing:-.082em;text-align:center;position:relative;z-index:3;pointer-events:none}
.viewer{position:relative;isolation:isolate;display:grid;align-items:center;justify-items:center;perspective:1200px;touch-action:pan-y;user-select:none;cursor:grab}
.viewer:active{cursor:grabbing}
figure,.satellite,.tracer{grid-area:1/1;margin:0}
figure{width:var(--w);height:min(43dvh,92vw);max-height:100%;overflow:hidden;border-radius:var(--radius);transform-origin:50% 50%;box-shadow:0 12px 60px #0005;animation:enter 1.1s var(--ease) both;z-index:1;background:#201f1d}
img,.tiles{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
figure img{animation:focus 1.3s var(--ease) both}
@keyframes focus{from{transform:scale(1.22)}}
@keyframes enter{from{opacity:.45;transform:translate(calc(var(--sign) * var(--drift)),var(--off)) rotate(calc(var(--sign) * var(--tilt))) scale(.82)}}
.passage .satellite{--d:1;padding:0;width:clamp(56px,17vw,27dvh);height:min(24vw,26dvh);overflow:hidden;border-radius:var(--radius);transform:translate(calc(var(--d) * min(40vw,56dvh)),var(--off)) rotate(calc(var(--d)*var(--tilt)));box-shadow:0 12px 34px #0003;z-index:2}
.satellite.prev{--d:-1}
.satellite img{animation:fade .9s var(--ease) both}
@keyframes fade{from{opacity:.15;transform:scale(.88)}}
.tracer{width:min(84vw,65dvh);aspect-ratio:1;border-radius:50%;border:1px solid #fffa;position:absolute;transform:rotate(var(--dial));transition:transform 1.4s var(--ease)}
.tracer:before,.tracer:after{content:'';width:12px;height:12px;background:var(--accent);border-radius:50%;position:absolute;top:50%;left:0;translate:-50% -50%}
.tracer:after{left:100%}
footer{justify-content:space-between;gap:10px;flex-wrap:wrap;border-top:1px solid #fff6;padding-top:15px}
.tools{gap:10px}
.passage .control{border-radius:50%;border:1px solid #fff8;font:22px Archivo}
.meter{font:500 clamp(20px,2.6vw,42px) Mono;gap:8px}
.passage footer a{font:500 clamp(15px,1.7vw,30px) Archivo;letter-spacing:-.04em;overflow-wrap:anywhere}
.mode0{--tilt:26deg;--radius:50%;--drift:0%;--off:-8%}
.mode0 figure,.mode2 figure,.mode9 figure{height:var(--w)}
.mode0 figure{animation-name:spiral}
@keyframes spiral{from{opacity:.2;transform:rotate(calc(var(--sign)*70deg)) scale(.2)}}
.mode1{--radius:2px;--drift:85%}
.mode1 .tracer,.mode5 .tracer,.mode8 .tracer{display:none}
.mode1 figure,.mode6 figure,.mode7 figure{width:min(72vw,84dvh);height:min(46dvh,60vw)}
.mode2{--radius:50%;--tilt:18deg;--drift:84%;--off:28%}
.mode2 .tracer{border-style:dashed}
.mode2 figure{transform-origin:50% 170%}
.mode3{--radius:50% 50% 0 0 / 39% 39% 0 0;--drift:0%;--off:18%}
.mode3 figure{animation-name:arch}
@keyframes arch{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
.mode4{--tilt:12deg}
.mode4 figure{transform-origin:left center;animation-name:fold}
@keyframes fold{from{opacity:.15;transform:rotateY(-77deg)}}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr)}
.tiles i{position:relative;overflow:hidden;animation:tile .8s calc(var(--i)*.05s) var(--ease) both}
.tiles i img{position:absolute;width:300%;height:300%;left:calc(var(--x)*-100%);top:calc(var(--y)*-100%);animation:none}
@keyframes tile{from{opacity:0;transform:scale(.44) rotate(15deg)}}
.mode6 figure{animation-name:mirror}
@keyframes mirror{from{opacity:.35;transform:rotateX(85deg)}}
.mode7 figure{animation-name:wave}
@keyframes wave{from{clip-path:ellipse(20% 0% at 50% 100%)}to{clip-path:ellipse(160% 160% at 50% 100%)}}
.glass i{animation-name:prism}
@keyframes prism{from{opacity:.1;transform:translateY(calc((var(--x) - 1)*65%)) rotateY(85deg)}}
.mode9{--radius:50% 50% 47% 47%/48% 48% 54% 54%;--off:-30%;--drift:10%;--tilt:9deg}
.mode9 figure{animation-name:fly}
@keyframes fly{from{opacity:.1;transform:translateY(55%) scale(.55)}}
:is(.mode3,.mode6,.mode9) h1{font-family:Instrument;letter-spacing:-.045em;font-weight:400;font-style:italic}
@media(min-width:768px){
 .plate{display:block}
 .passage{padding-bottom:32px;gap:8px;--w:min(52vw,51dvh)}
 .passage h1{font-size:min(calc(121vw / var(--chars)),18vw,16dvh)}
 .passage .satellite{width:clamp(110px,16vw,27dvh)}
 footer{padding-top:24px}
 .tools{gap:24px}
}
@media(min-width:1120px) and (min-aspect-ratio:7/5){
 .passage{grid-template-rows:auto 1fr auto;--w:min(45vw,63dvh)}
 .passage h1,.viewer{grid-area:2/1;align-self:center}
 .passage h1{font-size:min(calc(124vw / var(--chars)),23vw,28dvh);text-shadow:0 4px 28px #0004;mix-blend-mode:normal}
 .viewer{height:100%}
 figure{height:69dvh}
 .mode0 h1,.mode2 h1,.mode9 h1{mix-blend-mode:difference}
 .mode1 figure,.mode6 figure,.mode7 figure{height:61dvh}
}
@media(hover:hover) and (pointer:fine){
 .control:hover{background:#fff;color:#191918}
 .satellite{transition:scale .6s var(--ease)}
 .satellite:hover{scale:1.06}
}
</style>
