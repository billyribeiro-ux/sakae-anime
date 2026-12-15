<script lang="ts">
 import { type Site, photo, film, url } from '../site'
 import {sites} from './sites'
 import {onDestroy} from 'svelte'
 let {site:s, story}: {site:Site;story:boolean}=$props()
 let v=$derived(s.variant)
 let num=$derived(String(v+1).padStart(2,'0'))
 let words=$derived(s.title.split(' '))
 let settings:Record<string,string[]>={
  alpine:['Traverse','Trail notes','Journey','Elevation study','Read the log','On the trail'],
  coast:['Surf radio','Sleeve notes','The session','Signal visualiser','Liner notes','Behind the mix'],
  canopy:['Field register','Field notes','Observations','Growth study','View the entry','From the field'],
  desert:['Exhibition','Process','Material','Moving study','Studio notes','Making the work'],
  polar:['Photo journal','Dispatch','From the deck','Drift study','Open dispatch','Log entry']
 }
 let labels=$derived(settings[s.group])
 let slide=$state(1)
 let related=$derived(sites.find(x=>x.group===s.group&&x.variant===(v+slide)%10)!)
 let depth=$state(0)
 let arc=$derived(Array.from({length:26},(_,i)=>[i*40,150-(Math.sin(i*.4+v*.2)+Math.sin(i*1.2+v)*.34)*28-Math.min(i*6,150-i*6)]).map(([x,y])=>x+','+y).join(' '))
 let mixes=$state(48)
 let playing=$state(false)
 let ctx:AudioContext|undefined
 let filter:BiquadFilterNode|undefined
 function tune() { if(ctx&&filter)filter.frequency.setTargetAtTime(200+mixes*18,ctx.currentTime,.2) }
 function toggle(){
  if(playing){stop();return}
  const audio=ctx=new AudioContext()
  const source=audio.createBufferSource()
  const noise=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate)
  const wave=noise.getChannelData(0)
  for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1
  source.buffer=noise
  source.loop=true
  filter=audio.createBiquadFilter()
  filter.type='lowpass'
  tune()
  const vol=audio.createGain()
  vol.gain.value=.24
  const tide=audio.createOscillator()
  tide.frequency.value=.09+v*.012
  const amp=audio.createGain()
  amp.gain.value=.2
  tide.connect(amp).connect(vol.gain)
  source.connect(filter).connect(vol).connect(audio.destination)
  tide.start()
  source.start()
  playing=true
 }
 function stop(){void ctx?.close(); ctx=undefined;filter=undefined;playing=false}
 onDestroy(stop)
</script>

<div class="field {s.group}" class:long={Math.max(...words.map(word=>word.length))>=7} class:flip={v%2===1} class:middle={v%3===2} style:--angle={v*24+'deg'} style:--tempo={8+v+'s'}>
 {#snippet marque()}
 <div class="brand">
  <svg width="38" height="38" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
   {#if s.group==='alpine'}
    <path fill="currentColor" stroke="none" d="M1 34 17 5h8L9 34Zm12 0L27 9l12 25H22l4-7h3l-2-4-6 11Z"/>
   {:else if s.group==='coast'}
    {#each [0,6,12,18] as y (y)}<path transform={'translate(0 '+y+')'} d="M2 13Q11 13 17 7T38 7" stroke-width="4"/>{/each}
   {:else if s.group==='canopy'}
    {#each [0,45,90,135] as a (a)}<ellipse transform={'rotate('+a+' 20 20)'} cx="20" cy="20" rx="6" ry="19" stroke-width="1.25"/>{/each}
   {:else if s.group==='desert'}
    <path d="M3 36V20A17 17 0 0 1 37 20Z" fill="currentColor"/><path d="M3 36H37"/>
   {:else}
    <circle cx="20" cy="20" r="14"/><path d="M20 0v40M0 20h40M8 32 32 8"/>
   {/if}
  </svg>
  {s.name}
 </div>
 {/snippet}
 {#snippet head()}
  <header>{@render marque()}<span class="small">{labels[0]}　/　{num}</span>
   {#if story}
    <a data-back href={url(s)}>← Return</a>
   {:else}
    <a data-story href={url(s,true)}>{labels[1]} ↗</a>
   {/if}
  </header>
 {/snippet}
 {#snippet title()}<h1>{words[0]} <em>{words[1]}</em></h1>{/snippet}
 {#snippet artwork()}<canvas data-gl aria-label={s.alt}></canvas>{/snippet}
 {#snippet cue()}<a class="cue small" href="#study">Scroll ↓</a>{/snippet}
 {#if story}
  {@render head()}
  <article>
   <div class="intro">
    <div class="small">{labels[5]}　/　{num}</div>
    <h1>{s.title}</h1>
    <div class="small">{s.credit}</div>
    <p>{s.story}</p>
    <a class="link" data-back href={url(s)}>← {s.name}</a>
   </div>
   <img src={photo(s)} alt={s.alt}/>
  </article>
 {:else}
  {#if s.group==='alpine'}
   <div class="summit hero">
    {@render artwork()}
    {@render head()}
    <div class="route">
     <div class="small"><b></b> Expedition　/　{num}</div>
     {@render title()}
    </div>
    <div class="base small"><span>{s.credit}</span>{@render cue()}</div>
    <svg class="slope" viewBox="0 0 260 80" aria-hidden="true">
     <path d={'M1 77 24 53 44 61 93 '+(15+v*4)+' 119 46 165 4 222 '+(60-v*3)+' 259 73'} fill="none" stroke="currentColor" stroke-width="2"/>
     <circle cx="165" cy="4" r="4" fill="var(--accent)"/>
    </svg>
   </div>
  {:else if s.group==='coast'}
   <div class="station hero">
    {@render head()}
    <div class="poster">
     {@render artwork()}
     <div class="ticker small"><span>● Channel {num}</span><span>{s.credit}</span></div>
     {@render title()}
     <button class="listen" onclick={toggle} aria-pressed={playing}>{playing?'Ⅱ　Stop':'▶　Listen'}</button>
    </div>
    <div class="mixer small">
     <label>Low <input type="range" min="0" max="100" bind:value={mixes} onchange={tune} oninput={()=>queueMicrotask(tune)} aria-label="Surf noise brightness"/> High</label>
     <div class="levels" class:playing aria-hidden="true">{#each Array(48) as _,i (i)}<i style:height={6+21*Math.abs(Math.sin((v+3)*i))+'px'} style:animation-delay={-i*.17+'s'}></i>{/each}</div>
     {@render cue()}
    </div>
   </div>
  {:else if s.group==='canopy'}
   <div class="grove hero">
    {@render head()}
    <div class="garden">
     <div class="plant">
      {@render artwork()}
      <svg viewBox="0 0 100 100" aria-hidden="true">
       <circle cx="50" cy="50" r="49" fill="var(--accent)"/>
       {#each Array(18+v) as _,i (i)}<ellipse cx="50" cy="29" rx="6" ry="18" transform={'rotate('+360*i/(18+v)+' 50 50)'} fill="none" stroke="currentColor" stroke-width=".8"/>{/each}
      </svg>
     </div>
     <div class="record">
      <div class="small">Study　{num}　 /　 {s.credit}</div>
      {@render title()}
      <p>{s.intro}</p>
      {@render cue()}
     </div>
    </div>
   </div>
  {:else if s.group==='desert'}
   <div class="exhibit hero">
    {@render head()}
    <div class="print">
     <div class="small plaque"><span>Work {num}</span>　 /　 {s.credit}</div>
     {@render title()}
     <div class="piece" class:rounded={v%3===1}>
      {@render artwork()}
      <span class="small">Fig. {num}</span>
     </div>
     <div class="stamp" aria-hidden="true">
      {#each Array(12+v) as _,i (i)}<i style:transform={'rotate('+180*i/(12+v)+'deg)'}></i>{/each}
     </div>
     {@render cue()}
    </div>
   </div>
  {:else}
   <div class="floe hero">
    {@render head()}
    <div class="sheet">
     <div class="ice">
      {@render artwork()}
      <div class="finder" aria-hidden="true"></div>
      <div class="small">Frame　{num}　/　36</div>
     </div>
     <div class="issue">
      <div class="small">Vol. {num}　/　{s.credit}</div>
      {@render title()}
      {@render cue()}
     </div>
    </div>
   </div>
  {/if}
  <section class="study" id="study">
   <div class="index">
    <div class="small">{labels[2]}　/　{num}</div>
    <h2>{s.group==='canopy'?s.story.split('. ')[0]+'.':s.intro}</h2>
    <a class="link" data-story href={url(s,true)}>{labels[4]} ↗</a>
   </div>
   <figure>
    <video data-film src={film(s)} muted playsinline loop aria-label={labels[3]}></video>
    <figcaption class="small">{labels[3]}　/　{s.name}</figcaption>
   </figure>
  </section>
  <section class="plates">
   {#if s.group==='alpine'}
    <svg class="heightline" viewBox="0 0 1000 200" aria-hidden="true">
     {#each Array(26) as _,i (i)}
      <path d={'M'+(40*i)+' 0v200'} stroke="currentColor" opacity=".18"/>
     {/each}
     <polyline points={arc} pathLength="1" fill="none" stroke="var(--accent)" stroke-width="3"/>
    </svg>
   {/if}
   <div class="small plate-head">{['Route archive','From the lineup','Specimen index','Other works','Contact sheet'][['alpine','coast','canopy','desert','polar'].indexOf(s.group)]}　 /　 {String(slide).padStart(2,'0')} — 09</div>
   <div class="scans">
    {#if s.group==='polar'}<div class="reticle" aria-hidden="true"></div>{/if}
    {#key slide}<img src={photo(s,slide)} alt={related.alt} loading="lazy" style:transform={'scale('+(1+depth/100)+')'}/>{/key}
   </div>
   <div class="control">
    <button aria-label="Previous print" onclick={()=>slide=slide===1?9:slide-1}>←</button>
    <p aria-live="polite">{related.title}</p>
    <label class="small">Zoom <input type="range" min="0" max="100" bind:value={depth}/></label>
    <button aria-label="Next print" onclick={()=>slide=slide===9?1:slide+1}>→</button>
   </div>
   <a class="related" href={url(related)}><span class="small">{related.credit}</span><span>Visit {related.name} ↗</span></a>
  </section>
  <footer>{@render marque()}<a data-story href={url(s,true)}>{labels[1]} ↗</a></footer>
 {/if}
</div>
<style>
 .field{background:var(--light);color:var(--dark);--g:clamp(18px,4vw,80px);--h:clamp(80px,10dvh,110px);--display:'Archivo',sans-serif;--weight:800;overflow:clip}
 .hero{position:relative;min-height:100dvh;isolation:isolate}
 a,button,label{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px}
 a,button{transition:opacity .25s,transform .4s}
 header,footer,.base,.mixer,.ticker,.control{display:flex;align-items:center;justify-content:space-between;gap:8px}
 header,footer{height:var(--h);padding:0 var(--g);position:relative;z-index:3;font-weight:600}
 header{padding-right:max(84px,7vw)}
 header a,footer a,.link{font:500 clamp(11px,1vw,16px) 'Mono',monospace;letter-spacing:-.04em;white-space:nowrap}
 .brand{font-size:clamp(14px,1.7vw,32px);letter-spacing:-.05em;display:flex;align-items:center;gap:.4em;font-weight:750;line-height:1}
 .brand svg{width:1.65em;height:1.65em;flex-shrink:0}
 .small{font:500 clamp(10px,.84vw,16px)/1.3 'Mono',monospace;text-transform:uppercase;letter-spacing:.055em}
 header span,.levels,.slope{display:none}
 canvas,img,video{display:block;width:100%;height:100%;object-fit:cover}
 canvas{position:absolute;inset:0}
 h1,h2,.control p{font-family:var(--display);font-weight:var(--weight);letter-spacing:-.042em;line-height:.92;text-wrap:balance}
 h1{font-size:clamp(46px,13vw,156px)}
 em{font-style:inherit}
 h2{font-size:clamp(32px,4.2vw,90px);line-height:1.06;margin:.8em 0}
 .cue{gap:18px}
 .link{border-bottom:1px solid;padding:0 2px}
 .summit{display:flex;flex-direction:column;justify-content:space-between;color:var(--light);background:var(--dark)}
 .summit canvas,.poster canvas{z-index:-2}
 .summit:before,.poster:before{position:absolute;content:'';inset:0;z-index:-1;background:linear-gradient(180deg,#00122099,transparent 30%,#00122055 55%,#071219ce)}
 .route{margin:auto var(--g) 0;padding-bottom:7dvh}
 .route b{display:inline-block;width:12px;height:12px;background:var(--accent);vertical-align:middle;border-radius:50%;margin-right:10px}
 .route h1{font-size:min(18.4vw,16dvh);letter-spacing:-.055em;line-height:.8;text-transform:uppercase;font-weight:900;margin:.23em 0 0 -.04em}
 .long .route h1{font-size:min(15vw,17dvh)}
 .route em{display:block}
 .base{margin:0 var(--g);height:var(--h);border-top:1px solid #ffffff88}
 .flip .route{text-align:right}
 .middle .route{text-align:center;margin:auto}
 .coast{--display:'Unbounded',sans-serif;--weight:700}
 .station{display:grid;grid-template-rows:var(--h) 1fr var(--h);background:var(--accent)}
 .poster{position:relative;display:grid;place-items:center;isolation:isolate;overflow:hidden;margin:0 3vw;background:var(--dark);color:#fff9ea;min-height:390px}
 .poster:before{background:linear-gradient(#10151cb3,transparent 35%,#01091142)}
 .ticker{position:absolute;inset:20px 5% auto}
 .poster h1{font-size:min(13.5vw,13dvh);font-weight:900;text-align:center;line-height:.9;transform:rotate(-9deg) skewX(-10deg);letter-spacing:-.046em;text-shadow:0 .05em var(--dark),0 .1em var(--accent)}
 .long .poster h1{font-size:min(12vw,13dvh)}
 .poster em{display:block;color:var(--accent);text-shadow:0 .06em var(--dark)}
 .flip .poster h1{transform:rotate(7deg) skewX(-12deg)}
 .middle .poster h1{transform:skewX(-12deg);text-transform:uppercase;font-size:min(12vw,12dvh)}
 .listen{position:absolute;bottom:5%;background:var(--accent);color:var(--dark);font-weight:800;border:none;min-height:54px;padding:0 32px;border-radius:50%}
 .mixer{padding:0 var(--g)}
 label{gap:10px}
 input{accent-color:currentColor;width:min(28vw,200px);height:44px;margin:0;cursor:pointer}
 .canopy{--display:'Fraunces',serif;--weight:400}
 .canopy .brand,.polar .brand{font:500 clamp(15px,2vw,38px) var(--display)}
 .garden,.print,.sheet{margin:0 var(--g);border-top:1px solid;min-height:calc(100dvh - var(--h));display:grid}
 .garden{padding:3dvh 0;gap:3dvh;grid-template-rows:1fr auto;align-items:center}
 .plant,.piece,.ice{position:relative;background:var(--dark);height:100%}
 .plant{min-height:36dvh;width:86%;margin:auto}
 .plant,.plant canvas{border-radius:50% 50% 0 0/55% 55% 0 0}
 .flip .plant,.flip .plant canvas{border-radius:50%}
 .middle .plant,.middle .plant canvas{border-radius:38% 38% 0 0/28% 28% 0 0}
 .plant svg{position:absolute;right:-8%;bottom:6%;width:26%;transform:rotate(var(--angle))}
 .record{text-align:center}
 .record h1{margin:.3em 0 .24em;font-size:clamp(46px,13vw,94px)}
 .record em,.issue em{font-style:italic}
 .record p{font:400 clamp(18px,1.6vw,32px)/1.23 'Newsreader',serif;max-width:33ch;margin:0 auto 8px}
 .desert{--display:'Instrument',serif;--weight:400}
 .desert .brand{font-family:'Bricolage',sans-serif;font-weight:700}
 .print{position:relative;grid-template-rows:auto auto 1fr auto}
 .plaque{padding:3dvh 0}
 .plaque span{color:color-mix(in srgb,var(--accent) 65%,var(--dark))}
 .print h1{font-size:clamp(62px,17vw,126px);line-height:.82;position:relative;z-index:1;padding-bottom:3dvh}
 .print em{font-style:italic}
 .piece{width:85%;margin-left:auto;min-height:38dvh;overflow:hidden}
 .piece.rounded{border-radius:45% 45% 0 0/32% 32% 0 0}
 .middle .piece{border-radius:0 0 100% 0/0 0 52% 0}
 .piece span{position:absolute;right:0;bottom:0;background:var(--dark);color:var(--light);padding:14px}
 .print .cue{justify-self:start;height:8dvh}
 .middle .piece span{left:0;right:auto}
 .stamp{position:absolute;top:50%;left:0;color:var(--accent);width:30%;aspect-ratio:1;display:grid;place-items:center;transform:rotate(var(--angle))}
 .stamp i{position:absolute;width:100%;height:4%;background:currentColor}
 .polar{--display:'Newsreader',serif;--weight:400}
 .floe{background:var(--dark);color:var(--light)}
 .sheet{grid-template-rows:1fr auto;border:none}
 .ice{min-height:46dvh}
 .finder{position:absolute;inset:6% 5%;background:linear-gradient(white,white) center/1px 44px no-repeat,linear-gradient(white,white) center/44px 1px no-repeat;outline:1px solid #fff8;mix-blend-mode:difference}
 .flip .finder{inset:8% 8%;border-radius:100%}
 .middle .finder{inset:8% 26%}
 .ice .small{position:absolute;left:5%;bottom:6%;background:var(--dark);padding:10px;color:var(--accent)}
 .issue{display:grid;grid-template-columns:1fr auto;padding:3dvh 0;align-items:center;gap:2dvh}
 .issue .small{color:var(--accent)}
 .issue h1{font-size:14vw;grid-column:1/-1;grid-row:2}
 .study,.plates,article{display:grid;gap:max(32px,6vw);padding:10dvh var(--g);align-items:center}
 article{padding-top:4dvh;min-height:calc(100dvh - var(--h))}
 article img{height:52dvh}
 article h1{margin:.4em 0;font-size:clamp(50px,8vw,160px)}
 article p{font:400 clamp(23px,1.95vw,38px)/1.25 'Newsreader',serif;letter-spacing:-.015em;margin:1em 0;max-width:40ch}
 .coast article h1{font-size:clamp(39px,6vw,100px)}
 .coast h2{font-size:clamp(26px,3.3vw,68px)}
 .study{border-top:1px solid}
 .canopy .study,.alpine .study,.desert .study,.plates{background:var(--dark);color:var(--light)}
 .plates{gap:24px}
 video{aspect-ratio:16/9;height:auto}
 figcaption{padding-top:14px}
 .scans{overflow:hidden;height:60dvh}
 .scans img{transition:transform .18s linear}
 .control button{border:1px solid currentColor;background:transparent;font-size:24px}
 .control p{font-size:clamp(16px,3vw,60px);text-align:center}
 .control{flex-wrap:wrap}
 .control label{order:1;flex:1 0 100%}
 .control input{width:45vw}
 .related{border-top:1px solid;justify-content:space-between;padding:1em 0;gap:10px;text-align:right;font-weight:650}
 .related .small{text-align:left}
 .scans{position:relative}
 .heightline{width:100%;height:auto}
 .coast .plates{background:var(--accent);color:var(--dark)}
 .coast .control button{border-radius:100px}
 .canopy .plates,.desert .plates{background:var(--light);color:var(--dark)}
 .canopy .scans{border-radius:50% 50% 0 0/40% 40% 0 0}
 .canopy .scans,.desert .scans{height:55dvh}
 .desert .plates{text-align:right}
 .polar .scans:before,.polar .scans:after{position:absolute;z-index:1;content:'';top:0;bottom:0;width:16px;background:repeating-linear-gradient(var(--light) 0 8px,var(--dark) 8px 20px);border-inline:5px solid var(--dark)}
 .polar .scans:after{right:0}
 .reticle{position:absolute;inset:5% 12%;outline:1px solid #fff9;z-index:1}
 .reticle:before{content:'+';position:absolute;left:50%;top:50%;font:300 54px Mono;translate:-50% -50%}
 .polar article{background:var(--dark);color:var(--light)}
 .canopy article img{border-radius:50% 50% 0 0/40% 40% 0 0}
 .coast article{background:var(--accent)}
 .alpine article h1{text-transform:uppercase}
 footer{border-top:1px solid}
 @media(min-width:700px){
  header span{display:block}
  .route h1{font-size:min(15vw,21dvh)}
  .slope{display:block;position:absolute;bottom:16dvh;right:var(--g);width:20vw;overflow:visible}
  .flip .slope{right:auto;left:var(--g)}
  .middle .slope{bottom:12dvh}
  .levels{display:flex;align-items:center;gap:3px}
  .levels i{width:2px;background:currentColor}
  .poster h1{font-size:min(13vw,16dvh)}
  .garden{grid-template-columns:1fr 1fr;grid-template-rows:1fr;padding:7dvh 0;gap:6vw}
  .plant{width:100%;max-height:80vw}
  .flip .plant svg{left:-8%;right:auto}
  .flip .piece span,.middle .piece span{left:0;right:auto}
  .flip .plant{grid-area:1/2}
  .record h1{font-size:min(10.5vw,14dvh)}
  .record em{display:block}
  .record .small{font-size:clamp(10px,1vw,18px)}
  .record p{margin-bottom:4dvh}
  .print{grid-template-columns:43% 1fr;grid-template-rows:auto 1fr auto;padding:5dvh 0}
  .print h1{font-size:min(13.5vw,20dvh);align-self:center;letter-spacing:-.035em;grid-area:2/1}
  .print em{display:block}
  .piece{grid-area:1/2/4/3;width:92%}
  .stamp{width:17vw;top:auto;bottom:7%;left:38%}
  .flip .print{grid-template-columns:1fr 42%}
  .flip .piece{grid-column:1;margin:0}
  .flip .print h1{grid-column:2}
  .flip .stamp{left:24%}
  .issue{grid-template-columns:1fr auto;grid-template-rows:1fr 1fr}
  .issue h1{font-size:min(9vw,16dvh);grid-area:1/1/3/2;white-space:nowrap}
  .issue .small,.issue .cue{justify-self:end}
  .control label{order:0;flex:0 0 auto}
  .canopy .plates,.desert .plates{grid-template-columns:1.5fr 1fr;grid-template-rows:auto 1fr auto;align-items:start;gap:5vw}
  .canopy .scans,.desert .scans{grid-area:1/1/4/2;height:76dvh}
  .canopy .control,.desert .control{display:grid;grid-template-columns:1fr 1fr;align-self:center;gap:1rem}
  .canopy .control p,.desert .control p{grid-area:1/1/2/3;font-size:5vw}
  .canopy .related,.desert .related{flex-direction:column;align-items:flex-start;text-align:left}
  .canopy .control label,.desert .control label{grid-column:1/-1}
  .control input{width:min(13vw,200px)}
  .plates{padding-inline:12vw}
  article,.study{grid-template-columns:.9fr 1.1fr}
  article img{height:78dvh}
  .flip .study figure,.flip article img{grid-area:1/1}
  .flip .study,.flip article{grid-template-columns:1.1fr .9fr}
 }
 @media(hover:hover) and (pointer:fine){
  a:hover{opacity:.68}
  button:hover{transform:scale(1.08)}
 }
 @keyframes distance{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
 @keyframes rise{from{opacity:0;translate:0 40px}}
 @keyframes reveal{from{clip-path:inset(13% 14%)}to{clip-path:inset(0)}}
 @keyframes pull{to{translate:0 -14dvh}}
 @keyframes spin{to{rotate:180deg}}
 @keyframes beat{to{scale:1 .23}}
 @media(prefers-reduced-motion:no-preference){
  .ticker,.intro p{animation:rise 1s cubic-bezier(.16,1,.3,1) backwards}
  .playing i{animation:beat .45s infinite alternate ease-in-out}
  .plant svg,.stamp{animation:spin calc(2 * var(--tempo)) infinite linear}
  @supports(animation-timeline:view()){
   .heightline polyline{stroke-dasharray:1;animation:distance linear both;animation-timeline:view();animation-range:entry 0% cover 65%}
   .study .index,.study figure,.scans{animation:reveal both linear;animation-timeline:view();animation-range:entry 0% cover 44%}
   .study .index{animation-name:rise}
   .route,.poster h1,.record,.print h1,.ice .finder{animation:pull linear both;animation-timeline:scroll(root);animation-range:0 100dvh}
  }
 }
 @media(prefers-reduced-motion:reduce){a,button,.scans img{transition:none}}
</style>
