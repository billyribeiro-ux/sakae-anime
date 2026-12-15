
<script lang="ts">
 import {untrack} from 'svelte'
 import {lens} from './lens'
 import type {Score} from './set'
 let {score,time,paused,progress}:{score:Score;time:number;paused:boolean;progress:number}=$props()
 let controller=$state.raw<ReturnType<typeof lens>>()
 let x=$state(0),y=$state(0),close=$state(false),still=$state(false)
 let drag:{x:number;y:number;u:number;v:number;id:number}|undefined
 const words=$derived(score.title.split(' '))
 function attach(el:HTMLCanvasElement){
  const recipe=score
  return untrack(()=>{
   const mq=matchMedia('(prefers-reduced-motion: reduce)')
   const sync=()=>{still=mq.matches}
   sync()
   mq.addEventListener('change',sync)
   close=false
   x=y=0
   const engine=lens(el,recipe)
   controller=engine
   return ()=>{
    engine?.dispose()
    mq.removeEventListener('change',sync)
   }
  })
 }
 function down(e:PointerEvent){
  if(!e.isPrimary||e.button!==0)return
  const canvas=e.currentTarget as HTMLCanvasElement
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:x,v:y}
 }
 function move(e:PointerEvent){
  if(!drag||drag.id!==e.pointerId)return
  x=drag.u-(e.clientX-drag.x)*.008
  y=Math.max(-.56,Math.min(.85,drag.v+(e.clientY-drag.y)*.005))
 }
 function rotate(e:KeyboardEvent){
  if(e.key==='ArrowLeft')x-=.19
  else if(e.key==='ArrowRight')x+=.19
  else if(e.key==='ArrowUp')y=Math.min(.85,y+.084)
  else if(e.key==='ArrowDown')y=Math.max(-.56,y-.084)
  else if(e.key==='Home')x=y=0
  else return
  e.preventDefault()
  e.stopPropagation()
 }
 $effect(()=>controller?.update(still?0:time,progress,x,y,close))
</script>
<section data-layout={score.layout} style:--paper={score.swatches[0]} style:--ink={score.swatches[1]} style:--flare={score.swatches[4]}>
 <canvas {@attach attach} tabindex="0" aria-label={score.description+' Drag or use arrow keys to rotate. Home resets.'}
  onkeydown={rotate} onpointerdown={down} onpointermove={move} onlostpointercapture={()=>{drag=undefined}}></canvas>
 <svg aria-hidden="true" viewBox="-120 -120 240 240">
  {#each score.spec as value,i (i)}
   <ellipse rx={69+value*25} ry={19+18*value} stroke={score.swatches[2+i%4]} stroke-width="2" fill="none" transform={'rotate('+(i*8+progress*81)+')'}/>
  {/each}
 </svg>
 <header>
  <small>{score.collection}</small>
  <h1>{words[0]} <em>{words[1]}</em></h1>
 </header>
 <footer>
  <div>
   <small>{paused?'Still':score.category==='auto'?'Tracking':'Study'} &nbsp; 0{1+Math.min(2,Math.floor(3*progress))} / 03</small>
   <div class="track"><div style:transform={'scaleX('+Math.max(.011,progress)+')'}></div></div>
  </div>
  <button data-action="lens" aria-pressed={close} onclick={()=>{close=!close}}>
   <svg viewBox="0 0 20 20" width="19" height="19" aria-hidden="true"><path d={close?'M1 7H7V1M13 19V13H19':'M1 7V1H7M13 19H19V13'} fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
   {close?'Full view':'Close-up'}
  </button>
 </footer>
</section>
<style>
 section{position:relative;width:100%;height:100%;max-height:100dvh;overflow:clip;isolation:isolate;color:var(--ink);--pad:clamp(22px,4.7vw,77px);background:radial-gradient(ellipse 64% 70% at 59% 47%,color-mix(in oklch,var(--paper),var(--flare) 27%),transparent),var(--paper)}
 canvas,section>svg{position:absolute;inset:0;width:100%;height:100%}
 canvas{display:block;cursor:grab;touch-action:pan-y}
 canvas:active{cursor:grabbing}
 section>svg{display:none;padding:12dvh 6vw;pointer-events:none}
 canvas:global([data-ready='fallback'])+svg{display:block}
 header,footer{pointer-events:none;position:absolute;inset-inline:var(--pad);display:flex}
 header{top:clamp(24px,5.3dvh,68px);align-items:flex-start;flex-direction:column;gap:clamp(10px,1.7dvh,21px)}
 h1{font:normal 400 clamp(28px,8.7vw,76px)/.95 Fair,serif;letter-spacing:-.048em;margin:0;overflow-wrap:anywhere;text-shadow:0 0 .39em var(--paper)}
 small{font:500 clamp(10px,.89vw,13px)/1.35 ui-monospace,monospace;letter-spacing:.079em;text-transform:uppercase}
 [data-layout="1"] header{align-items:flex-end;text-align:right}
 [data-layout="2"] header{align-items:center;text-align:center}
 [data-layout="3"] h1,[data-layout="4"] h1{font-family:Beyond,sans-serif;font-size:clamp(26px,7.6vw,60px)}
 [data-layout="3"] em{font-family:Fair,serif}
 [data-layout="4"] h1{font-size:clamp(23px,6.1vw,52px);letter-spacing:-.027em;text-transform:uppercase}
 footer{bottom:clamp(19px,4dvh,54px);justify-content:space-between;align-items:center}
 .track{width:clamp(118px,17vw,311px);margin-top:9px;height:2px;background:color-mix(in oklch,var(--ink) 29%,transparent)}
 .track div{height:100%;background:var(--ink);transform-origin:left}
 button{display:flex;gap:10px;align-items:center;justify-content:center;font:14px Beyond,sans-serif;cursor:pointer;pointer-events:auto;background:var(--paper);color:var(--ink);border:1px solid currentColor;border-radius:52px;min-height:48px;min-width:123px;padding:0 14px}
 button[aria-pressed='true']{background:var(--ink);color:var(--paper)}
 @media (min-width:768px){h1{font-size:clamp(55px,7vw,84px)}}
 @media (min-width:1024px) and (min-aspect-ratio:5/4){
  h1{font-size:clamp(61px,6.08vw,132px)}
  em{display:block}
  [data-layout="2"] header{align-items:flex-start;text-align:left}
  [data-layout="4"] h1{font-size:clamp(38px,4.43vw,92px)}
 }
 @media(max-height:550px){h1{font-size:clamp(20px,5.4dvh,31px)!important}em{display:inline}header{gap:5px;top:14px}}
 @media (hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:3px}}
 @media (prefers-reduced-motion:reduce){.track div{transition:none}}
</style>

