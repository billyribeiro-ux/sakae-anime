<script lang="ts">
 import {type Site,photo,film,url} from '../site'
 import {sites} from './sites'
 let {s,story}:{s:Site;story:boolean}=$props()
 const archive=sites.filter(record=>record.group==='city')
 let v=$derived(s.variant)
 let frame=$state(1)
 let related=$derived(archive[(v+frame)%10])
</script>

<div class="journal" class:centre={v%3===1} class:right={v%3===2} class:italic={v%2===0}>
 <header>
  <b>{s.name}</b>
  <small>Night walks <span>/ Vol. {v+11}</span></small>
 </header>
 {#if story}
  <article>
   <a data-back href={url(s)}>← Cover</a>
   <h1>{s.title}</h1>
   <small>{s.credit}</small>
   <img src={photo(s)} alt={s.alt}/>
   <p>{s.story}</p>
  </article>
 {:else}
  <div class="cover">
   <canvas data-gl data-lift aria-label={s.alt}></canvas>
   <div class="focus" aria-hidden="true"></div>
   <section>
    <small>{s.credit}</small>
    <h1>{s.title}</h1>
    <a data-story href={url(s,true)}>Read the column ↗</a>
   </section>
   <footer><span>City journal &nbsp; № {11+v}</span><a href="#archive">Contact sheet ↓</a></footer>
  </div>
  <section class="feature">
   <p data-reveal>{s.intro}</p>
   <video data-film src={film(s)} muted playsinline loop aria-label="Night walk motion graphic"></video>
  </section>
 {/if}
 <div id="archive">
  <div class="rail">
   <span>Contact sheet / {String(frame).padStart(2,'0')} of 09</span>
   <button aria-label="Previous photograph" onclick={()=>frame=(frame+7)%9+1}>←</button>
   <button aria-label="Next photograph" onclick={()=>frame=frame%9+1}>→</button>
  </div>
  <figure aria-live="polite">
   {#key related.slug}
    <img loading="lazy" src={photo(s,frame)} alt={related.alt}/>
   {/key}
   <figcaption>{related.title} &nbsp; / &nbsp; {related.credit}</figcaption>
  </figure>
 </div>
</div>
<style>
 .journal{background:var(--dark);color:var(--light);font:var(--micro) Mono,monospace}
 header{position:absolute;inset:0 0 auto;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:1rem;height:86px;padding:0 88px 0 var(--edge);background:#070909c9}
 header b{font:800 clamp(1.35rem,3.4vw,4rem)/.96 Archivo,sans-serif;letter-spacing:-.07em}
 small,footer,figcaption,a,.rail{font:inherit;text-transform:uppercase;letter-spacing:.07em}
 header span{display:none}
 .cover{min-height:100dvh;position:relative;isolation:isolate;display:grid;grid-template-rows:1fr 72px;overflow:hidden}
 canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 .cover::before{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#050609ed,transparent 74%);z-index:-1}
 .focus{width:2rem;height:2rem;border:1px solid #fff8;border-radius:50%;position:absolute;left:calc(50% - 1rem);top:29%;display:grid;place-items:center}
 .focus::after{content:'+';color:white}
 .cover section{align-self:end;padding:0 var(--edge) 4vh}
 .centre section{text-align:center}
 .right section{text-align:right}
 .cover small{display:inline-block;color:var(--dark);background:var(--accent);padding:.4em .6em}
 h1{font:400 23vw/.85 Instrument,serif;letter-spacing:-.035em;margin:.18em 0}
 .italic h1{font-style:italic}
 .cover section a,.rail button{border:1px solid;border-radius:30px;padding:0 1.3em}
 footer,.rail{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #fff6;padding:0 var(--edge)}
 .feature{display:grid;align-items:center;gap:3rem;background:var(--accent);color:var(--dark);padding:10vw var(--edge)}
 p{font:400 clamp(2.5rem,5.2vw,6rem)/1.02 Newsreader,serif;letter-spacing:-.04em}
 video{width:100%;aspect-ratio:1.5}
 #archive{padding:0 var(--edge) 6vw}
 .rail{height:108px;padding:0;gap:.75em}
 .rail span{margin-right:auto}
 .rail button{padding:0;font-size:1.35rem}
 img{width:100%;height:64dvh;object-fit:contain;background:#040509}
 figcaption{margin-top:1.5em}
 article{padding:110px var(--edge) 9vw}
 article img{margin:4vh auto}
 article p{max-width:32ch;margin:auto;font-size:clamp(1.75rem,3vw,4rem)}
 @media(min-width:768px){
 header span{display:inline}
 h1{font-size:14vw}
 .feature{grid-template-columns:1fr 1fr}
 .right video{order:-1}
 }
 @media(prefers-reduced-motion:no-preference){
 figure img{animation:develop .65s ease-out}
 }
 @keyframes develop{from{opacity:.25;scale:.965}}
</style>
