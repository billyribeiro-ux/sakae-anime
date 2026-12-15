<script lang="ts">
 import type {Site} from '../catalog'
 import {photo} from '../site'
 let {s}:{s:Site}=$props()
 let spatial=$derived(s.area===16)
 let open=$state(false),finish=$state(0),step=$state(0),spin=$state(0),tilt=$state(0)
 let failed=$state(false),parts=$state<string[]>([])
 let current=$derived(parts[(step+Number(spatial&&open))%Math.max(1,parts.length)])
 let pin:HTMLButtonElement
 let wake=()=>{}
 const finishes=['Original','Copper','Spruce']
 function mount(canvas:HTMLCanvasElement){
 let alive=true,dispose:(()=>void)|undefined
 const fallback=()=>{if(alive){failed=true;canvas.dataset.ready='fallback'}}
 void import('./geometryStage').then(({mountMesh})=>{
 if(!alive)return
 const stage=mountMesh(canvas,s,()=>({open,finish,step,spin,tilt}),pin,fallback)
 parts=stage.parts
 wake=stage.wake
 dispose=stage.dispose
 }).catch(fallback)
 let id=-1,x=0,y=0
 function down(e:PointerEvent){
 if(!e.isPrimary)return
 id=e.pointerId;x=e.clientX;y=e.clientY
 canvas.setPointerCapture(id)
 }
 function move(e:PointerEvent){
 if(id!==e.pointerId)return
 spin+=(e.clientX-x)*.009
 tilt=Math.max(-.73,Math.min(.85,tilt+(e.clientY-y)*.006))
 x=e.clientX;y=e.clientY
 wake()
 }
 function release(){id=-1}
 canvas.addEventListener('pointerdown',down)
 canvas.addEventListener('pointermove',move)
 canvas.addEventListener('lostpointercapture',release)
 return ()=>{
 alive=false;dispose?.()
 canvas.removeEventListener('pointerdown',down)
 canvas.removeEventListener('pointermove',move)
 canvas.removeEventListener('lostpointercapture',release)
 }
 }
 function next(n:number){
 if(spatial&&open){step=(step+1)%4;open=false}
 step=(step+n+parts.length)%Math.max(1,parts.length)
 if(spatial){spin=0;tilt=0}
 else spin+=n*.33
 wake()
 }
 function key(e:KeyboardEvent){
 if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!(e.target instanceof HTMLElement)||!e.target.closest('.meshStage'))return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 e.preventDefault();next(e.key==='ArrowLeft'?-1:1)
 }
 }
 function reset(){step=0;spin=0;tilt=0;finish=0;open=false;wake()}
 import {retain} from '../retain'
 retain(()=>s.slug,()=>({finish,open,step,tilt,spin}),v=>{({finish,open,step,tilt,spin}=v);wake()})
</script>
<svelte:window onkeydown={key}/>
<section class="meshStage" class:spatial class:failed style:--paper={['#ece9e1','#d6d2cc','#e0dbce','#eee3d2','#d6d9d7'][s.variant%5]} style:--length={Math.max(5,s.name.length)}>
 <img src={photo(s)} alt={s.alt}/>
 <canvas data-mesh aria-label={s.direction+' 3D view'} {@attach mount}></canvas>
 <header><span class="badge" aria-hidden="true"></span>{s.direction}<span class="code">{spatial?'Walkthrough':'Object study'} &nbsp; / &nbsp; {s.number}</span></header>
 <div class="caption">
 <span class="serial">{spatial?'Spatial archive':'Industrial design'} &nbsp; / &nbsp; {String(s.style+1).padStart(2,'0')}</span>
 <h1>{s.name}</h1>
 </div>
 <button bind:this={pin} class="spot" class:visible={!spatial&&parts.length>0&&!failed} aria-label="Inspect next component" onclick={()=>next(1)}><span>+</span></button>
 {#if failed}
 <p class="notice">Photograph · Enable WebGL 2 for the interactive model.</p>
 {:else}
 <div class="control">
 <div class="part">
 <button aria-label={spatial?'Previous room':'Previous component'} onclick={()=>next(-1)}>←</button>
 <span aria-live="polite">{current??'Preparing view'}</span>
 <button aria-label={spatial?'Next room':'Next component'} onclick={()=>next(1)}>→</button>
 </div>
 <div class="tools">
 {#if !spatial}
 <button class="swatch" aria-label={'Change finish · '+finishes[finish]} onclick={()=>{finish=(finish+1)%3;wake()}}><i style:background={[s.accent,'#cf6337','#47615a'][finish]}></i>{finishes[finish]}</button>
 {:else}
 <button class="swatch" onclick={reset}>Reset view</button>
 {/if}
 <button class="action" aria-pressed={open} data-action onclick={()=>{open=!open;wake()}}>{spatial?(open?'Step back':'Walk in'):(open?'Assemble':'Explode')} <b>{open?'−':'+'}</b></button>
 </div>
 </div>
 <span class="hint">{spatial?'Drag to look around':'Drag to rotate'}</span>
 {/if}
</section>
<style>
.meshStage{position:relative;height:max(100dvh,690px);isolation:isolate;overflow:clip;background:radial-gradient(ellipse at 69% 30%,#fff9 0%,transparent 66%),var(--paper);color:#171819;--inset:clamp(18px,4vw,72px);--detail:clamp(10px,.82vw,16px)}
.meshStage img,.meshStage canvas,.meshStage:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.meshStage img{opacity:0;z-index:-3}
.meshStage canvas{display:block;touch-action:pan-y;cursor:grab}
.meshStage canvas:active{cursor:grabbing}
.meshStage.spatial,.meshStage.failed{color:#fffef7;background:#24211e}
.failed img{opacity:1}
.failed canvas{visibility:hidden}
.spatial:after,.failed:after{content:'';z-index:-1;background:linear-gradient(180deg,#150f09bc,transparent 39%,transparent 51%,#100b07df);pointer-events:none}
header,.code,.part,.tools,.control{display:flex;align-items:center}
header{position:absolute;top:0;left:var(--inset);right:80px;min-height:75px;gap:12px;font:650 clamp(15px,1.42vw,28px) Archivo;letter-spacing:-.045em;pointer-events:none}
.badge{height:22px;width:22px;flex-shrink:0;background:repeating-linear-gradient(114deg,currentColor 0 3px,transparent 3px 5px);border-radius:50%}
.serial,.hint,.code,.notice{font:500 var(--detail)/1.35 Mono;text-transform:uppercase;letter-spacing:.036em}
.code{margin-left:auto;display:none}
.caption{position:absolute;left:var(--inset);top:13%;pointer-events:none}
.meshStage .caption h1{font:660 clamp(32px,min(calc(135vw / var(--length)),10dvh),185px)/.99 Bricolage;letter-spacing:-.066em;margin:8px 0 0}
.spatial .caption h1{font-family:Instrument,serif;letter-spacing:-.04em;font-weight:400}
.meshStage .spot{position:absolute;left:0;top:0;border:0;padding:0;visibility:hidden;display:grid;width:46px;height:46px;place-items:center}
.meshStage .spot.visible{visibility:visible}
.spot span{border-radius:50%;font:400 22px/29px Archivo;width:30px;height:30px;color:#141517;background:white;box-shadow:0 0 0 6px #fff5,0 5px 20px #1617183d}
.control,.notice{position:absolute;bottom:max(26px,env(safe-area-inset-bottom));left:var(--inset);right:var(--inset)}
.control{flex-direction:column;gap:9px}
.part,.tools{width:100%;gap:8px;justify-content:space-between}
.part{font:500 clamp(17px,1.45vw,29px) Archivo;border-top:1px solid currentColor;letter-spacing:-.025em}
.part button{font-size:21px}
.tools button{flex:1;border:1px solid currentColor;min-height:48px}
.tools .action{background:#171819;color:white;border-color:#171819}
.spatial .tools .action{background:#fffef7;color:#141312;border-color:#fffef7}
.tools i{width:15px;height:15px;border-radius:50%;box-shadow:0 0 0 1px #08080822}
.hint{display:none}
@media(min-width:768px){
.code{display:flex}
.control{flex-direction:row;justify-content:space-between}
.part,.tools{width:min(42%,405px)}
.part{border:none}
.hint{display:block;position:absolute;bottom:96px;right:var(--inset);pointer-events:none}
}
@media(min-aspect-ratio:104/100) and (min-width:768px){
.caption{top:40%;max-width:40%}
.meshStage .caption h1{font-size:clamp(36px,min(calc(67vw / var(--length)),14dvh),185px)}
.spatial .caption{top:auto;bottom:21%}
.spatial .caption h1{font-size:clamp(54px,min(calc(99vw / var(--length)),20dvh),230px)}
}
@media(hover:hover) and (pointer:fine){.meshStage button:hover{opacity:.8}}
</style>
