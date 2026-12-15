<script lang="ts">
 import type {Site} from './site'
 let {s}:{s:Site}=$props()
 let level=$state(47),original=$state(false),available=$state(false),failed=$state(false),message=$state('')
 let picture:HTMLCanvasElement
 const labels=['Dot size','Threshold','Plate shift','Exposure','Fold axis','Line angle']
 let unit=$derived(s.style===5?Math.round(level*1.8)+'°':level+'%')
 function observe(el:HTMLCanvasElement){
 const update=()=>{available=el.dataset.ready==='webgl';failed=el.dataset.ready==='fallback'}
 const observer=new MutationObserver(update)
 observer.observe(el,{attributes:true,attributeFilter:['data-ready']})
 update()
 return ()=>observer.disconnect()
 }
 async function save(){
 message='Preparing…'
 await document.fonts.ready
 await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))
 if(!available||!picture?.isConnected)return
 const poster=document.createElement('canvas')
 poster.width=1200;poster.height=1500
 const ctx=poster.getContext('2d')!
 ctx.fillStyle='#f6efdb';ctx.fillRect(0,0,1200,1500)
 ctx.drawImage(picture,50,50,1100,1100)
 ctx.fillStyle='#191818';ctx.font='750 158px Archivo'
 ctx.fillText(s.name,45,1330,1100)
 ctx.fillRect(50,1368,1100,3)
 ctx.font='30px Mono'
 ctx.fillText(s.direction.toUpperCase()+'   /   '+(original?'ORIGINAL':unit),50,1438)
 ctx.textAlign='right';ctx.fillText('Nº '+s.number,1150,1438)
 poster.toBlob(blob=>{
 if(!blob){message='Could not create the print.';return}
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download=s.slug+'.png'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),2000)
 message='PNG ready · 1200 × 1500'
 })
 }
 import {retain} from './retain'
 retain(()=>s.slug,()=>({level,original}),v=>{({level,original}=v)})
</script>
<section class="stage workshop" class:swap={s.style%2===1} class:night={s.style===3||s.style===2}>
 <header class="mast"><b>Print Room</b><span class="micro">Series 0{s.style+1} &nbsp; / &nbsp; {s.direction}</span></header>
 <figure>
 <canvas bind:this={picture} data-gl data-setting={level} data-proof={Number(original)} aria-label={s.alt} {@attach observe}></canvas>
 <figcaption class="micro strip"><span>{original?'Original':s.direction}</span><span>Nº {s.number}</span></figcaption>
 </figure>
 <div class="desk">
 <div class="micro edition"><i></i> Edition {s.number} &nbsp; / &nbsp; {s.direction}</div>
 <h1>{s.name}</h1>
 {#if failed}
 <p>Enable WebGL to edit and export this photograph.</p>
 {:else}
 <div class="strip"><label for="amount">{labels[s.style]}</label><output class="micro">{unit}</output></div>
 <input id="amount" type="range" min="0" max="100" bind:value={level} oninput={()=>{original=false;message=''}}/>
 <div class="controls">
 <button class="outline" aria-pressed={original} data-action disabled={!available} onclick={()=>{original=!original;message=''}}>{original?'View print':'Original'} ⇄</button>
 <button class="export" disabled={!available} onclick={save}>Save PNG ↓</button>
 </div>
 <div class="micro notice" aria-live="polite">{message}</div>
 {/if}
 </div>
</section>
<style>
:global(.feature) .workshop{display:grid;align-content:space-evenly;justify-items:center;background:#ede9de;color:#201e1a;padding-bottom:10px;gap:4dvh}
:global(.feature) .night{background:#171616;color:#f8edd4}
figure{background:#f6efdb;color:#191818;width:min(83vw,46dvh);margin:0;padding:3.3%;box-shadow:0 30px 40px -23px #0007,0 1px 4px #0002;transform:rotate(-3deg)}
.swap figure{transform:rotate(3deg)}
canvas{display:block;width:100%;aspect-ratio:1}
figcaption{padding-top:13px}
.desk{width:100%;max-width:540px}
.edition{display:flex;align-items:center;gap:9px}
i{width:14px;height:14px;background:var(--accent);border:1px solid #1114;border-radius:50%}
.workshop h1{font:var(--weight) calc(var(--cap)*min(23vw,11dvh))/.98 var(--display);letter-spacing:var(--tracking);margin:.15em 0 .33em}
label{font-size:clamp(17px,1.4vw,24px)}
.workshop input[type=range]{width:100%;margin:0 0 10px;accent-color:currentColor}
.controls{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.controls button{border-radius:0;border:1px solid currentColor}
.controls .export{background:#1b1916;color:#fff8e9;border-color:#1b1916}
.night .export{background:var(--accent);color:#141414}
.notice{margin-top:14px;min-height:18px}
@media(min-width:768px){
:global(.feature) .workshop{grid-template-columns:1fr 1fr;gap:6vw;align-items:center;padding-bottom:6dvh}
figure{width:min(42vw,69dvh);padding:4%}
.swap figure{order:1}
.workshop h1{font-size:calc(var(--cap)*11.3vw)}
}
@media(hover:hover) and (pointer:fine){.export:hover{filter:brightness(1.35)}}
</style>
