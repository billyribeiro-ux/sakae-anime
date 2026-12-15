<script lang="ts">
 import {untrack} from 'svelte'
 import {type Input,paint,limit} from './plate'
 import {spatial,gestures,fusion} from './land'
 import {adaptive,navigation,enterprise,chapters} from './print'
 import {audio,data,voices,months,rain,stations} from './signal'

 let {score,time,progress,paused}:Input=$props()
 const s=untrack(()=>score)
 const {category:cat,colors}=s
 const draw={spatial,gestures,fusion,adaptive,navigation,enterprise,audio,data}[cat]!
 const actions:Record<string,string>={
   spatial:'Next stop',enterprise:'Shift inks',audio:'Change chord',gestures:'Reverse force',
   data:'Next station',navigation:'Next chapter',adaptive:'Resize page',fusion:'Change layer'
 }
 const tabs:Record<string,string[]>={
   spatial:['01','02','03','04','05'],enterprise:['01','02','03','04'],audio:['Major','Minor','Sus 4','Fifth'],
   gestures:['Attract','Repel'],data:stations,navigation:chapters,adaptive:['Phone','Tablet','Wide'],fusion:['Blade','Orbit','Cross']
 }
 const keys=tabs[cat]
 const hint:Record<string,string>={
    spatial:'Steer',enterprise:'Repeat',audio:'Sustain',gestures:'Horizontal',data:'Month',
    navigation:'Chapter',adaptive:'Chapter',fusion:'Depth'
 }
 let pick=$state(0),value=$state(cat==='data'?5:cat==='adaptive'?0:.5)
 let x=$state(0),y=$state(0),sound=$state.raw<ReturnType<typeof voices>>()
 let issue=$state(false)
 let node:HTMLCanvasElement
 const chapter=$derived(cat==='adaptive'?chapters[value]:keys[pick])
 const readout=$derived(cat==='data'?months[value]+'  ·  '+rain(s,pick,value)+' mm':
     cat==='enterprise'?3+Math.round(value*5)+' across':
     cat==='gestures'?Math.round((x+.5)*100)+' / '+Math.round((y+.5)*100):
     cat==='audio'?s.bpm+' BPM':cat==='navigation'?String(pick+1).padStart(2,'0')+' / 05':
     cat==='spatial'?'Stop '+keys[pick]:cat==='adaptive'?keys[pick]:Math.round(value*100)+'%')
 function mute(){sound?.close();sound=undefined}
 function toggle(){
    if(sound){mute();return}
    try{
       const synth=voices();sound=synth;issue=false
       synth.ready.catch(()=>{if(sound===synth){mute();issue=true}})
    }catch{issue=true}
 }
 $effect(()=>{if(paused)untrack(mute)})
 function mount(canvas:HTMLCanvasElement){
    function frame(){
       const t=time/s.duration%1
       const fft=sound?.sample(s,t,pick,value)
       paint(canvas,{s,t,p:progress,pick,value,x,y,fft},draw)
    }
    $effect(frame)
    const ro=new ResizeObserver(frame)
    ro.observe(canvas)
    return ()=>{ro.disconnect();mute()}
 }
 function save(){
    const link=document.createElement('a')
    link.href=node.toDataURL('image/png')
    link.download=s.title+'.png'
    link.click()
 }
 function locate(e:PointerEvent){
    const r=node.getBoundingClientRect()
    x=limit((e.clientX-r.left)/r.width)-.5
    y=limit((e.clientY-r.top)/r.height)-.5
 }
 function drag(canvas:HTMLCanvasElement){
    if(cat!=='gestures')return
    const ctrl=new AbortController(),opts={signal:ctrl.signal}
    canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);locate(e)},opts)
    canvas.addEventListener('pointermove',e=>{if(canvas.hasPointerCapture(e.pointerId))locate(e)},opts)
    return ()=>ctrl.abort()
 }
 function move(e:KeyboardEvent){
    if(cat!=='gestures'||e.altKey||e.metaKey||e.ctrlKey||!e.key.startsWith('Arrow'))return
    e.preventDefault()
    x=limit(x+Number(e.key==='ArrowRight')*.06-Number(e.key==='ArrowLeft')*.06,-.5,.5)
    y=limit(y+Number(e.key==='ArrowDown')*.06-Number(e.key==='ArrowUp')*.06,-.5,.5)
 }
</script>
<svelte:window onkeydown={move}/>
<section class={'studio '+cat} class:serif={s.form%2===0}
 style:--paper={colors[0]} style:--ink={colors[1]} style:--field={colors[2]} style:--glow={colors[3]}>
 <div class="page">
   <header>
     <div class="top mono">
        <svg viewBox="0 0 36 36" width="29" height="29" aria-hidden="true">
          {#each [0,1,2,3,4,5,6,7] as j(j)}
             <path transform={'rotate('+j*45+' 18 18)'} d="M17 1L21 2L18 17L16 16Z" fill="currentColor"/>
          {/each}
        </svg>
        {s.collection}
        <span>№ {String(s.edition+1).padStart(2,'0')}</span>
     </div>
     <h1>{cat==='navigation'?chapter:cat==='data'?stations[pick]:s.name}<i>.</i></h1>
     <div class="subtitle">
        {#if cat==='data'}Simulated rainfall
        {:else if cat==='gestures'}Drag or use the arrow keys
        {:else if cat==='audio'}{sound?'Live spectrum':'Silent score'} · {chapter}
        {:else if cat==='navigation'}{s.name} – {s.theme}
        {:else if cat==='spatial'}{s.theme} route
        {:else if cat==='adaptive'}{chapter}
        {:else if cat==='enterprise'}{s.subject} study
        {:else}{chapter} layer{/if}
     </div>
   </header>
   <div class="art">
     <canvas bind:this={node} {@attach mount} {@attach drag} aria-label={s.description}></canvas>
   </div>
   <footer>
      <div class="status mono"><span>{hint[cat]}</span><output>{readout}</output></div>
      {#if cat==='navigation'}
        <div class="pages">
         {#each keys as name,i(name)}
           <button aria-pressed={pick===i} title={name} aria-label={name} onclick={()=>pick=i}>0{i+1}</button>
         {/each}
        </div>
      {:else if cat==='gestures'}
        <div class="axes">
           <button aria-label="Move left" onclick={()=>x=Math.max(-.5,x-.1)}>←</button>
           <button aria-label="Move up" onclick={()=>y=Math.max(-.5,y-.1)}>↑</button>
           <button aria-label="Move down" onclick={()=>y=Math.min(.5,y+.1)}>↓</button>
           <button aria-label="Move right" onclick={()=>x=Math.min(.5,x+.1)}>→</button>
        </div>
      {:else}
        <input aria-label={hint[cat]} type="range" min="0" max={cat==='data'?11:cat==='adaptive'?4:1}
         step={cat==='data'||cat==='adaptive'?1:.01} bind:value={value}/>
      {/if}
      <div class="row">
         {#if cat==='audio'}
           <button disabled={paused} onclick={toggle}>{paused?'Paused':sound?'Mute':issue?'Retry':'Listen'}</button>
         {:else if cat==='enterprise'}
           <button onclick={save}>Save PNG</button>
         {:else if cat==='navigation'||cat==='spatial'}
           <button aria-label="Previous" onclick={()=>pick=(pick+keys.length-1)%keys.length}>←</button>
         {:else if cat==='gestures'}
           <button onclick={()=>{x=0;y=0}}>Center</button>
         {:else}
           <div class="marks" aria-hidden="true">{#each keys as key,i(key)}<b class:active={i===pick}></b>{/each}</div>
         {/if}
         <button data-action class="action" onclick={()=>pick=(pick+1)%keys.length}>
            {actions[cat]} <span>{cat==='gestures'?keys[pick]:'↗'}</span>
         </button>
      </div>
   </footer>
 </div>
</section>
<style>
.studio{
 width:100%;height:100%;max-height:100dvh;overflow:clip;container-type:size;
 font:clamp(14px,1.2vw,21px)/1.18 Beyond,sans-serif;background:var(--paper);color:var(--ink);
 --line:color-mix(in oklch,var(--ink) 30%,transparent);
}
.studio *{box-sizing:border-box}
.page{height:100%;padding:clamp(14px,3.6cqw,42px);display:grid;gap:12px;grid-template-rows:auto minmax(0,1fr) auto}
.mono{font:clamp(10px,1cqw,14px)/1.2 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
.top,.status{display:flex;align-items:center;gap:10px}
.top span,output{margin-left:auto}
.top{border-bottom:1px solid var(--line);padding-bottom:7px}
h1{font:clamp(38px,12cqw,11cqh)/1 Beyond,sans-serif;margin:10px 0 0;letter-spacing:-.065em}
i{color:var(--field)}
.serif h1,.audio h1,.navigation h1{font-family:Fair,serif;font-weight:400;letter-spacing:-.04em}
.audio h1,.navigation h1{font-style:italic}
.subtitle{margin-top:5px}
.art{min-width:0;min-height:0;overflow:clip;position:relative}
canvas{display:block;width:100%;height:100%}
.gestures canvas{touch-action:none;cursor:crosshair}
footer{display:flex;flex-direction:column;gap:6px}
.row,.pages,.axes{display:flex;gap:6px;align-items:center}
button,input{
 background:none;color:inherit;min-width:44px;min-height:44px;
 margin:0;cursor:pointer;font:inherit;border:1px solid var(--line);border-radius:2px
}
input{width:100%;accent-color:var(--ink);border:none}
button{padding:0 12px}
button:disabled{cursor:default;opacity:.54}
button.action,button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
.action{display:flex;justify-content:space-between;align-items:center;gap:14px;flex:1}
.pages button,.axes button{flex:1}
.axes button{font-size:20px}
.marks{width:30%;display:flex;gap:5px;align-items:center}
b{display:block;flex:1;height:7px;background:var(--line)}
b.active{background:var(--ink)}
.spatial .art,.gestures .art{margin-inline:calc(-1 * clamp(14px,3.6cqw,42px))}
.navigation button,.audio button,.fusion button{border-radius:44px}
.data .status{font-size:clamp(14px,1.35cqw,24px);font-weight:600}
@media (hover: hover) and (pointer: fine){button:enabled:hover{box-shadow:0 0 0 2px var(--field);border-color:var(--paper)}}
:focus-visible{outline:3px solid var(--field);outline-offset:2px}
@media(prefers-reduced-motion:reduce){.studio *{animation:none;transition:none}}
@container(min-width:700px){
 .page{gap:20px}
 button{min-height:52px}
 footer{gap:12px}
 .top{padding-bottom:14px}
 .top svg{width:38px;height:38px}
}
@container(min-width:940px){
 .page{
   grid-template-columns:minmax(290px,28cqw) minmax(0,1fr);grid-template-rows:1fr auto;
   gap:clamp(20px,3cqw,56px)
 }
 header{align-self:start}
 .art{grid-area:1/2/3/3}
 h1{font-size:clamp(64px,8cqw,15cqh);margin-top:4.3cqh}
 .subtitle{font-size:clamp(18px,1.55cqw,27px);margin-top:14px}
 footer{gap:15px}
 button{min-height:56px}
 .action{padding:0 20px}
 .enterprise .page,.fusion .page,.audio .page{
    grid-template-columns:minmax(0,1fr) minmax(290px,28cqw)
 }
 .enterprise .art,.fusion .art,.audio .art{grid-area:1/1/3/2}
 .audio header,.fusion header{text-align:right}
 .navigation h1{font-size:6.2cqw}
 .navigation .page,.gestures .page,.spatial .page{
   grid-template-columns:minmax(0,1fr) max(32cqw,335px);grid-template-rows:auto minmax(0,1fr);gap:18px
 }
 .spatial .art,.gestures .art,.navigation .art{grid-area:2/1/3/3}
 .spatial h1,.gestures h1,.navigation h1{display:inline-block;margin:14px 16px 0 0;vertical-align:baseline;font-size:clamp(56px,6.4cqw,11cqh)}
 .spatial .subtitle,.gestures .subtitle,.navigation .subtitle{display:inline-block}
 .spatial footer,.gestures footer,.navigation footer{gap:6px}
 .adaptive .art{margin-block:-30px}
 .data h1{font-size:7.5cqw}
 .data .art{border-inline-start:1px solid var(--line);padding-inline-start:1.5cqw}
}
@container(max-height:535px){
 .page{gap:6px;padding:8px}
 .top,.subtitle{display:none}
 h1{font-size:32px;margin:0}
 .spatial .art,.gestures .art{margin-inline:-8px}
}
</style>
