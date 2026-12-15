
<script lang="ts">
 import {untrack} from 'svelte'
 import {lens} from './camera'
 import type {Score} from './atelier'
 let {score,progress,time,paused}:{score:Score;progress:number;time:number;paused:boolean}=$props()
 let engine=$state.raw<ReturnType<typeof lens>>()
 let azimuth=$state(0),elevation=$state(0),xr=$state('')
 const spatial=$derived(score.mode>=25)
 const act=$derived(Math.min(2,Math.floor(progress*3)))
 const reduced=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):undefined
 let still=$state(reduced?.matches??false)
 const names=$derived(score.title.split(' '))
 let drag:{x:number;y:number;a:number;b:number;id:number}|undefined
 function reset(){azimuth=elevation=0}
 function begin(e:PointerEvent){
  if(!e.isPrimary||e.button!==0)return
  const el=e.currentTarget as HTMLCanvasElement
  el.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,a:azimuth,b:elevation,id:e.pointerId}
 }
 function move(e:PointerEvent){
  if(!drag||drag.id!==e.pointerId)return
  azimuth=drag.a-(e.clientX-drag.x)*.009
  elevation=Math.max(-1,Math.min(1,drag.b+(e.clientY-drag.y)*.006))
 }
 function keys(e:KeyboardEvent){
  if(e.key==='ArrowLeft')azimuth-=.18
  else if(e.key==='ArrowRight')azimuth+=.18
  else if(e.key==='ArrowUp')elevation=Math.min(1,elevation+.14)
  else if(e.key==='ArrowDown')elevation=Math.max(-1,elevation-.14)
  else if(e.key==='Home')reset()
  else return
  e.preventDefault()
  e.stopPropagation()
 }
 function attach(el:HTMLCanvasElement){
  const work=score
  return untrack(()=>{
   xr=''
   reset()
   const media=()=>{still=!!reduced?.matches}
   reduced?.addEventListener('change',media)
   const active=lens(el,work,label=>{xr=label})
   engine=active
   return ()=>{
    active?.dispose()
    reduced?.removeEventListener('change',media)
   }
  })
 }
 $effect(()=>engine?.update(still?0:time,progress,azimuth,elevation))
</script>
<section class="plate" data-kind={score.layout} style:--ink={score.palette[1]} style:--paper={score.palette[0]}>
 <canvas {@attach attach} aria-label={score.description+' Arrow keys rotate the view. Home resets it.'}
  tabindex="0" onpointerdown={begin} onpointermove={move} onlostpointercapture={()=>{drag=undefined}} onkeydown={keys}></canvas>
 <svg aria-hidden="true" viewBox="-150 -150 300 300">
  {#each score.stations as mark,i (i)}
   <ellipse fill="none" rx={52+mark.r*61} ry={25+mark.x*18} stroke={score.palette[2+i%4]} stroke-width={1.2+mark.r}
    transform={'rotate('+(i*180/28+progress*90)+')'}/>
  {/each}
 </svg>
 <header>
  <small><i style:background={score.palette[2]}></i>{score.collection}</small>
  <h1>{names[0]} <em>{names[1]}</em></h1>
 </header>
 <footer>
  <div>
   <small>{paused?'Paused':spatial?'Traverse':'Movement'} &nbsp; 0{act+1} / 03</small>
   <div class="track"><div style:transform={'scaleX('+Math.max(.014,progress)+')'}></div></div>
  </div>
  {#if xr}<button onclick={()=>engine?.toggle()}>{xr}</button>{/if}
  <button aria-label="Reset view" title="Reset view" onclick={reset}>
   <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 6M4 4v6h6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
  </button>
 </footer>
</section>

<style>
 .plate{position:relative;width:100%;height:100%;max-height:100dvh;background:var(--paper);color:var(--ink);overflow:clip;--space:clamp(21px,4vw,66px);isolation:isolate}
 canvas,.plate>svg{position:absolute;inset:0;width:100%;height:100%}
 canvas{display:block;cursor:grab;touch-action:pan-y}
 canvas:active{cursor:grabbing}
 .plate>svg{display:none;padding:11dvh 7vw;pointer-events:none}
 canvas:global([data-ready='fallback'])+svg{display:block}
 header,footer{position:absolute;inset-inline:0;display:flex;pointer-events:none;padding-inline:var(--space)}
 header{top:0;flex-direction:column;gap:clamp(12px,2.1dvh,22px);align-items:flex-start;padding-block:clamp(20px,5dvh,60px) 12dvh;background:linear-gradient(var(--paper),color-mix(in oklch,var(--paper) 66%,transparent) 46%,transparent)}
 small{display:flex;align-items:center;gap:11px;font:500 clamp(10px,1vw,12px)/1.3 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase}
 i{display:inline-block;flex:none;width:12px;height:12px;border-radius:50%}
 h1{font:400 clamp(27px,9.1vw,69px)/.96 Fair,Georgia,serif;letter-spacing:-.043em;margin:0;overflow-wrap:anywhere;text-wrap:balance}
 [data-kind="1"] header{align-items:flex-end;text-align:right}
 [data-kind="2"] header,[data-kind="5"] header{align-items:center;text-align:center}
 [data-kind="4"] h1,[data-kind="5"] h1{font:400 clamp(23px,6.85vw,52px)/1 Beyond,sans-serif;text-transform:uppercase;letter-spacing:-.026em}
 [data-kind="3"] h1{font-family:Beyond,sans-serif}
 [data-kind="3"] em{font-family:Fair,serif}
 footer{bottom:0;justify-content:space-between;align-items:center;gap:9px;padding-block:10dvh clamp(14px,3.7dvh,41px);background:linear-gradient(transparent,var(--paper))}
 footer>div{flex:1}
 footer small{font-size:clamp(9px,1.1vw,12px)}
 .track{margin-top:10px;height:2px;background:color-mix(in oklch,var(--ink) 27%,transparent);max-width:clamp(120px,19vw,320px)}
 .track div{background:var(--ink);height:100%;transform-origin:left}
 button{pointer-events:auto;border:1px solid currentColor;border-radius:44px;min-width:46px;min-height:46px;padding:0 12px;display:grid;place-items:center;background:var(--paper);color:var(--ink);font:14px Beyond,sans-serif;cursor:pointer}
 button svg{width:20px;height:20px}
 @media(min-width:768px){h1{font-size:clamp(56px,8.3vw,83px)}}
 @media(min-width:1024px) and (min-aspect-ratio:5/4){
  h1{font-size:clamp(58px,6.6vw,128px)}
  em{display:block}
  [data-kind="2"] header,[data-kind="5"] header{align-items:flex-start;text-align:left}
  [data-kind="4"] h1,[data-kind="5"] h1{font-size:clamp(40px,4.5vw,75px)}
  header{background:linear-gradient(135deg,var(--paper),transparent 51%)}
  [data-kind="1"] header{background:linear-gradient(225deg,var(--paper),transparent 51%)}
 }
 @media(max-height:540px){h1{font-size:clamp(20px,5.6dvh,32px)!important}em{display:inline}header{gap:7px;padding-top:14px}}
 @media (hover: hover) and (pointer: fine){button:hover{background:var(--ink);color:var(--paper)}}
 @media(prefers-reduced-motion:reduce){.track div{transition:none}}
</style>

