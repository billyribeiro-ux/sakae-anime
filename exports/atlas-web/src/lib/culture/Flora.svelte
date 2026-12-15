<script lang="ts">
 import {type Site,photo,film,url} from '../site'
 let {s,story}:{s:Site;story:boolean}=$props()
 let zoom=$state(100)
 let v=$derived(s.variant)
 const textures=['Tracing paper','Cotton rag','Card','Washi','Linen','Tissue','Woodblock','Screen print','Gouache','Silk']
</script>

<div class="press" class:rect={v%3===1} class:round={v%3===2} class:mirror={v%2===1}>
 <header><span aria-hidden="true">✿</span>{s.name}</header>
 {#if story}
  <article>
   <a data-back href={url(s)}>← Back to the plate</a>
   <div>
    <small>{textures[v]} &nbsp; / &nbsp; {s.credit}</small>
    <h1>{s.title}</h1>
    <p>{s.story}</p>
   </div>
   <img src={photo(s)} alt={s.alt}/>
  </article>
 {:else}
  <section class="study">
   <div class="label">
    <small>{s.credit}</small>
    <h1>{s.title}</h1>
    <p>{s.intro}</p>
    <a data-story href={url(s,true)}>Studio notes ↗</a>
   </div>
   <figure>
    <div class="plate">
     <canvas data-gl aria-label={s.alt} style:scale={zoom/100}></canvas>
    </div>
    <svg viewBox="0 0 100 100" aria-hidden="true">
     {#each Array(5+v) as _,i (i)}
      <ellipse cx="50" cy="30" rx="12" ry="27" transform={'rotate('+360*i/(5+v)+' 50 50)'}/>
     {/each}
     <circle cx="50" cy="50" r="7"/>
    </svg>
   </figure>
   <label>Magnify <input type="range" min="100" max="280" bind:value={zoom}/><output>{zoom}%</output></label>
   <a class="scroll" href="#print">Colour study ↓</a>
  </section>
  <section id="print">
   <small>{textures[v]} &nbsp; / &nbsp; Palette proof</small>
   <h2 data-drift>{s.credit.split(' · ')[1]}</h2>
   <div class="chips" data-reveal>
    {#each [s.dark,s.accent,s.light] as color (color)}
     <div><div class="chip" style:background={color}></div>{color}</div>
    {/each}
   </div>
  </section>
  <footer>
   <video data-film src={film(s)} muted playsinline loop aria-label="Moving botanical print"></video>
   <p>{s.name} <span aria-hidden="true">✿</span></p>
  </footer>
 {/if}
</div>
<style>
 .press{font:var(--micro) Mono,monospace}
 header{display:flex;align-items:center;gap:.4em;padding:0 var(--edge);height:84px;border-bottom:1px solid;font:700 clamp(1.6rem,3vw,3rem) Bricolage,sans-serif;letter-spacing:-.05em}
 header span{font:1.4em serif}
 .study,article{display:grid;align-items:center;padding:var(--edge);min-height:calc(100dvh - 84px);gap:1.2rem}
 small,a,label{font:inherit;text-transform:uppercase;letter-spacing:.05em}
 h1,h2{font:400 17vw/1.04 Fraunces,serif;letter-spacing:-.08em;margin:.1em 0}
 p{font:400 clamp(1.15rem,2.15vw,2.5rem)/1.2 Bricolage,sans-serif;max-width:24ch;letter-spacing:-.02em}
 .label a{margin-top:1rem;border:1px solid;border-radius:99px;padding:0 1.6rem;background:var(--accent)}
 figure{position:relative;height:max(36dvh,265px);rotate:var(--tilt);margin:1rem 4vw}
 .plate{width:100%;height:100%;border-radius:48% 52% 60% 40% / 36% 46% 54% 64%;overflow:hidden}
 .rect .plate{border-radius:0;box-shadow:10px 10px var(--accent)}
 .round .plate{border-radius:50%}
 canvas{width:100%;height:100%}
 svg{position:absolute;bottom:-6%;right:-7%;width:30%;fill:var(--accent);stroke:var(--dark);stroke-width:.75}
 svg circle{fill:var(--dark)}
 label{display:flex;gap:1rem;align-items:center}
 input{accent-color:var(--dark);flex:1;min-width:44px;height:44px;cursor:pointer}
 output{width:4ch}
 #print{text-align:center;padding:9vw var(--edge);border-top:1px solid}
 h2{font-size:18vw}
 .chips{display:flex;justify-content:center;gap:2vw}
 .chip{width:26vw;aspect-ratio:1;margin-bottom:1rem;border:1px solid;border-radius:50%}
 footer{background:var(--dark);color:var(--light);padding:var(--edge);display:flex;flex-direction:column;gap:4vh;align-items:center}
 video{width:min(80vw,740px);aspect-ratio:1.45}
 article img{width:100%;max-height:70vh}
 article p{max-width:34ch}
 article a{justify-self:start}
 @media(min-width:768px){
 .study,article{grid-template-columns:1fr 1fr;grid-template-rows:1fr auto;column-gap:3vw}
 figure{height:max(54dvh,420px);margin:1rem 2vw}
 .mirror figure{grid-column:1;grid-row:1}
 .mirror label{grid-column:1;grid-row:2}
 label{grid-column:2}
 .scroll{grid-area:2/1;justify-self:start}
 .mirror .scroll{grid-area:2/2}
 h1{font-size:8.8vw}
 .label a{margin-top:3rem}
 article{grid-template-rows:auto 1fr}
 article a{grid-column:span 2}
 }
 @media(prefers-reduced-motion:no-preference){
 canvas{transition:scale .26s ease-out}
 @supports(animation-timeline:view()){
 svg{animation:turn linear both;animation-timeline:view()}
 }}
 @keyframes turn{to{rotate:140deg}}
</style>
