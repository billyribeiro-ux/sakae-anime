<script lang="ts">
 import Check from 'phosphor-svelte/lib/Check'
 import ArrowUp from 'phosphor-svelte/lib/ArrowUp'
 import ArrowDown from 'phosphor-svelte/lib/ArrowDown'
 import type {Args} from './record'
 import {untrack,tick} from 'svelte'
 let {score:s,progress,paused,celebrate}:Args&{celebrate:()=>void}=$props()
 let rows=$state(untrack(()=>[...s.series]))
 let checked=$state([0])
 let approved=$state<number[]>([])
 let active=$state(0),moving=$state(-1)
 let grid:HTMLTableElement
 let focus=$derived(rows.find(r=>r.position===active)!)
 function move(from:number,to:number){
    if(from<0||to<0||to>6||from===to)return
    const [row]=rows.splice(from,1)
    rows.splice(to,0,row)
    active=row.position
    tick().then(()=>grid.rows[to+1]?.querySelector('button')?.focus({preventScroll:true}))
 }
 function toggle(id:number){
    active=id
    checked=checked.includes(id)?checked.filter(v=>v!==id):[...checked,id]
 }
 function apply(){
    approved=[...new Set([...approved,...checked])]
    checked=[]
    celebrate()
 }
 function key(e:KeyboardEvent,i:number){
    const shift={ArrowUp:-1,ArrowDown:1,ArrowLeft:-1,ArrowRight:1}[e.key]
    if(!shift)return
    e.preventDefault()
    if(e.altKey){move(i,i+shift);return}
    const cells=[...grid.rows[i+1].querySelectorAll('button')]
    if(['ArrowLeft','ArrowRight'].includes(e.key))cells[(cells.indexOf(e.target as HTMLButtonElement)+shift+3)%3].focus()
    else grid.rows[i+shift+1]?.querySelectorAll('button')[cells.indexOf(e.target as HTMLButtonElement)]?.focus()
 }
 let action=$derived(['Clear','Approve','Print','Cue','Book'][s.mode-10])
</script>
<div class="office" class:reverse={s.layout%2===1}>
 <aside>
   <div><div class="micro">{s.place} · {s.item} {focus.position+1}</div>
   <h1>{focus.name}</h1></div>
   <svg class="enter" viewBox="0 0 320 230" role="img" aria-label={s.metric}>
    {#each focus.y as v,i (i)}
     {const y = $derived(38+(i%8)*24)}
     {const x = $derived(30+Math.floor(i/8)*37)}
     {const ink = $derived(i/64<progress?'var(--tone)':v>.7?'var(--pop)':'var(--ink)')}
     {#if s.mode===10}
      <rect {x} {y} width={34*v+2} height="20" fill={ink}/>
     {:else if s.mode===11}
      <line x1={i*5} x2={i*5} y1={115-v*100} y2={115+v*100} stroke={ink} stroke-width="3"/>
     {:else if s.mode===12}
      <circle fill={ink} cx={x} cy={y} r={v*14}/>
     {:else if s.mode===13}
      <path d="M160 218L{x} {y}l10 -3Z" fill={ink} opacity={v}/>
     {:else}
      <rect x={x-13} y={y-13+Math.abs(160-x)*.07} width="20" height="16" rx="5" fill={ink} opacity={v>.45?1:.2}/>
     {/if}
    {/each}
   </svg>
   <div class="micro">{approved.length} / 7 complete</div>
 </aside>
 <div class="book">
  <div class="bar"><strong>{s.metric}</strong><button onclick={()=>checked=checked.length===7?[]:rows.filter(r=>!approved.includes(r.position)).map(r=>r.position)} disabled={approved.length===7}>Pending</button><button onclick={()=>checked=[]}>Clear</button></div>
  <table role="grid" aria-label={s.collection} bind:this={grid}>
   <thead><tr><th>{s.item}</th><th>{s.unit}</th><th>Status</th><th>Priority</th></tr></thead>
   <tbody>
    {#each rows as row,i (row.position)}
     {const id = $derived(row.position)}
     <tr draggable="true" ondragstart={e=>{moving=i;e.dataTransfer?.setData('text/plain',row.name)}} ondragend={()=>moving=-1} ondragover={e=>e.preventDefault()} ondrop={e=>{e.preventDefault();move(moving,i);moving=-1}} aria-selected={checked.includes(id)} class:active={active===id}>
      <td><button onfocus={()=>active=id} onkeydown={e=>key(e,i)} aria-pressed={checked.includes(id)} onclick={()=>toggle(id)}><span>{#if checked.includes(id)}<Check weight="bold"/>{/if}</span>{row.name}</button></td>
      <td>{row.cap}</td><td>{approved.includes(id)?'Done':'Open'}</td>
      <td><button onkeydown={e=>key(e,i)} aria-label={'Raise '+row.name} onclick={()=>move(i,i-1)} aria-disabled={i===0}><ArrowUp/></button><button onkeydown={e=>key(e,i)} aria-label={'Lower '+row.name} onclick={()=>move(i,i+1)} aria-disabled={i===6}><ArrowDown/></button></td>
     </tr>
    {/each}
   </tbody>
  </table>
  <div class="bar">
    <button onclick={()=>approved=[]} disabled={!approved.length}>Reopen all</button>
    <button class="fill" onclick={apply} disabled={!checked.some(id=>!approved.includes(id))}>{action} selected ({checked.length})</button>
  </div>
  <p class="micro">Drag to reorder · Alt + ↑ / ↓</p>
 </div>
</div>
<style>
 .office{display:grid;gap:14px;align-items:center;min-height:100%}
 aside{padding-top:12px;display:flex;align-items:center;justify-content:space-between}
 aside svg{width:100px}
 aside h1{font-size:clamp(34px,min(6vw,9dvh),110px)!important}
 table{border-spacing:0;width:100%;text-align:left;font-size:clamp(13px,1.3vw,17px);font-variant-numeric:tabular-nums}
 th{padding:10px 0;font-weight:normal;font-size:12px}
 td,th{border-bottom:1px solid var(--fade)}
 td{padding:1px 0}
 td:first-child{width:42%}
 td:last-child,th:last-child{text-align:right;white-space:nowrap}
 tr.active{background:color-mix(in oklch,var(--ink) 8%,transparent)}
 td button{padding:0 6px!important}
 td button span{display:grid;place-items:center;width:16px;height:16px;border:1px solid}
 td button[aria-pressed=true] span{color:var(--paper);background:var(--ink)}
 td button[aria-disabled=true]{opacity:.42}
 .bar{display:flex;align-items:center;justify-content:space-between;gap:7px;margin:12px 0}
 .bar strong{margin-right:auto;font-size:clamp(20px,3vw,48px);letter-spacing:-.04em}
 p{text-align:right}
 @container(min-width:730px){
   .office{grid-template-columns:2fr 3fr;gap:6vw}
   .reverse{grid-template-columns:3fr 2fr}
   .reverse aside{order:2}
   aside{display:grid;gap:3vh}
   aside svg{width:100%}
   td{padding:clamp(1px,1dvh,12px) 0}
 }
</style>
