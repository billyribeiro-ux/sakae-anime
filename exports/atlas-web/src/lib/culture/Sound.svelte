<script lang="ts">
 import {type Site,photo,film,url} from '../site'
 let {s,story}:{s:Site;story:boolean}=$props()
 let active=$state(0)
 const performers=['Keel House','Trio Sola','Gale Script','Poly Vale','Woodwire','Kestrel FM','Arden Falls','Mica Twin','Noon System','Wren Pool']
 const times=['19.30','21.00','23.00']
 const sets=['Opening session','Live set','Closing session']
 let v=$derived(s.variant)
</script>

<div class="poster" class:flip={v%2===1} class:cut={v%3===0} class:reverse={v%4===2}>
 <header>
  <span class="mark" aria-hidden="true">{#each Array(7) as _,i (i)}<i style:height={12+(i*7+v*3)%22+'px'}></i>{/each}</span>
  <strong>{s.credit}</strong>
  <a href="#sets">Lineup ↓</a>
 </header>
 {#if story}
  <article>
   <a data-back href={url(s)}>← {s.name}</a>
   <h1>{s.title}</h1>
   <img src={photo(s)} alt={s.alt}/>
   <p>{s.story}</p>
  </article>
 {:else}
  <section class="cover">
   <div class="shot"><canvas data-gl data-lift aria-label={s.alt}></canvas></div>
   <h1>{s.name.split(' ')[0]}<br/>{s.name.split(' ')[1]}</h1>
   <aside><b>{String(v+1).padStart(2,"0")}</b>LIVE<br/>SERIES</aside>
   <footer><span>{s.title}</span><a data-story href={url(s,true)}>Festival info ↗</a></footer>
  </section>
  <section class="manifest">
   <p data-reveal>{s.intro}</p>
   <video data-film src={film(s)} muted playsinline loop aria-label="Festival motion ident"></video>
  </section>
 {/if}
 <section id="sets">
  <h2 data-drift>On stage</h2>
  {#each times as slot,i (slot)}
   <button aria-expanded={active===i} onclick={()=>active=active===i?-1:i}>
    <span>{slot}</span>{performers[(v+i*3)%10]}<b>{active===i?'−':'+'}</b>
   </button>
   {#if active===i}<div class="details">{sets[i]} · {i===1?'North room':'Main floor'} · {i===2?'90':'60'} min</div>{/if}
  {/each}
 </section>
</div>
<style>
 .poster{background:var(--dark);color:var(--light);font-weight:800;text-transform:uppercase;--hi:var(--accent)}
 .reverse{background:var(--accent);color:var(--dark);--hi:var(--dark)}
 .reverse .cover h1{text-shadow:-1px -1px 0 var(--accent),1px 1px 0 var(--accent),0 0 .3em var(--accent)}
 .shot::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#0008,transparent 86%);pointer-events:none}
 .reverse .shot::after{background:linear-gradient(0deg,var(--accent),transparent 85%);opacity:.74}
 header,footer{display:flex;align-items:center;gap:1.1rem;font:700 var(--micro) Mono,monospace;letter-spacing:.03em}
 header{height:84px;padding:0 86px 0 var(--edge)}
 header a, footer a{margin-left:auto}
 .mark{display:flex;align-items:center;gap:2px}
 i{width:3px;background:currentColor}
 .cover{min-height:calc(100dvh - 84px);display:grid;position:relative;grid-template:1fr 74px / 1fr;padding:0 var(--edge)}
 .shot{position:absolute;inset:0 var(--edge) 74px;overflow:hidden}
 canvas{width:100%;height:100%}
 h1,h2{font:900 21vw/.85 Archivo,sans-serif;letter-spacing:-.075em}
 .cover h1{position:relative;align-self:end;padding:0 0 5vw 2vw;color:var(--hi);text-shadow:0 .025em .08em #0006;pointer-events:none}
 .flip h1{text-align:right;padding-right:3vw}
 .cut h1{font-style:italic}
 .cut .shot{clip-path:polygon(0 0,85% 0,100% 14%,100% 100%,0 100%)}
 .flip .shot{clip-path:polygon(0 10%,12% 0,100% 0,100% 90%,88% 100%,0 100%)}
 aside{position:absolute;right:7vw;top:5vh;width:clamp(95px,11vw,180px);aspect-ratio:1;border-radius:50%;display:grid;place-content:center;text-align:center;background:var(--accent);color:var(--dark);font:700 var(--micro)/1 Mono,monospace;rotate:calc(15deg + var(--tilt))}
 aside b{font:900 clamp(2rem,4vw,4rem)/1 Archivo,sans-serif}
 .flip aside{right:auto;left:8vw}
 .manifest,#sets,article{padding:9vw var(--edge)}
 .manifest{background:var(--accent);color:var(--dark);display:grid;gap:5vw;align-items:center}
 p{font-size:clamp(2rem,4vw,5rem);line-height:1.02;letter-spacing:-.04em}
 video{width:100%;aspect-ratio:1.4}
 h2{text-align:center;font-size:16vw;margin-bottom:6vw}
 #sets button{display:flex;width:100%;justify-content:space-between;border-top:2px solid;padding:1em 0;font:700 clamp(1.25rem,4vw,5rem)/1 Unbounded,sans-serif;letter-spacing:-.05em;text-transform:uppercase}
 button span,.details{font:var(--micro) Mono,monospace;letter-spacing:0}
 .details{text-align:center;padding-bottom:2em}
 article{padding-top:2vw}
 article h1{font-size:13vw;margin:4vw 0}
 article img{width:100%;height:55vh;margin:4vw 0}
 @media(min-width:768px){
 .manifest{grid-template-columns:1.1fr 1fr}
 .cover h1{font-size:min(18vw,32vh)}
 .shot{left:24%;right:var(--edge)}
 .flip .shot{left:var(--edge);right:24%}
 }
</style>
