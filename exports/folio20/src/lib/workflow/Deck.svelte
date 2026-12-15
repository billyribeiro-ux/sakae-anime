<script lang="ts">
 import {Easing} from 'waapi-easing'
 import {paint} from './paint'
 import type {Args} from './record'
 let {score:s,progress,paused}:Args=$props()
 let selected=$state(2),flipped=$state(-1),spread=$state(true)
 let order=$state([0,1,2,3,4])
 let ease=$derived(new Easing(.21,.75,.18,.99).string)
 function draw(c:HTMLCanvasElement,i:number){paint(c.getContext('2d')!,s,i)}
 function promote(){
   order=[selected,...order.filter(i=>i!==selected)]
 }
</script>
<div class="desk" style:--ease={ease}>
 <div class="label"><h1>{s.title}</h1><div class="micro">Itinerary / {s.place}</div></div>
 <div class="fan enter">
  {#each order as i,j (i)}
   {const k = $derived(j-2)}
   <button class="card" aria-label={'Flip '+s.series[i].name} aria-pressed={flipped===i} style:z-index={selected===i?6:j} style:transform={'translate(-50%,-50%) translateX('+(spread?k*(31+progress*8):k*2)+'%) translateY('+((selected===i?-6:0)+(spread?k*k*3:0))+'%) rotate('+(spread?k*(4+s.layout+progress*3):k*1.5)+'deg) rotateY('+(i===flipped?180:0)+'deg)'} onclick={()=>{selected=i;flipped=i===flipped?-1:i}}>
    <canvas width="1000" height="1500" {@attach (c)=>draw(c,i)}></canvas>
    <span class="back"><span class="micro">{s.item} {i+1}</span><strong>{s.series[i].name}</strong><span>{s.series[i].cap} {s.unit}</span></span>
   </button>
  {/each}
 </div>
 <footer>
  <button onclick={()=>spread=!spread}>{spread?'Stack':'Fan out'}</button>
  <button onclick={()=>{selected=order[(order.indexOf(selected)+1)%5];flipped=-1}}>Next card</button>
  <button class="fill" onclick={promote} disabled={selected===order[0]}>Move to first</button>
 </footer>
</div>
<style>
 .desk{display:grid;grid-template-rows:auto minmax(260px,1fr) auto;height:100%;padding-block:20px}
 .label,footer{display:flex;justify-content:space-between;align-items:center}
 .label{flex-wrap:wrap;gap:12px}
 .fan{position:relative;container-type:size;perspective:1700px}
 .fan button.card{display:block;position:absolute;top:50%;left:50%;padding:0;width:min(29cqw,42cqh);aspect-ratio:2/3;transform-style:preserve-3d;transition:transform .65s var(--ease);box-shadow:0 12px 30px #130d222b}
 canvas,.back{border:5px solid var(--ink);width:100%;height:100%;position:absolute;inset:0;backface-visibility:hidden}
 .back{display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;transform:rotateY(180deg);color:var(--ink);background:var(--paper);overflow-wrap:anywhere}
 strong{font:clamp(18px,4cqw,5cqh) var(--heading)}
 @container(min-width:700px){footer{justify-content:center;gap:18px}}
</style>
