<script lang="ts">
 import {untrack} from 'svelte'
 import {stage,type Score} from './stage'
 let {score,progress,paused,time}:{score:Score;progress:number;paused:boolean;time:number}=$props()
 let visible=$state(true)
 const chapter=$derived(progress<score.cues[0]?0:progress<score.cues[1]?1:2)
 const words=$derived(score.title.split(' '))
 const moments=[
  ['Clay','Glaze','Kiln'],['Foothills','Summit','Crossing'],['Incidence','Prism','Spectrum'],
  ['Dust','Ignition','Afterglow'],['Pour','Shimmer','Patina'],['Gather','Orbit','Scatter'],
  ['Suspend','Gust','Tension'],['Drop','Echo','Undertow'],['Thread','Weave','Unravel']
 ]
 function mount(canvas:HTMLCanvasElement){
  const current=score
  const scene=untrack(()=>stage(canvas,current))
  $effect(()=>{scene?.update(time,progress)})
  return ()=>scene?.close()
 }
</script>
<section class={'scene f'+score.frame} data-paused={paused} aria-label={score.title}
 style:--base={score.color[0]} style:--middle={score.color[1]} style:--bright={score.color[3]}>
 <canvas {@attach mount} aria-label={score.description}></canvas>
 <div class={["veil",{hidden:!visible}]}>
  <div class="legend">
   <svg viewBox="0 0 42 42" aria-hidden="true">
    <g transform={'rotate('+(progress*108)+' 21 21)'}>
     {#each Array(score.steps) as _,i (i)}
      <ellipse cx="21" cy="14.5" rx={3+score.shape[6]*5} ry="12.5" transform={'rotate('+360*i/score.steps+' 21 21)'} />
     {/each}
    </g>
   </svg>
   <span>{score.collection}</span>
  </div>
  <h1>{words[0]} <i>{words[1]}</i></h1>
  <div class="chapter">
   <span>0{chapter+1}</span>
   <div class="meter"><b style:transform={'scaleX('+(.03+progress*.97)+')'}></b></div>
   {moments[score.family][chapter]}
  </div>
 </div>
 <button aria-label={visible?'Hide titles':'Show titles'} onclick={()=>visible=!visible}>
  <svg aria-hidden="true" viewBox="0 0 24 24">
   <path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>
   {#if visible}<path d="M9 10V9h6v1m-3 0v5m-1 0h2"/>{/if}
  </svg>
 </button>
</section>
<style>
 .scene{
  --edge:clamp(20px,4.2vw,76px);
  position:relative;isolation:isolate;height:100%;width:100%;max-height:100dvh;overflow:clip;
  background:radial-gradient(ellipse at 54% 42%,var(--bright),var(--middle) 35%,var(--base) 72%);
  color:white;
 }
 canvas,.veil{position:absolute;inset:0;width:100%;height:100%}
 canvas{touch-action:pan-y;cursor:crosshair}
 .veil{pointer-events:none;background:linear-gradient(180deg,#03040a84,transparent 20% 60%,#04030ac9);transition:opacity .35s}
 .hidden{opacity:0}
 .legend,.chapter{position:absolute;left:var(--edge);display:flex;align-items:center;gap:13px;
  text-transform:uppercase;font:clamp(10px,.98vw,13px)/1.25 ui-monospace,monospace;letter-spacing:.13em;
  text-shadow:0 2px 9px #060912}
 .legend{top:var(--edge)}
 .legend svg{width:clamp(30px,3.5vw,51px);fill:none;stroke:currentColor;stroke-width:1}
 h1{font:400 clamp(30px,10.6vw,128px)/1.07 Fair,Georgia,serif;letter-spacing:-.044em;text-wrap:balance;
  margin:0;position:absolute;inset:auto var(--edge) calc(var(--edge) + 52px);text-shadow:0 2px 30px #0704104d}
 .f1 h1,.f3 h1{font-family:Beyond,sans-serif;letter-spacing:-.058em;font-size:clamp(31px,9.7vw,111px)}
 .f1 i,.f3 i{font-family:Fair,Georgia,serif}
 .f2 h1{text-align:center}
 .f3 h1{text-align:right}
 .f4 h1,.f0 h1{font-size:clamp(34px,13vw,127px)}
 .f4 i,.f0 i{display:block}
 .f0 h1{line-height:.97}
 .f4 h1{text-align:right;line-height:.97}
 .chapter{bottom:calc(var(--edge) + 10px)}
 .meter{width:clamp(60px,15vw,200px);height:1px;background:#ffffff4f}
 .meter b{display:block;width:100%;height:100%;background:white;transform-origin:left}
 button{position:absolute;right:calc(var(--edge) - 4px);bottom:calc(var(--edge) - 4px);
  width:46px;height:46px;cursor:pointer;color:inherit;border-radius:50%;border:1px solid #ffffff52;background:#0e0b1336;
  display:grid;place-items:center}
 button svg{fill:none;stroke:currentColor;stroke-width:1.4;width:21px}
 @media(min-width:768px){
  h1{font-size:clamp(58px,8.4vw,125px);bottom:calc(var(--edge) + 60px)}
  .f2 h1{font-size:clamp(55px,6.3vw,100px)}
  .f1 h1,.f3 h1{font-size:clamp(54px,7.1vw,128px)}
  .f4 h1,.f0 h1{font-size:clamp(70px,min(8vw,13dvh),135px)}
 }
 @media(min-width:1200px){.scene{--edge:clamp(44px,4vw,90px)}.f0 i{display:inline}}
 @media(max-height:510px){
  .scene{--edge:14px}
  .scene h1{font-size:clamp(25px,6vw,48px);bottom:60px}
  .scene h1 i{display:inline}
 }
 @media(hover:hover) and (pointer:fine){button:hover{color:var(--base);background:white}}
 @media(prefers-reduced-motion:reduce){.veil{transition:none}}
</style>
