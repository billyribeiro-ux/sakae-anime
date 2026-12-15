<script lang="ts">
 import {untrack} from 'svelte'
 import {mountStage} from './stage'
 import type {Recipe} from './recipe'
 let {score,time,progress,paused}:{score:Recipe;time:number;progress:number;paused:boolean}=$props()
 let clear=$state(false)
 const name=$derived(score.title.split(' · ')[0].split(' '))
 const setting=$derived(score.collection.split(' / ')[0])
 const index=$derived(progress<score.cuts[0]?0:progress<score.cuts[1]?1:2)
 function attach(canvas:HTMLCanvasElement){
  const recipe=score
  const stage=untrack(()=>mountStage(canvas,recipe))
  $effect(()=>{stage?.update(time,progress,paused)})
  return ()=>stage?.close()
 }
</script>
<section class={'scene view'+score.layout} data-clean={clear} aria-label={score.title}
 style:--night={score.inks[0]} style:--flare={score.inks[3]}>
 <canvas {@attach attach} tabindex="0" aria-label={score.description+' Use the arrow keys to steer and Home to center.'}></canvas>
 <div class="copy">
  <div class="caption">
   <svg viewBox="0 0 44 44" aria-hidden="true">
    {#each Array(8) as _,i(i)}
     <path d={'M 5 '+(7+4*i)+' Q '+(22+8*score.traits[i])+' '+(37-4*i)+' 39 '+(7+4*i)} />
    {/each}
   </svg>
   <span>{setting}</span>
  </div>
  <h1>{name[0]} <i>{name[1]}</i></h1>
  <div class="act">
   <span>{score.title.split(' · ')[1]}</span>
   {#each [0,1,2] as n(n)}
    <span class={n===index?'mark active':'mark'}></span>
   {/each}
   {['I','II','III'][index]}
  </div>
 </div>
 <button data-action="titles" aria-label={clear?'Show titles':'Hide titles'} aria-pressed={!clear} onclick={()=>clear=!clear}>
  <svg viewBox="0 0 24 24" aria-hidden="true">
   <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>
   {#if !clear}<path d="M8 9V8h8v1m-4-1v8m-2 0h4"/>{/if}
  </svg>
 </button>
</section>
<style>
 .scene{--pad:clamp(20px,4.4vw,83px);position:relative;isolation:isolate;width:100%;height:100%;max-height:100dvh;
  overflow:clip;background:radial-gradient(circle at 40% 45%,var(--flare),var(--night) 55%);color:white}
 canvas,.copy{position:absolute;inset:0;width:100%;height:100%}
 canvas{touch-action:pan-y;cursor:crosshair}
 .copy{pointer-events:none;background:linear-gradient(#0202158f,transparent 21% 54%,#030318c2)}
 [data-clean=true] .copy{visibility:hidden}
 .caption,.act{position:absolute;left:var(--pad);display:flex;align-items:center;
  text-transform:uppercase;letter-spacing:.15em;font:clamp(10px,.94vw,14px) ui-monospace,monospace;text-shadow:0 2px 7px #080919}
 .caption{top:var(--pad);gap:12px}
 .caption svg{fill:none;stroke:currentColor;stroke-width:1.4;width:clamp(32px,3vw,50px)}
 .act{bottom:calc(var(--pad) + 13px);gap:8px}
 .mark{width:clamp(22px,6vw,83px);height:2px;background:#ffffff60}
 .mark.active{background:white}
 h1{position:absolute;margin:0;inset:auto var(--pad) calc(var(--pad) + 56px);
  font:400 clamp(37px,11vw,125px)/1.04 Fair,Georgia,serif;letter-spacing:-.035em;
  text-shadow:0 2px 23px #0d081c66;text-wrap:balance}
 i{font-family:Fair,Georgia,serif}
 .view1 h1,.view3 h1{font-family:Beyond,sans-serif;letter-spacing:-.053em;font-size:clamp(34px,10.6vw,112px)}
 .view2 h1,.view4 h1{text-align:right}
 .view0 i,.view4 i{display:block}
 .view3 h1{text-align:center}
 button{position:absolute;bottom:calc(var(--pad) - 3px);right:calc(var(--pad) - 3px);
  cursor:pointer;display:grid;place-items:center;width:48px;height:48px;border:1px solid #ffffff68;
  color:white;background:#0a0d1b5c;border-radius:50%}
 button svg{width:23px;fill:none;stroke:currentColor;stroke-width:1.25}
 @media(min-width:768px){
  h1{font-size:clamp(66px,8.45vw,122px)}
  .view1 h1,.view3 h1{font-size:clamp(55px,7vw,102px)}
 }
 @media(min-width:1150px){
  .view0 i{display:inline}
  .view4 h1{font-size:clamp(65px,min(7.3vw,11dvh),132px)}
 }
 @media(max-height:530px){
  .scene{--pad:14px}
  .scene h1{font-size:clamp(28px,6vw,48px)}
  .scene h1 i{display:inline}
 }
 @media(hover:hover) and (pointer:fine){button:hover{color:var(--night);background:white}}
 @media(prefers-reduced-motion:reduce){canvas{cursor:default}}
</style>
