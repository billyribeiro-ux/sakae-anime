<script lang="ts">
 import {untrack} from 'svelte'
 import {paint,save,clamp,type Input} from './draw'
 import {plot} from './studio'
 let {score,time,progress}:Input=$props()
 const s=untrack(()=>score),f=s.family
 const names=f===0?['Radius','Spin','Offset','Warp']:f===1?['Scale','Roll','Phase','Taper']:['Rows','Bays','Height']
 let state=$state({params:s.profile[0].slice(),bypass:[false,false,false,false],pos:[[24,27],[76,27],[24,73],[76,73]],rotation:0,word:s.word})
 const history:typeof state[]=[]
 let depth=$state(0), selected=$state(0), preview=$state(0)
 let output:HTMLCanvasElement, board=$state<HTMLDivElement>()
 let picked=-1
 function record(){
   if(history.length>=40)history.shift()
   history.push($state.snapshot(state))
   depth=history.length
 }
 function undo(){state=history.pop()??state;depth=history.length}
 function move(e:PointerEvent){
    if(picked<0||!board)return
    const r=board.getBoundingClientRect()
    state.pos[picked]=[clamp((e.clientX-r.x)*100/r.width,17,83),clamp((e.clientY-r.y)*100/r.height,19,81)]
 }
 function key(e:KeyboardEvent,i:number){
   if(!e.key.startsWith('Arrow'))return
   e.preventDefault()
   record()
   const [x,y]=state.pos[i]
   state.pos[i]=[clamp(x+(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*5,17,83),clamp(y+(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*5,19,81)]
 }
 let t=$derived((time/s.duration+preview+(f===1?.25:0))%1)
 function render(node:HTMLCanvasElement){
    function draw(){
      const params=state.params.map((v,i)=>f===0?v*(1+(state.pos[i][0]-state.pos[i][1])*.004):v)
      paint(node,(c,w,h)=>plot(c,w,h,s,t,progress,params,state.bypass,state.rotation,state.word))
    }
    $effect(draw)
    const ro=new ResizeObserver(draw)
    ro.observe(node)
    return ()=>ro.disconnect()
 }
</script>
<div class="studio" class:print={f===3}>
 <header>
    <strong>{s.title}</strong>
    <span class="tag">{s.collection}</span>
    <button disabled={!depth} onclick={undo}>↶ Undo</button>
 </header>
 <div class="output">
   <canvas bind:this={output} {@attach render} aria-label={s.title+' output'}></canvas>
   {#if f!==3}<span class="tag">Output　/　{String(Math.round(t*100)).padStart(2,'0')}</span>{/if}
 </div>
 <aside>
  <div class="tag section">{['Drag a node','Select track','Structure','Typesetting'][f]} <span>0{f+1}</span></div>
  {#if f===0}
    <div class="board" bind:this={board}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {#each state.pos as [x,y],i(i)}
          <path d={'M'+x+' '+y+' Q50 50 '+state.pos[(i+1)%4].join(' ')} stroke={s.colors[2+i]} stroke-width="3" stroke-dasharray="5 3" stroke-dashoffset={-t*400} vector-effect="non-scaling-stroke" fill="none"/>
        {/each}
      </svg>
      {#each names as name,i(name)}
        <button style:left={state.pos[i][0]+'%'} style:top={state.pos[i][1]+'%'} class:active={i===selected}
          class:off={state.bypass[i]} onpointerdown={e=>{e.currentTarget.setPointerCapture(e.pointerId);picked=i;selected=i;record()}}
          onpointermove={move} onlostpointercapture={()=>picked=-1} onkeydown={e=>key(e,i)}
          onclick={()=>selected=i}>{name}</button>
      {/each}
    </div>
  {:else if f===1}
    <div class="tracks">
      {#each names as name,i(name)}
        <button class:active={selected===i} onclick={()=>selected=i}>
          {name}
          <svg viewBox="0 0 250 40" width="100%" height="40" preserveAspectRatio="none" aria-hidden="true">
            <path d={'M0 37 C41.67 37 83.33 '+(37-state.params[i]*33)+' 125 4 C166.67 '+(37-state.params[i]*33)+' 208.33 37 250 37'} fill="none" stroke="currentColor" stroke-width="2"/>
            <path d={'M'+t*250+' 0v40'} stroke="currentColor" stroke-width="2"/>
          </svg>
        </button>
      {/each}
    </div>
  {:else if f===2}
    {#each names as name,i(name)}
      <label>{name}<input type="range" min=".1" max="1" step=".05" onpointerdown={record} onkeydown={record} bind:value={state.params[i]}/>{i===2?(state.params[i]*5).toFixed(1):Math.ceil(state.params[i]*10)}</label>
    {/each}
    <button onclick={()=>{record();state.rotation++}}>Rotate +30°</button>
  {:else}
    <input class="word" aria-label="Poster title" maxlength="16" bind:value={state.word} onbeforeinput={record}/>
    <div class="inks">{#each [0,1,2,3] as i(i)}<i style:background={s.colors[2+(state.rotation+i)%4]}></i>{/each}</div>
    <button onclick={()=>{record();state.rotation++}}>Shift inks ↻</button>
  {/if}
  {#if f<2}
    <label>{f===0?'Gain':'Curve'}<input type="range" min="0" max="1" step=".01" onpointerdown={record} onkeydown={record} bind:value={state.params[selected]}/>{Math.round(state.params[selected]*100)}%</label>
    {#if f===0}
      <button onclick={()=>{record();state.bypass[selected]=!state.bypass[selected]}}>{state.bypass[selected]?'Enable':'Bypass'} {names[selected]}</button>
    {:else}
      <label>Scrub<input type="range" min="0" max="1" step=".005" bind:value={preview}/>{Math.round(preview*100)}%</label>
    {/if}
  {:else}
    <button class="active" onclick={()=>save(output,s.title)}>Export PNG ↗</button>
  {/if}
 </aside>
</div>
<style>
.studio{display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100%;padding:var(--gap);gap:12px}
header{display:flex;align-items:center;gap:var(--gap);padding-bottom:10px;border-bottom:1px solid var(--thin)}
header strong{font:clamp(20px,3.4cqw,56px)/1 Beyond,sans-serif;letter-spacing:-.04em}
header button{margin-left:auto}
header .tag{display:none}
.output{position:relative;min-height:0;min-width:0;overflow:clip;border:1px solid var(--thin)}
.output span{position:absolute;top:10px;left:10px;background:var(--p)}
aside,.tracks{display:flex;flex-direction:column;gap:5px}
.section{display:flex;justify-content:space-between;padding:4px 0}
.board{position:relative;height:clamp(110px,18cqh,210px);background:radial-gradient(circle,var(--thin) 1px,transparent 1px) 0 0/14px 14px;border:1px solid var(--thin)}
.board button{position:absolute;transform:translate(-50%,-50%);touch-action:none;cursor:grab}
.off{text-decoration:line-through}
.tracks button,label{display:grid;grid-template-columns:64px 1fr 42px;align-items:center;text-align:left;gap:8px}
.tracks button{grid-template-columns:56px 1fr}
.word{color:var(--i);border:1px solid var(--thin);background:transparent;padding:0 8px}
.inks{display:flex;height:clamp(36px,10cqh,120px)}
.inks i{flex:1}
@container(min-width:650px){header .tag{display:block}}
@container(min-width:850px){
 .studio{grid-template-columns:minmax(0,1fr) 29%;grid-template-rows:auto minmax(0,1fr);gap:var(--gap)}
 header{grid-column:1/-1}
 aside{gap:12px;justify-content:center}
 .board{height:48cqh}
 .tracks button{height:clamp(44px,10cqh,110px)}
 .print aside{grid-row:2;grid-column:1}
 .print{grid-template-columns:24% minmax(0,1fr)}
 .print .word{font:2.8cqw Fair,serif}
}
@container(max-height:540px){.studio{overflow:auto;grid-template-rows:auto minmax(160px,1fr) auto}}
</style>
