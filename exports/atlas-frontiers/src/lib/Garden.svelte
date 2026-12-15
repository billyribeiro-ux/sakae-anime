<script lang="ts">
 import {type Site,url} from './site'
 import {reduced} from './motion'
 let {s}:{s:Site}=$props()
 let sunlight=$state(true),ready=$state(false),failed=$state(false)
 let switcher:((lit:boolean)=>void)|undefined
 function grow(node:HTMLCanvasElement){
 let active=true,dispose:(()=>void)|undefined
 const number=s.style*10+s.variant
 async function setup(){
 const {RuntimeLoader}=await import('@rive-app/canvas')
 RuntimeLoader.setWasmUrl('/rive.wasm');RuntimeLoader.setWasmFallbackUrl('/rive_fallback.wasm')
 const [api,bytes]=await Promise.all([RuntimeLoader.awaitInstance(),fetch('/instruments/'+number+'.riv').then(r=>r.arrayBuffer())])
 if(!active)return
 const file=await api.load(new Uint8Array(bytes),undefined,false)
 if(!active){file.unref();return}
 const board=file.defaultArtboard(),renderer=api.makeRenderer(node)
 const machine=new api.StateMachineInstance(board.stateMachineByName('Garden'),board)
 let frame=0
 const input=machine.input(0).asBool()
 const paint=()=>{renderer.clear();renderer.save();board.draw(renderer);renderer.restore();api.resolveAnimationFrame()}
 machine.advanceAndApply(0)
 switcher=(lit)=>{
 cancelAnimationFrame(frame)
 input.value=lit
 node.dataset.light=String(lit)
 let last=performance.now(),elapsed=0
 function advance(t:number){
 const dt=Math.min(.08,(t-last)/1000)
 elapsed+=dt;last=t
 machine.advanceAndApply(dt);paint()
 if(elapsed<1.15)frame=requestAnimationFrame(advance)
 }
 if(reduced()){for(let n=0;n<75;n++)machine.advanceAndApply(1/60);paint()}
 else frame=requestAnimationFrame(advance)
 }
 switcher(sunlight)
 ready=true
 dispose=()=>{cancelAnimationFrame(frame);machine.delete();board.delete();file.unref();renderer.delete()}
 }
 void setup().catch(()=>{if(active)failed=true})
 return ()=>{active=false;dispose?.()}
 }
</script>
<section class="stage garden">
 <header class="mast"><b>{s.direction}</b><span class="micro">Glasshouse / Plot {s.number}</span></header>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <div class="copy"><span class="micro">Botanical studies &nbsp; · &nbsp; {s.number}</span>
 <h1>{s.name}</h1><a href={url(s,true)}>Plant notes ↗</a></div>
 <div class="specimen"><canvas width="640" height="640" data-bloom aria-label="Bloom responding to sunlight" {@attach grow}></canvas></div>
 <div class="foot strip">
 <span class="micro" aria-live="polite">{failed?'Static specimen':sunlight?'In bloom':'At rest'}</span>
 <button class="solid" data-action disabled={!ready} aria-pressed={sunlight} onclick={()=>{sunlight=!sunlight;switcher?.(sunlight)}}>{sunlight?'Close petals −':'Open petals +'}</button>
 </div>
</section>
<style>
.garden{display:flex;flex-direction:column-reverse;justify-content:center;padding-bottom:125px;gap:8px}
.garden .bg{opacity:.4}
.garden:after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#091b14cc,transparent 88%)}
.garden .specimen{align-self:center;width:min(79vw,43dvh);aspect-ratio:1;border:1px solid #fbffe340;border-radius:50%;background:#091b1477}
.specimen canvas{width:100%;height:100%}
.garden h1{font:italic 400 calc(var(--cap)*min(22vw,12dvh))/1 Instrument;letter-spacing:-.04em;margin-top:8px}
@media(min-width:768px){:global(.feature) .garden{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding-bottom:98px}.garden h1{font-size:calc(var(--cap)*12vw)}.garden .specimen{width:min(45vw,68dvh);justify-self:end}}
</style>
