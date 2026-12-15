<script lang="ts">
 import type {Site} from '../catalog'
 import {photo} from '../site'
 import {tales,opening} from './journeyStories'
 let {s}:{s:Site}=$props()
 let route=$state<number[]>([])
 let tale=$derived(tales[s.style])
 let part=$derived(route.length)
 let turn=$derived(part?tale.next[route[0]]:tale.opening)
 let leaf=$derived((route[0]??0)*2+(route[1]??0))
 let reason=$derived(part===2?tale.endings[leaf]:part?turn[0]:opening(s.style,s.variant))
 let offset=$derived(part===2?3+leaf:1+(route[0]??0))
 let theme=$derived((s.style+s.variant)%4)
 function choose(n:number){route=part===2?[]:[...route,n]}
 import {retain} from '../retain'
 retain(()=>s.slug,()=>({route}),v=>{({route}=v)})
</script>
<section class={'journal layout'+theme} data-step={part}>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 {#if part}
 {#key offset}<img class="land" src={photo(s,offset)} alt=""/>{/key}
 {/if}
 <div class="tint"></div>
 <header><i aria-hidden="true">✳</i>{s.direction} <span>Short fiction &nbsp; / &nbsp; {s.number}</span></header>
 <div class="intro">
 <div class="micro">A story in three parts</div>
 <h1 style:--length={Math.max(4,s.name.length)}>{s.name}</h1>
 <p>{tale.title}</p>
 </div>
 <div class="leaf">
 <div class="chapter">
 <span class="micro">{part===2?'Ending 0'+(leaf+1)+' of 04':'Chapter 0'+(part+1)}</span>
 <div aria-hidden="true">{#each [0,1,2] as i (i)}<b class:lit={part>=i}></b>{/each}</div>
 </div>
 <div aria-live="polite" aria-atomic="true">
 {#key part}<p class="paragraph">{reason}</p>{/key}
 </div>
 <div class="options">
 <button data-action onclick={()=>choose(0)}>{part===2?'Read again':turn[1]} <span>{part===2?'↺':'↗'}</span></button>
 {#if part<2}<button onclick={()=>choose(1)}>{turn[2]} <span>↗</span></button>{/if}
 {#if part>0}<button class="back" onclick={()=>route=route.slice(0,-1)}>← Previous page</button>{/if}
 </div>
 </div>
</section>
<style>
.journal{--paper:#faf4df;--ink:#201d17;display:grid;grid-template-rows:auto minmax(230px,1fr) auto;position:relative;overflow:clip;isolation:isolate;min-height:100dvh;color:#fffbef;background:#0a1924;padding:0 var(--gap) 32px}
.land,.tint{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.land{animation:pull 1.25s var(--ease) both}
@keyframes pull{from{opacity:0;transform:scale(1.14);clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
.tint{z-index:-1;background:linear-gradient(#0b14169c,#0b14163a 32%,#080e15ed)}
header{display:flex;align-items:center;gap:14px;height:74px;font:550 clamp(16px,1.45vw,25px) Archivo;letter-spacing:-.025em;padding-right:62px;border-bottom:1px solid #fff6}
header i{font:28px Archivo;color:var(--accent)}
header span{margin-left:auto;display:none;font:12px Mono;letter-spacing:.04em;text-transform:uppercase}
.intro{align-self:center;filter:drop-shadow(0 1px 14px #0005);padding:30px 0}
.journal .intro h1{font:400 min(calc(124vw / var(--length)),24vw,14dvh)/.98 Instrument;letter-spacing:-.04em;margin:10px 0}
.intro p{font:italic 400 clamp(24px,3vw,52px)/1.05 Instrument}
.leaf{background:var(--paper);color:var(--ink);padding:clamp(21px,3vw,56px);min-width:0}
.chapter,.chapter div{display:flex;align-items:center;justify-content:space-between;gap:6px}
.chapter b{height:2px;background:currentColor;opacity:.22;width:18px}
.chapter .lit{opacity:1}
.paragraph{font:420 clamp(23px,2.55vw,48px)/1.12 Newsreader;letter-spacing:-.03em;margin:clamp(28px,4dvh,50px) 0;animation:read .85s var(--ease) both}
@keyframes read{from{opacity:0;transform:translateY(18px)}}
.options{display:grid;border-bottom:1px solid currentColor}
.journal .options button{padding:7px 0;border-top:1px solid currentColor;justify-content:space-between;font:530 clamp(15px,1.28vw,21px) Archivo;min-height:50px;text-align:left;transition:padding .5s var(--ease)}
.options button span{font-size:21px}
.journal .options .back{font-size:14px}
.layout1 .intro,.layout3 .intro{text-align:center}
.layout1 .leaf,.layout3 .leaf{color:white;background:none;padding:0}
.layout1 .tint,.layout3 .tint{background:linear-gradient(#0b14169c,#0b141669 30%,#080e15ed 87%)}
.layout1 .intro h1{font-style:italic}
.layout2{--paper:#ebdfbf}
.layout2 .intro h1,.layout3 .intro h1{font-family:Bricolage;letter-spacing:-.075em;font-weight:650;font-size:min(calc(110vw / var(--length)),20vw,14dvh)}
.layout3 .paragraph{font-family:Archivo;font-size:clamp(20px,2vw,36px)}
@media(min-width:768px){
 header span{display:block}
 .leaf{width:min(76%,630px);justify-self:end}
 .layout2 .leaf{justify-self:start}
 .layout1 .leaf,.layout3 .leaf{justify-self:center}
 .layout1 .leaf{text-align:center}
 .layout1 .options,.layout3 .options{display:flex;flex-wrap:wrap;justify-content:center;gap:24px;border-top:1px solid #fff8;border-bottom:0}
 .layout1 .options button,.layout3 .options button{gap:20px;border:0}
}
@media(min-width:1000px) and (min-aspect-ratio:1/1){
 .journal{grid-template-rows:auto 1fr;grid-template-columns:minmax(0,1fr) 41%;gap:4vw}
 header{grid-column:1/-1}
 .leaf,.layout2 .leaf{width:100%;align-self:center}
 .journal .intro h1{font-size:min(calc(65vw / var(--length)),15vw,21dvh)}
 .layout2{grid-template-columns:41% minmax(0,1fr)}
 .layout2 .intro{order:1;text-align:right}
 .layout1,.layout3{grid-template-rows:auto 1fr auto;grid-template-columns:1fr;padding-bottom:5dvh}
 .layout1 .intro h1,.layout3 .intro h1{font-size:min(calc(118vw / var(--length)),22vw,24dvh)}
 .layout1 .leaf,.layout3 .leaf{width:min(80%,1024px);text-align:center}
 .layout3 .intro{text-align:left}
 .layout3 .leaf{display:grid;grid-template-columns:1.5fr 1fr;gap:0 7vw;width:100%;text-align:left;align-items:center}
 .layout3 .chapter{grid-column:1/2}
 .layout3 .paragraph{margin:18px 0}
 .layout3 .options{grid-area:1/2/3/3;display:grid;gap:0;border:0}
 .layout3 .options button{border-top:1px solid #fff8}
}
@media(hover:hover) and (pointer:fine){.journal .options button:hover{padding-inline:8px;text-decoration:underline;text-underline-offset:4px}}
</style>
