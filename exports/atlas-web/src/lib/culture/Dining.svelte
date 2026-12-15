<script lang="ts">
 import {type Site,photo,film,url} from '../site'
 let {s,story}:{s:Site;story:boolean}=$props()
 let course=$state(0)
 const menu=[
 ['White onion broth','Beef, potato & jus','Dried pear'],
 ['Apricot, chèvre & thyme','Courgettes with saffron','Orchard granita'],
 ['Clear kelp broth','Grilled sea bream','Rice in broth'],
 ['Warm bread & cider mustard','Chicken in white wine','Aged farm cheese'],
 ['Cucumber & dill broth','Salmon in butter','Rhubarb ice'],
 ['Broad beans & basil','Hand-cut pasta','Olive oil cake'],
 ['Pepper over charcoal','Roast beef & beans','Caramel custard'],
 ['Lemon leaf & sea bass','Grilled squid','Salted milk ice'],
 ['Baby carrots & sorrel','Leek hearts in cream','Apple fool'],
 ['Pasta parcels in brodo','Braised veal','Baked peaches']
 ]
 let v=$derived(s.variant)
</script>

<div class="book" class:inverse={v%3===1} class:arched={v%2===0} class:inset={v%3===2}>
 {#if story}
  <article>
   <a data-back href={url(s)}>← Return to {s.name}</a>
   <h1>{s.title}</h1>
   <p>{s.story}</p>
   <img data-reveal src={photo(s)} alt={s.alt}/>
  </article>
 {:else}
  <div class="opening">
   <header>
    <div class="seal" aria-hidden="true">✳</div>
    <small>{s.credit}</small>
    <h1>{s.name}</h1>
    <em>{s.title}</em>
    <a href="#menu">At the table ↓</a>
   </header>
   <div class="arch"><canvas data-gl data-lift aria-label={s.alt}></canvas></div>
  </div>
  <div class="note" data-reveal>
   <p>{s.intro}</p>
   <a data-story href={url(s,true)}>Kitchen journal ↗</a>
  </div>
 {/if}
 <section id="menu">
  <small>{s.name} &nbsp; / &nbsp; The evening menu</small>
  <div class="courses">
   {#each ['First','Second','Third'] as label,i (label)}
    <button aria-pressed={course===i} onclick={()=>course=i}>{label}</button>
   {/each}
  </div>
  <h2 aria-live="polite">{menu[v][course]}</h2>
  <em>{['To begin','From the kitchen','To finish'][course]}</em>
 </section>
 {#if !story}
  <footer>
   <video data-film src={film(s)} muted playsinline loop aria-label="Restaurant motion seal"></video>
   <div data-drift>{s.name}</div>
  </footer>
 {/if}
</div>

<style>
 .book{font-family:Newsreader,serif;text-align:center;--paper:var(--light);--ink:var(--dark);color:var(--ink);background:var(--paper)}
 .inverse{--paper:var(--dark);--ink:var(--light)}
 .opening{display:grid;min-height:100dvh;padding:var(--edge);gap:var(--edge);grid-template-rows:auto 1fr}
 header,.note,#menu,article,footer{display:flex;flex-direction:column;justify-content:center;align-items:center}
 header{padding-top:1.4rem}
 .seal{font-size:clamp(2rem,4vw,5rem);rotate:calc(var(--tilt) * 5);margin-bottom:1rem}
 small,a,button{font:500 var(--micro) Archivo,sans-serif;letter-spacing:.13em;text-transform:uppercase}
 h1,h2,footer div{font:400 24vw/.94 Instrument,serif;letter-spacing:-.055em}
 h1{margin:.12em 0}
 em{font-size:clamp(1.35rem,2.4vw,2.8rem)}
 .book a{margin-top:1.6rem;border-bottom:1px solid}
 .arch{overflow:hidden;min-height:41dvh;position:relative}
 .arched .arch{border-radius:50% 50% 0 0 / 40% 40% 0 0}
 .inset .arch{border-radius:50%}
 canvas{position:absolute;inset:0;height:100%;width:100%}
 .note,#menu,article{padding:14vw 6vw}
 p{font-size:clamp(2rem,4.5vw,6rem);line-height:1.08;max-width:24ch;letter-spacing:-.035em;text-wrap:balance}
 #menu{background:var(--ink);color:var(--paper);min-height:78dvh}
 .courses{display:flex;gap:2rem;margin:4vh 0}
 .courses button[aria-pressed=true]{border-bottom:1px solid}
 h2{font-size:clamp(3.2rem,8vw,10rem);margin:2rem 0;max-width:16ch;text-wrap:balance}
 footer{padding:8vw;position:relative}
 video{width:min(720px,85vw);aspect-ratio:16/9}
 footer div{font-size:16vw;margin-top:.25em}
 article{padding-top:3rem}
 article h1{font-size:13vw;max-width:15ch}
 article p{font-size:clamp(1.5rem,2.5vw,3rem);max-width:36ch;margin:4vh 0}
 img{width:min(100%,740px);max-height:70vh}
 @media(min-width:768px){
 .opening{grid-template-columns:1fr 1fr;grid-template-rows:1fr;padding-top:max(80px,var(--edge))}
 .inverse .arch{order:-1}
 header{padding:0}
 h1{font-size:12vw}
 .arched .arch{border-radius:50% 50% 0 0 / min(22vw,44vh) min(22vw,44vh) 0 0}
 .book a{margin-top:6vh}
 }
</style>
