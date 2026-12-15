<script lang="ts">
 import {untrack} from 'svelte'
 import {paint,type Input} from './draw'
 import {spectrum,synth,voices} from './spatial'
 let {score,time,progress,paused}:Input=$props()
 const s=untrack(()=>score),f=s.family
 let amount=$state(.5), transpose=$state(0), engine=$state.raw<ReturnType<typeof synth>>()
 let pattern=$state(s.steps.map(row=>row.slice()))
 let failure=$state(false)
 let t=$derived(time/s.duration%1),mix=$derived(voices(s,t,progress,amount,transpose,pattern))
 function stop(){engine?.stop();engine=undefined}
 function toggle(){
   if(engine){stop();return}
   try {
     const current=synth()
     engine=current
     failure=false
     current.ready.catch(()=>{if(engine===current){stop();failure=true}})
   } catch {failure=true}
 }
 function mount(node:HTMLCanvasElement){
    function frame(){
      const bands=engine?.sample(s,mix)
      paint(node,(c,w,h)=>spectrum(c,w,h,s,t,progress,mix,bands))
    }
    $effect(frame)
    const ro=new ResizeObserver(frame)
    ro.observe(node)
    return ()=>{ro.disconnect();stop()}
 }
 $effect(()=>{if(paused)untrack(stop)})
</script>
<section class:grid={f===9} class:orbit={f===8}>
 <header>
   <div class="tag">{s.collection}　/　{s.bpm} BPM</div>
   <div class="title">{s.title}</div>
 </header>
 <div class="panel"><canvas {@attach mount} aria-label="Score visualization"></canvas></div>
 <div class="console">
  {#if f===9}
    <div class="steps">
    {#each pattern as row,i(i)}
       {#each row as active,j(j)}
         <button aria-label={'Voice '+(i+1)+' step '+(j+1)} aria-pressed={!!active}
           class:lit={mix.step%8===j} onclick={()=>pattern[i][j]=1-active}>
           <span style:background={active?s.colors[i+2]:'transparent'}></span>
         </button>
       {/each}
    {/each}
    </div>
  {:else}
    <label class="tag">{f===7?'Stereo position':'Orbit speed'} <input type="range" bind:value={amount} min="0" max="1" step=".01"/></label>
    <div class="chords">
      {#each [0,3,5,7] as shift,i(shift)}
         <button class:active={transpose===shift} onclick={()=>transpose=shift}>{['I','♭III','IV','V'][i]}</button>
      {/each}
    </div>
  {/if}
  <button class="power" class:active={!engine} onclick={toggle} disabled={paused}>
    {paused?'Resume to play':engine?'Mute sound':failure?'Retry audio':'Play sound'}
  </button>
 </div>
</section>
<style>
section{display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100%;padding:var(--gap);gap:10px;overflow:auto}
header{display:grid;gap:12px}
.panel{min-width:0;min-height:0}
.title{font:clamp(30px,10cqw,10cqh)/1 Fair,serif;letter-spacing:-.045em}
.orbit .title{font-style:italic}
.grid .title{font-family:Beyond,sans-serif}
.console{display:grid;gap:12px;align-content:center}
.chords{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.steps{display:grid;grid-template-columns:repeat(8,minmax(44px,1fr))}
.steps button{display:grid;padding:4px;border:1px solid var(--thin)}
.steps span{border-radius:4px;border:1px solid transparent}
.steps button[aria-pressed=true] span{border-color:var(--i)}
.steps button.lit{border:2px solid var(--i)}
.power{border-radius:32px;height:clamp(46px,7cqh,76px)}
@container(min-width:740px){
 .steps button{height:7cqh}
 .power{font-size:clamp(16px,1.45cqw,26px)}
}
@container(min-width:940px){
 section{grid-template-columns:1fr max(352px,32cqw);grid-template-rows:auto 1fr;gap:var(--gap)}
 .panel{grid-area:1/1/3/2}
 header{align-self:end}
 .console{align-content:start;gap:28px}
 .title{font-size:clamp(36px,5.12cqw,11cqh)}
 .orbit{grid-template-columns:32cqw 1fr}
 .orbit .panel{grid-area:1/2/3/3}
 .grid header{grid-column:1/-1}
 .grid .panel{grid-area:2/1/3/2}
 .grid .console{align-content:center}
 .chords button{height:68px}
}
</style>
