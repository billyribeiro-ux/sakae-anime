<script lang="ts">
 import type {Site} from '../site'
 import {photo} from '../site'
 let {s}:{s:Site}=$props()
 let player:HTMLVideoElement
 let playing=$state(false),voice=$state(false),t=$state(0),opened=$state(false)
 const lines=[
 ['At the quayside','Where hulls meet','Beyond the breakwater'],
 ['Glass begins as mineral','Heat softens the edges','Light finds a way through'],
 ['Overlapping leaves','Rain collects','Water travels down'],
 ['Below the surface','A reef in close-up','A landscape of colour'],
 ['The front of the ice','A fracture','Where meltwater gathers'],
 ['Contours of the hillside','Between the rows','Leaves for the harvest'],
 ['Inside the colony','A single cell','A thousand workers'],
 ['When windows light up','The avenues','Beyond the skyline'],
 ['The face of the cliff','Layers exposed','What the water left'],
 ['Across the fields','The standing crop','A change in the wind']
 ]
 let chapter=$derived(Math.min(2,Math.floor(t/4)))
 function play(at?:number){
 if(at!==undefined)player.currentTime=at
 if(!player.paused&&at===undefined){player.pause();return}
 opened=true
 void player.play().catch(()=>{opened=false})
 }
</script>
<section class="short" data-step={chapter} class:opened>
 <canvas data-gl class="bg" aria-label={s.alt}></canvas>
 <video bind:this={player} poster={photo(s)} playsinline muted={!voice} preload="metadata" ontimeupdate={()=>t=player.currentTime} onplay={()=>playing=true} onpause={()=>playing=false} onended={()=>{opened=false;t=0}} aria-label={s.direction+' · instrumental film'}>
 <source src={s.film.replace('.webm','-tall.webm')} media="(orientation:portrait)" type="video/webm"/>
 <source src={s.film} type="video/webm"/>
 </video>
 <header class="micro">◼ &nbsp; Field films &nbsp; / &nbsp; {s.number}</header>
 <div class="copy">
 <div class="micro">{s.direction} &nbsp; / &nbsp; 00:12</div>
 <h1>{s.name}</h1>
 </div>
 <div class="transport">
 <div class="strip">
 <button data-action aria-pressed={playing} onclick={()=>play()}>{playing?'Ⅱ Pause':'▶ Watch film'}</button>
 <span>{lines[s.style][chapter]}</span>
 <button class="audio" aria-pressed={voice} onclick={()=>{voice=!voice;player.muted=!voice}}>Sound {voice?'on':'off'}</button></div>
 <div class="chapters">
 {#each lines[s.style] as caption,j (caption)}
 <button aria-label={caption} style:--progress={Math.min(1,Math.max(0,(t-j*4)/4))} onclick={()=>play(j*4)}>0{j+1}</button>
 {/each}
 </div>
 </div>
</section>
<style>
.short{position:relative;isolation:isolate;min-height:max(100dvh,500px);display:flex;flex-direction:column;justify-content:space-between;padding:32px var(--gap) 16px;color:#fff8ed;background:black}
video,.short:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;opacity:0;transition:opacity .9s}
.short:after{content:'';z-index:-1;background:linear-gradient(#0009,transparent 45%,#000c);opacity:1}
.opened video{opacity:1}
.copy{text-align:left;transition:opacity .6s;text-shadow:0 2px 18px #0006}
.opened .copy{opacity:0}
.copy h1{font:italic 400 calc(var(--cap)*min(27vw,28dvh))/1 Instrument;letter-spacing:-.05em}
.transport button{padding:0}
.transport span{display:none}
.chapters{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.chapters button{position:relative;justify-content:start;font:12px Mono}
.chapters button:before{position:absolute;inset:auto 0 0;height:3px;content:'';background:linear-gradient(to right,var(--accent) calc(100% * var(--progress)),#fff5 0)}
@media(min-width:768px){.transport span{display:block;font:italic clamp(28px,3vw,55px) Instrument}}
</style>
