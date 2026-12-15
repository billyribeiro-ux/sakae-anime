<script lang="ts">
 import {type Site,url} from './site'
 import {reduced} from './motion'
 let {s}:{s:Site}=$props()
 let p=$state(0)
 let stage=$state<HTMLElement>()
 function scrub(v:HTMLVideoElement){
 const quiet=reduced()
 let id=0,goal=0
 function tick(){
 id=0
 p=quiet?goal:p+(goal-p)*.14
 if(Math.abs(goal-p)<.001)p=goal
 if(v.readyState>=1&&!v.seeking&&Number.isFinite(v.duration))v.currentTime=Math.max(0,Math.min(v.duration-.05,p*v.duration))
 if(p!==goal||v.seeking&&Math.abs(v.currentTime-p*v.duration)>.07)id=requestAnimationFrame(tick)
 }
 function read(){
 if(!stage)return
 goal=Math.min(1,Math.max(0,-stage.getBoundingClientRect().top/(stage.offsetHeight-innerHeight)))
 if(!id)id=requestAnimationFrame(tick)
 }
 window.addEventListener('scroll',read,{passive:true});window.addEventListener('resize',read);v.addEventListener('loadedmetadata',read);read()
 return ()=>{cancelAnimationFrame(id);window.removeEventListener('scroll',read);window.removeEventListener('resize',read);v.removeEventListener('loadedmetadata',read)}
 }
 function go(){if(stage)window.scrollTo({top:stage.offsetTop+(stage.offsetHeight-innerHeight)*(p<.25?.5:p<.75?1:0),behavior:reduced()?'instant':'smooth'})}
</script>
<section bind:this={stage} class="journey">
 <div class="screen">
 <canvas class="bg" data-gl aria-label={s.alt} style:scale={1+p*.25}></canvas>
 <div class="shade"></div>
 <video class="cut" style:opacity={.12+p*.8} muted playsinline preload="auto" src={s.film} aria-label="Scroll controlled film" {@attach scrub}></video>
 <header class="mast"><b>{s.direction}</b><span class="micro">Field film &nbsp; / &nbsp; No. {s.number}</span></header>
 <div class="type" style:opacity={Math.max(0,1-p*2.3)}>
 <div class="micro">A landscape in three movements</div>
 <h1>{s.name}</h1>
 </div>
 <p style:opacity={Math.max(0,1-Math.abs(.5-p)*3)}>{s.intro}</p>
 <div class="end" style:opacity={Math.max(0,(p-.7)/.3)}><a href={url(s,true)} tabindex={p>.85?0:-1}>The field notes ↗</a></div>
 <div class="foot strip">
 <button class="outline" data-action onclick={go}>{p<.25?'Next scene ↓':p<.75?'Final scene ↓':'Replay ↑'}</button>
 <span class="micro">Scroll &nbsp; / &nbsp; {String(Math.round(p*100)).padStart(3,'0')}%</span>
 </div>
 </div>
</section>
<style>
.journey{height:300dvh;background:#151411}
.screen{position:sticky;top:0;height:100dvh;isolation:isolate;overflow:hidden;display:grid;place-items:center;text-align:center;color:white;padding:0 var(--gap)}
.shade,.cut{position:absolute;inset:0;width:100%;height:100%;z-index:-1;object-fit:cover}
.cut{mix-blend-mode:screen;pointer-events:none}
.shade{background:linear-gradient(#050706a6,#06070344 42%,#08090abc)}
.type,p,.end{grid-area:1/1}
.type .micro{text-shadow:0 2px 9px #121314}
.screen h1{font:italic 400 calc(var(--cap)*min(24vw,25dvh))/1 Instrument;letter-spacing:-.05em;filter:drop-shadow(0 3px 20px #0006)}
p,.end a{font:400 clamp(35px,6vw,108px)/1.04 Instrument;letter-spacing:-.03em;text-shadow:0 3px 12px #000}
p{max-width:20ch}
.end{z-index:2}
.end a{background:#111b;padding:.25em}
</style>
