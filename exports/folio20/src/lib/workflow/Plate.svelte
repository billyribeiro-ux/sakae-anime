<script lang="ts">
 import {untrack} from 'svelte'
 import {string,pipe,trim,minLength,maxLength,safeParse} from 'valibot'
 import {paint} from './paint'
 import type {Args} from './record'
 import lottie from 'lottie-web/build/player/lottie_light'
 let {score:s,paused,progress,celebrate}:Args&{celebrate:()=>void}=$props()
 let value=$state(untrack(()=>s.title))
 let sealed=$state(false),error=$state(false),zoom=$state(false)
 function submit(e:SubmitEvent){
  e.preventDefault()
  if(sealed){sealed=false;return}
  const result=safeParse(pipe(string(),trim(),minLength(3),maxLength(25)),value)
  error=!result.success
  if(result.success){value=result.output;sealed=true;celebrate()}
 }
 function draw(c:HTMLCanvasElement){paint(c.getContext('2d')!,s)}
 function seal(node:HTMLDivElement){
    const a=lottie.loadAnimation({container:node,renderer:'svg',autoplay:!paused,loop:false,animationData:{
      v:'5.9.0',w:100,h:100,fr:30,ip:0,op:20,assets:[],
      layers:[{ty:4,ind:1,ip:0,op:20,st:0,sr:1,ks:{p:{a:0,k:[50,50,0]},a:{a:0,k:[0,0,0]},o:{a:0,k:100},r:{a:0,k:-20},s:{a:1,k:[{t:0,s:[5,5,100],i:{x:.23,y:1.5},o:{x:.1,y:.7}},{t:16,s:[100,100,100]}]}},
      shapes:[{ty:'sr',sy:1,d:1,pt:{a:0,k:12},p:{a:0,k:[0,0]},r:{a:0,k:0},ir:{a:0,k:38},is:{a:0,k:0},or:{a:0,k:49},os:{a:0,k:0}},{ty:'fl',c:{a:0,k:[.9,.23,.11,1]},o:{a:0,k:100},r:1}]}]
    }})
    if(paused)a.goToAndStop(18,true)
    return ()=>a.destroy()
 }
</script>
<div class="case" class:mirror={s.layout%2===0}>
 <button class="art enter" aria-label="Magnify specimen" aria-pressed={zoom} onclick={()=>zoom=!zoom}>
  <canvas width="1000" height="1000" style:transform={'rotate('+(progress*24-9)+'deg) scale('+(zoom?1.65:.88+.18*progress)+')'} {@attach draw}></canvas>
  <small class="micro">{zoom?'− Detail':'+ Enlarge'}</small>
 </button>
 <form onsubmit={submit}>
  <span class="micro">{s.item} {s.code} · {s.seed%145+13} mm</span>
  <h1>{s.place}<br />{s.metric}</h1>
  <label class="micro" for="accession">Accession name</label>
  <input id="accession" bind:value disabled={sealed} aria-invalid={error}/>
  {#if error}<p role="alert">Use 3 to 25 characters.</p>{/if}
  <button class="fill">{sealed?'Reopen record':'Seal record'}</button>
  {#if sealed}<div class="seal" {@attach seal}></div>{/if}
 </form>
</div>
<style>
 .case{display:grid;height:100%;grid-template-rows:minmax(250px,1fr) auto;gap:14px}
 .case .art{position:relative;overflow:hidden;display:grid;place-items:center;width:100%;height:100%;container-type:size;padding:0;background:none!important}
 canvas{width:min(100cqw,100cqh);height:auto;transition:transform .3s ease-out}
 small{position:absolute;bottom:4px;right:6px;color:var(--ink);background:var(--paper);padding:3px}
 form{position:relative;display:grid;gap:10px}
 form h1{margin-bottom:12px}
 form input{border:1px solid var(--fade)!important;width:100%}
 .seal{position:absolute;right:0;top:0;width:76px}
 @container(min-width:700px){
   .case{grid-template-columns:60% 1fr;grid-template-rows:1fr;align-items:center;gap:5vw}
   .mirror{grid-template-columns:1fr 60%}
   .mirror button.art{order:2}
   form{gap:20px}
   form h1{font-size:clamp(50px,6.5vw,108px)!important}
 }
</style>
