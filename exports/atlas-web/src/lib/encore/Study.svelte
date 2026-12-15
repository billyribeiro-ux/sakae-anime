<script lang="ts">
 import type {Site} from '../site'
 import {photo} from '../site'
 import {sites} from './sites'
 let {s}:{s:Site}=$props()
 let mode=$derived(s.variant)
 const titles=['Aperture','Saturation','Horizon','Double print','Magnification','Temperature','Corners','Perspective','Reflection','Negative space']
 let pick=$state(0),amount=$state(48),x=$derived(amount/100)
 let item=$derived(sites[(s.series??0)*10+(mode+pick)%10])
 let effect=$derived([
 'clip-path:circle('+(8+x*56)+'% at 50% 50%)',
 'filter:saturate('+x*1.85+')',
 'clip-path:inset('+((1-x)*43)+'% 0)',
 'clip-path:inset(0 '+amount+'% 0 0)',
 'transform:scale('+(1+2*x)+')',
 'filter:sepia('+x*.82+') hue-rotate('+(-32+40*x)+'deg)',
 'border-radius:'+x*50+'%',
 'transform:perspective(800px) rotateY('+((x-.5)*75)+'deg) scale(.8)',
 'clip-path:inset(0 0 0 '+amount+'%);transform:scaleX(-1)',
 'transform:scale('+(1-.7*x)+')'
 ][mode])
</script>
<section class="study">
 <div class="controls">
 <small>Print room &nbsp; / &nbsp; {s.credit}</small>
 <h2>{titles[mode]}</h2>
 <div class="tools"><label for="amount">{titles[mode]} &nbsp; {amount}%</label><input id="amount" type="range" min="0" max="100" bind:value={amount}/></div>
 <div class="shots">{#each [0,1,2] as k (k)}
 <button aria-label={'Study print '+(k+1)} aria-pressed={pick===k} onclick={()=>pick=k}><img loading="lazy" alt="" src={photo(s,k)}/></button>
 {/each}
 <button class="reset" onclick={()=>{pick=0;amount=48}}>Reset</button></div>
 </div>
 <figure>
 {#if mode===3||mode===8}<img loading="lazy" src={photo(item,mode===8?0:1)} alt=""/>{/if}
 <img style={effect} loading="lazy" src={photo(item)} alt={item.alt}/>
 </figure>
</section>
<style>
.study{padding:clamp(56px,9vw,160px) 5vw;display:grid;align-items:center;gap:6vw;background:var(--dark);color:var(--light)}
small,label,button{font:500 clamp(11px,.94vw,16px) Mono;text-transform:uppercase}
h2{font-size:clamp(32px,6vw,108px);letter-spacing:-.055em;line-height:1;font-weight:530;margin:34px 0}
figure{position:relative;overflow:hidden;aspect-ratio:1.2;background:var(--accent)}
figure img{position:absolute;inset:0}
img{width:100%;height:100%;object-fit:cover;display:block}
button{background:none;border:0;padding:0;min-width:48px;min-height:48px}
.shots{display:flex;align-items:center;gap:12px}
.shots button:not(.reset){width:clamp(52px,5vw,88px);aspect-ratio:1;height:auto}
button[aria-pressed=true]{outline:2px solid var(--accent);outline-offset:4px}
input{display:block;accent-color:var(--accent);width:100%;height:45px;margin:6px 0 28px}
.reset{margin-left:auto}
@media(min-width:768px){.study{grid-template-columns:minmax(0,4fr) minmax(0,5fr)}figure{aspect-ratio:1}h2{font-size:min(4.6vw,88px)}}
@media(hover:hover) and (pointer:fine){button:hover{opacity:.75}}
</style>
