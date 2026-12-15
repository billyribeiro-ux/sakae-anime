<script lang="ts">
 import {type Site,photo,url} from './site'
 import {sites} from './catalog'
 let {s}:{s:Site}=$props()
 let pick=$state(0),expanded=$state(false),delta=$state(0)
 let current=$derived(sites[s.seed-s.variant+(s.variant+pick)%10])
 let start=0,dragging=false,lock=false
 function distance(index:number){return ((index-pick+15)%10)-5}
 function move(v:number){pick=(pick+10+v)%10;expanded=false}
 function key(e:KeyboardEvent){
 if(e.key==='ArrowLeft')move(-1)
 if(e.key==='ArrowRight')move(1)
 if(e.key==='Escape')expanded=false
 }
 function drag(node:HTMLElement){
 const down=(e:PointerEvent)=>{start=e.clientX;dragging=true;lock=false}
 const slide=(e:PointerEvent)=>{if(dragging)delta=e.clientX-start}
 const up=()=>{
 if(!dragging)return
 if(Math.abs(delta)>35){move(delta<0?1:-1);lock=true}
 delta=0;dragging=false
 }
 node.addEventListener('pointerdown',down)
 window.addEventListener('pointermove',slide);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)
 return ()=>{node.removeEventListener('pointerdown',down);window.removeEventListener('pointermove',slide);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)}
 }
</script>
<svelte:window onkeydown={key}/>
<section class="stage museum">
 <canvas data-gl class="bg" aria-label={s.alt}></canvas>
 <header class="mast"><b>{s.direction}</b><span class="micro">Gallery {s.number} / Drag to browse</span></header>
 <h1>{s.name}</h1>
 <div class="track" class:expanded style:--drag={delta+'px'} {@attach drag}>
 {#each Array(10) as _,k (k)}
 <button class:outside={Math.abs(distance(k))>3} style:--off={distance(k)} style:--abs={Math.abs(distance(k))} style:z-index={8-Math.abs(distance(k))} tabindex={k===pick?0:-1} aria-label={expanded?'Close photograph':'Enlarge photograph'} disabled={k!==pick} onclick={e=>{if(!lock||e.detail===0)expanded=!expanded;lock=false}}>
 <img draggable="false" src={photo(s,k)} alt={sites[s.seed-s.variant+(s.variant+k)%10].alt}/>
 </button>
 {/each}
 </div>
 <div class="foot strip">
 <a href={url(current,true)}>{current.name} ↗</a>
 <div class="row">
 <button aria-label="Previous room" class="outline" onclick={()=>move(-1)}>←</button>
 <span class="micro" aria-live="polite">{current.number} / 10</span>
 <button aria-label="Next room" data-action class="outline" onclick={()=>move(1)}>→</button>
 </div>
 </div>
</section>
<style>
.museum{text-align:center}
.museum .bg{opacity:.19;filter:grayscale(.5)}
.museum h1{font:500 calc(var(--cap)*min(17vw,13dvh))/1 Instrument;margin-top:2dvh}
.track{position:absolute;inset:30% 0 18%;perspective:1000px;touch-action:pan-y;user-select:none;cursor:grab}
.track button{position:absolute;top:0;left:50%;width:min(64vw,72dvh);height:100%;display:block;opacity:clamp(0,1.4 - var(--abs)*.48,1);padding:0;transform:translateX(calc(-50% + 94% * var(--off) + var(--drag))) translateZ(calc(-190px * var(--abs))) rotateY(calc(-21deg * var(--off)));transition:transform 1s var(--ease),opacity .7s;cursor:zoom-in}
.track button.outside{display:none}
.track button[disabled]{pointer-events:none}
.track button img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.track.expanded button:not([disabled]){transform:translateX(-50%) scale(1.27);cursor:zoom-out}
@media(min-width:768px){.track button{width:46vw}.track{inset:30% 0 17%}.museum h1{margin-top:0}}
</style>
