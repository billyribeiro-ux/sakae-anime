<script lang="ts">
 import {type Site,photo,film,url} from '../site'
 let {s,story}:{s:Site;story:boolean}=$props()
 let v=$derived(s.variant)
 let distance=$state(42)
 const minutes=[110,95,70,45,335,80,75,65,85,50]
 let time=$derived(Math.round(minutes[v]*distance/100))
 let cities=$derived(s.credit.split(' / '))
 let codes=$derived(s.title.split(' → '))
</script>

<div class="pass" class:switch={v%2===1} class:window={v%3===0}>
 <header>
  <svg viewBox="0 0 60 42" aria-hidden="true">
   {#each [0,12,24] as y (y)}
    <path d={'M0 '+y+'h60l-12 9H9Z'} transform={'translate('+y/2+' 0) scale('+(1-y/60)+' 1)'}/>
   {/each}
  </svg>
  {s.name}
  <span>Window seat journal</span>
 </header>
 {#if story}
  <article>
   <a data-back href={url(s)}>← Back to departure</a>
   <h1>{cities[0]} to {cities[1]}</h1>
   <img src={photo(s)} alt={s.alt}/>
   <p>{s.story}</p>
  </article>
 {:else}
  <div class="gate">
   <section class="ticket">
    <small>Flight {417+v*23} / Seat {11+v}{v%2?'F':'A'}</small>
    <h1>{codes[0]}<span>↘</span><br/>{codes[1]}</h1>
    <div class="cities">{cities[0]} to {cities[1]}</div>
    <a data-story href={url(s,true)}>Open flight log ↗</a>
   </section>
   <figure><canvas data-gl data-lift aria-label={s.alt}></canvas></figure>
   <footer>
    <div class="barcode" aria-hidden="true"></div>
    <a href="#route">Route map ↓</a>
   </footer>
  </div>
  <div class="screen">
   <video data-film src={film(s)} muted playsinline loop aria-label="In-flight motion graphic"></video>
   <p data-reveal>{s.intro}</p>
  </div>
 {/if}
 <section id="route">
  <small>Flight {417+v*23} / Simulated track</small>
  <div class="track">
   <svg viewBox="0 0 300 98" aria-hidden="true">
    <path d="M10 80 Q150 -46 290 80" fill="none" stroke="currentColor" stroke-dasharray="3 4"/>
    <g transform={'translate('+(10+2.8*distance)+' '+(80-252*distance/100*(1-distance/100))+') rotate('+Math.atan(.9*(distance/50-1))*180/Math.PI+')'}>
     <circle r="15" fill={s.accent}/>
     <path fill={s.dark} d="M-11 -1H-4L-8 -11H-5L3 -1.8L9 -1.5Q14 0 9 1.5L3 1.8L-5 11H-8L-4 1H-11Z"/>
    </g>
   </svg>
   <div><b>{codes[0]}</b><b>{codes[1]}</b></div>
  </div>
  <label>Minutes in flight &nbsp; {time} / {minutes[v]}
   <input type="range" min="0" max="100" bind:value={distance} aria-label="Flight progress"/>
  </label>
 </section>
</div>

<style>
 .pass{background:var(--light);color:var(--dark)}
 header{display:flex;align-items:center;height:86px;gap:.4em;padding:0 86px 0 var(--edge);font:700 clamp(1.4rem,2.4vw,3rem) Bricolage,sans-serif;letter-spacing:-.045em;border-bottom:1px solid}
 header svg{width:1.7em;fill:currentColor}
 header span{display:none;margin-left:auto}
 header span,small,a,label{font:var(--micro) Mono,monospace;text-transform:uppercase;letter-spacing:.08em}
 .gate{display:grid;min-height:calc(100dvh - 86px);grid-template-rows:auto 1fr 70px}
 .ticket{align-self:center;padding:var(--edge)}
 h1{font:800 20vw/.82 Archivo,sans-serif;letter-spacing:-.075em;margin:.24em 0}
 .ticket h1 span{font:400 .72em/.8 Archivo,sans-serif;margin-left:.17em}
 .cities{font:500 clamp(1.2rem,2vw,2.5rem) Bricolage,sans-serif;letter-spacing:-.03em}
 .ticket a{background:var(--accent);margin-top:1.2rem;padding:0 1rem}
 figure{position:relative;overflow:hidden;min-height:33dvh}
 canvas{width:100%;height:100%;position:absolute;inset:0}
 .window figure{margin:0 var(--edge);border-radius:12vw}
 footer{display:flex;justify-content:space-between;align-items:center;border-top:1px dashed;padding:0 var(--edge)}
 .barcode{width:35%;height:32px;background:repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 5px,currentColor 5px 6px,transparent 6px 9px,currentColor 9px 14px,transparent 14px 16px)}
 .screen{background:var(--dark);color:var(--light);padding:8vw var(--edge);display:grid;gap:5vw;align-items:center}
 video{width:100%;aspect-ratio:1.45}
 p{font:500 clamp(2rem,4vw,5rem)/1.04 Bricolage,sans-serif;letter-spacing:-.04em}
 #route{padding:10vw var(--edge);text-align:center}
 .track{width:min(92%,960px);margin:6vh auto}
 .track svg{width:100%;overflow:visible}
 .track div{display:flex;justify-content:space-between;font-size:clamp(1.8rem,5vw,5rem);letter-spacing:-.04em}
 input{display:block;width:min(90%,420px);height:44px;margin:1em auto;accent-color:var(--dark);cursor:pointer}
 article{padding:var(--edge)}
 article h1{font-size:12vw}
 article img{width:100%;max-height:60dvh;margin-bottom:4vh}
 article p{max-width:30ch}
 @media(min-width:768px){
 header span{display:block}
 .gate{grid-template-columns:43% 57%;grid-template-rows:1fr 78px}
 .ticket h1{font-size:12vw}
 .ticket a{margin-top:2.5rem}
 .window figure{margin:var(--edge);border-radius:16vw}
 footer{grid-column:1/-1}
 .switch .gate{grid-template-columns:57% 43%}
 .switch figure{order:-1}
 .screen{grid-template-columns:1fr 1fr}
 }
</style>
