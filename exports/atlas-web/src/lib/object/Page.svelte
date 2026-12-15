<script lang="ts">
 import {type Site, photo, film, url} from '../site'
 import {sites} from './sites'

 let {site:s, story}: {site:Site;story:boolean}=$props()
 const formats:Record<string,[string,string,string,string,string]> = {
 architecture: ['Survey','Study the elevation','Field notes','Detail scale','Look closer'],
 interiors:['Journal','Turn the page','Room notes','Afternoon light','Change the light'],
 horology:['Horology','Inside the movement','Bench notes','Loupe power','Under the loupe'],
 mobility:['Motoring','Read the feature','Behind the frame','Contrast','Print settings'],
 optics:['Photography','Open the notebook','Exposure notes','Depth of field','Through the glass']
 }
 let g=$derived(s.group)
 let v=$derived(s.variant)
 let index=$derived(String(v+1).padStart(2,'0'))
 let format=$derived(formats[g])
 let level=$state(35)
 let shot=$state(0)
 let selected=$derived(sites.find(x=>x.group===g && x.variant===(v+shot)%10) ?? s)
 let magnifying=$derived(['architecture','horology'].includes(g))
 let power=$derived((1+level*(g==='horology'?.022:.012)).toFixed(2))
 let amount=$derived(magnifying?power+'×':g==='optics'?'ƒ / '+(1.4+level*.146).toFixed(1):g==='mobility'? (80+level)+'%':(3900+level*32)+' K')
 let effect=$derived(g==='interiors'?'sepia('+(100-level)*.006+') brightness('+(0.8+level*.004)+')':g==='mobility'?'contrast('+(80+level)+'%)':g==='optics'?'blur('+(100-level)*.06+'px)':'none')
</script>

<article class={g} class:reverse={v%2===1} class:narrow={v%3===2} class:feature={story} style:--tempo={7+v*.5+'s'} style:--angle={v%2?'reverse':'normal'} style:--swing={v%2?'-6%':'6%'}>
 <header>
  <span class="name"><i></i>{s.name}</span>
  <span class="meta">{format[0]} &nbsp; / &nbsp; {index}</span>
 </header>
 {#if story}
  <section class="spread">
   <a data-back href={url(s)}>← &nbsp; Back to cover</a>
   <div class="byline meta">{format[2]} &nbsp; / &nbsp; {s.credit}</div>
   <h1>{s.title}</h1>
   <figure><img src={photo(s)} alt={s.alt}></figure>
   <p class="lede">{s.intro}</p>
   <p class="bodycopy">{s.story}</p>
  </section>
 {:else}
  <section class="cover">
   {#if g==='architecture'}
    <div class="draft">
     <div class="meta">Built works &nbsp; / &nbsp; {s.credit}</div>
     <h1>{s.title}</h1>
    </div>
    <figure class="facade"><canvas data-gl aria-label={s.alt}></canvas><span aria-hidden="true">+</span><span aria-hidden="true">+</span></figure>
    <div class="ruler meta"><b>0</b><i></i><b>5</b><i></i><b>10 m</b></div>
   {:else if g==='interiors'}
    <figure class="room"><canvas data-gl aria-label={s.alt}></canvas></figure>
    <div class="folio">
     <div class="meta">No. {index} &nbsp; ✳ &nbsp; {s.credit}</div>
     <h1>{s.title}</h1>
     <a data-story href={url(s,true)}>Read the journal &nbsp; ↗</a>
    </div>
    <div class="stamp" aria-hidden="true"><span>✳</span></div>
   {:else if g==='horology'}
    <div class="dial">
     <figure><canvas data-gl aria-label={s.alt}></canvas></figure>
     <div class="indices" aria-hidden="true"></div>
     <div class="hand" aria-hidden="true" style:--phase={-(5+v*6)+'s'}></div>
     <div class="hours meta" aria-hidden="true"><b>12</b><b>03</b><b>06</b><b>09</b></div>
    </div>
    <div class="inscription">
     <div class="meta">{s.credit} &nbsp; / &nbsp; Mechanics</div>
     <h1>{s.title}</h1>
     <a data-story href={url(s,true)}>Read the essay &nbsp; ↗</a>
    </div>
   {:else if g==='mobility'}
    <figure class="speed"><canvas data-gl aria-label={s.alt}></canvas></figure>
    <div class="stripes" aria-hidden="true"></div>
    <div class="decal"><div class="meta">{s.credit} &nbsp; // &nbsp; Vol. {index}</div><h1>{s.title}</h1></div>
    <div class="barcode" aria-hidden="true"></div>
   {:else}
    <div class="finder">
     <figure><canvas data-gl aria-label={s.alt}></canvas></figure>
     <div class="cross" aria-hidden="true">+</div>
     <div class="readout meta">● &nbsp; AF–S &nbsp; &nbsp; 1/{125*(1+v%4)} &nbsp; &nbsp; ISO {100+v*100}</div>
     <div class="focus" aria-hidden="true"></div>
    </div>
    <div class="label">
     <div class="meta">Study {index} / {s.credit}</div>
     <h1>{s.title}</h1>
     <div class="stops meta" aria-hidden="true">−3 · · −2 · · −1 · · ◇ · · +1 · · +2 · · +3</div>
    </div>
   {/if}
   <div class="lower meta"><span>↓ &nbsp; Scroll</span><span>{s.direction}</span></div>
  </section>
  <section class="statement">
   <div class="meta">{format[2]} &nbsp; / &nbsp; {index}</div>
   <p class="lede">{s.intro}</p>
   <a data-story href={url(s,true)}>{format[1]} &nbsp; ↗</a>
  </section>
  <section class="screen">
   <video data-film src={film(s)} muted playsinline loop aria-label={s.direction+' motion study'}></video>
   <div class="meta"><span>● &nbsp; Motion study</span><span>{s.name} &nbsp; / &nbsp; {index}</span></div>
  </section>
 {/if}
 <section class="desk">
  <div class="tools">
   <div class="meta">{format[0]} &nbsp; / &nbsp; Interactive</div>
   <h2>{format[4]}</h2>
   <div class="setting">
    <span class="meta">{format[3]}<output>{amount}</output></span>
    <input type="range" min="0" max="100" bind:value={level} aria-label={format[3]} aria-valuetext={amount} />
   </div>
   <div class="shots">
    {#each [0,1,2] as n (n)}
     <button type="button" aria-pressed={shot===n} aria-label={'View photograph '+(n+1)} onclick={()=>shot=n}><img src={photo(s,n)} loading="lazy" alt=""/></button>
    {/each}
   </div>
  </div>
  <figure class="preview">
   <div>
    <img src={photo(s,shot)} alt={selected.alt} loading="lazy" style:transform={'scale('+(magnifying?power:1)+')'} style:filter={g==='optics'?'none':effect}/>
    {#if g==='optics'}<img class="blur" src={photo(s,shot)} alt="" loading="lazy" style:filter={effect}/>{/if}
   </div>
   <figcaption class="meta">{selected.alt}</figcaption>
  </figure>
 </section>
 <footer>
  <span class="name">{s.name}</span>
  {#if story}<a data-back href={url(s)}>← &nbsp; Cover</a>{:else}<a data-story href={url(s,true)}>{format[2]} &nbsp; ↗</a>{/if}
 </footer>
</article>

<style>
 article{--pad:clamp(20px,4.8vw,100px);--head:clamp(82px,8vw,115px);--face:Archivo,sans-serif;--weight:650;--ink:var(--dark);--paper:var(--light);background:var(--paper);color:var(--ink);overflow:clip;position:relative}
 header,footer,.lower,.screen .meta, .setting span{display:flex;align-items:center;justify-content:space-between}
 header{height:var(--head);padding:0 max(96px,10vw) 0 var(--pad);position:relative;z-index:3}
 header .meta{display:none}
 .name{font:var(--weight) clamp(19px,2.2vw,38px)/1 var(--face);display:flex;align-items:center;gap:.48em;letter-spacing:-.045em}
 .name i{display:block;width:.87em;height:.87em;background:var(--accent);flex:none}
 .meta,a{font:500 clamp(10px,.84vw,15px)/1.35 Mono,monospace;letter-spacing:.045em;text-transform:uppercase}
 a{display:inline-flex;min-height:44px;min-width:44px;align-items:center;justify-content:space-between;border-bottom:1px solid;transition:letter-spacing .4s}
 .cover{height:calc(100dvh - var(--head));min-height:550px;padding:0 var(--pad) 58px;position:relative;display:flex;flex-direction:column}
 canvas,img,video{display:block;width:100%;height:100%;object-fit:cover}
 .cover figure{overflow:hidden;position:relative}
 .finder :is(.cross,.focus,.readout),.stripes,.stamp{pointer-events:none}
 .cover canvas{position:absolute;inset:0}
 .lower{position:absolute;bottom:0;left:var(--pad);right:var(--pad);height:58px}
 h1,h2,.lede{font:var(--weight) clamp(50px,12vw,190px)/.94 var(--face);letter-spacing:-.046em;text-wrap:balance}
 h2{font-size:clamp(40px,6vw,110px)}
 .statement,.spread,.desk{padding:clamp(75px,12vw,220px) var(--pad)}
 .statement{display:grid;gap:36px;justify-items:start}
 .lede{font-size:clamp(35px,5.6vw,110px);line-height:1.04;max-width:25ch}
 .screen{padding:0 var(--pad)}
 .screen video{height:clamp(280px,52vw,82dvh);background:var(--dark)}
 .screen .meta{padding:15px 0}
 .desk{display:grid;gap:44px}
 .tools{display:grid;align-content:center;gap:30px}
 input{width:100%;height:44px;margin:0;cursor:ew-resize;accent-color:var(--accent)}
 .shots{display:flex;gap:10px}
 button{width:76px;height:64px;border:1px solid transparent;background:none;padding:3px;opacity:.62}
 button[aria-pressed=true]{border-color:currentColor;opacity:1}
 .preview div{height:clamp(330px,47vw,82dvh);overflow:hidden;position:relative}
 .preview img{transition:filter .18s,transform .18s}
 .blur{position:absolute;inset:0;mask:radial-gradient(circle,transparent 10%,black 66%)}
 figcaption{padding-top:16px}
 footer{margin:0 var(--pad);border-top:1px solid;min-height:130px;gap:15px}
 .spread{padding-top:0;display:grid;gap:26px;justify-items:start}
 .byline{margin-top:50px}
 .spread figure{height:clamp(375px,50vw,78dvh);width:100%;overflow:hidden}
 .spread .lede{font-size:clamp(29px,3.4vw,68px)}
 .bodycopy{font:400 clamp(18px,1.75vw,32px)/1.5 Archivo,sans-serif;max-width:45ch;letter-spacing:-.018em}
 .feature .desk{border-top:1px solid}
 @media(min-width:700px){
 header .meta{display:block}
 .statement{grid-template-columns:22% 1fr;gap:50px 3%}
 .statement .meta{padding-top:.6em}
 .statement a{grid-column:2}
 .desk{grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:8vw}
 .reverse .desk{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr)}
 .reverse .preview{order:-1}
 .spread{grid-template-columns:1fr 1fr;gap:4vw}
 .spread :is(a,.byline,h1,figure){grid-column:span 2}
 }
 @media(hover:hover) and (pointer:fine){a:hover{letter-spacing:.14em}button:hover{opacity:1}}
 /* The drawing board */
 .architecture .name i{clip-path:polygon(0 0,100% 0,100% 36%,63% 36%,63% 100%,0 100%)}
 .architecture h1{font-size:clamp(42px,16.8vw,24dvh);line-height:1;letter-spacing:-.055em}
 .draft{padding:clamp(12px,3dvh,60px) 0 2dvh;border-top:1px solid}
 .draft .meta{margin-bottom:10px}
 .facade{flex:1;background:var(--accent)}
 .facade span{position:absolute;left:.6rem;top:.6rem;color:white;font:300 2.4rem/1 Archivo;mix-blend-mode:difference}
 .facade span+span{top:auto;bottom:.6rem;left:auto;right:.6rem}
 .ruler{display:flex;align-items:baseline;gap:8px;margin-top:12px}
 .ruler i{width:11vw;height:8px;border-block-end:1px solid;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 10%)}
 .architecture .cover:after{content:'';position:absolute;right:var(--pad);bottom:58px;width:12vw;height:12px;background:var(--accent)}
 .architecture.reverse .draft{text-align:right}
 .architecture.narrow .draft{order:1;margin-top:12px}
 .architecture.narrow .ruler{position:absolute;bottom:72px}
 .architecture.narrow .cover:after{bottom:74px}
 .architecture.narrow .cover{padding-bottom:96px}
 .architecture .screen{padding:0}
 .architecture .screen .meta{padding-inline:var(--pad)}
 @media(min-width:800px) and (min-height:720px){
 .draft{position:relative;padding-top:0}
 .draft .meta{position:absolute;right:0;bottom:calc(50% + 1dvh);writing-mode:vertical-rl;white-space:nowrap;transform:translateY(50%);font-size:clamp(10px,1.15dvh,14px)}
 .architecture.reverse .meta:not(.lower){right:auto;left:0}
 .architecture.narrow .cover{padding-bottom:68px}
 .architecture.narrow .ruler,.architecture.narrow .cover:after{display:none}
 .architecture.narrow .facade{margin-inline:8vw}
 .architecture.narrow h1{font-size:min(14vw,19dvh)}
 }
 /* A journal on warm paper */
 .interiors{--face:Newsreader,Georgia,serif;--weight:400}
 .interiors .name{font-style:italic;font-size:clamp(26px,3.1vw,65px)}
 .interiors .name i{display:none}
 .interiors .cover{padding:0 0 58px}
 .room{flex:1;margin-inline:var(--pad);border-radius:50% 50% 0 0 / 40% 40% 0 0}
 .folio{padding:4dvh var(--pad) 0;text-align:center;position:relative}
 .folio .meta,.interiors a,.interiors h2,.interiors .name{color:var(--accent)}
 .interiors h1{font-family:Instrument,Georgia,serif;font-weight:400;font-size:clamp(56px,14.6vw,19dvh);letter-spacing:-.04em;font-style:italic;line-height:.95}
 .folio h1{margin:.18em auto .13em}
 .stamp{position:absolute;top:1%;right:7%;border-radius:50%;background:var(--accent);color:var(--light);display:grid;place-items:center;width:clamp(70px,9vw,170px);aspect-ratio:1}
 .stamp span{font:400 clamp(40px,6vw,96px)/1 Georgia,serif}
 .interiors.reverse .room{border-radius:0}
 .interiors.reverse .stamp{top:auto;bottom:36%;right:auto;left:2%}
 .interiors.narrow .room{border-radius:50%}
 .interiors .statement{text-align:center;justify-items:center;grid-template-columns:1fr;background:var(--accent);color:var(--light)}
 .interiors .statement a{color:inherit;grid-column:1}
 .interiors .screen{margin:10vw auto 0;max-width:1200px}
 .interiors .screen video{height:auto;aspect-ratio:1.5}
 @media(min-width:750px){
 .interiors .cover{display:grid;grid-template-columns:52% 48%;grid-template-rows:100%;padding-inline:var(--pad)}
 .interiors .room{margin:0}
 .folio{align-self:center;padding:0 0 0 6vw}
 .folio h1{font-size:clamp(60px,9.5vw,17dvh);margin-bottom:.34em}
 .interiors .stamp{top:67%;left:calc(52% - 4.5vw);right:auto}
 .interiors.reverse .cover{grid-template-columns:48% 52%}
 .interiors.reverse .room{order:2}
 .interiors.reverse .folio{padding:0 6vw 0 0}
 .interiors.reverse .stamp{left:calc(48% - 4.5vw);top:10%}
 }
 /* The register */
 .horology{--face:Fraunces,Georgia,serif;--weight:360;--paper:var(--dark);--ink:var(--light)}
 .horology .name i{border-radius:50%;background:none;box-shadow:inset 0 0 0 1px var(--accent);position:relative}
 .horology .name i:before{content:'';position:absolute;left:50%;top:-10%;height:120%;width:1px;background:var(--accent);transform:rotate(35deg)}
 .horology .cover{align-items:center;justify-content:space-evenly;gap:3dvh}
 .dial{flex:none;width:min(86vw,49dvh);aspect-ratio:1;position:relative}
 .dial figure{position:absolute;inset:8%;border-radius:50%;border:1px solid var(--accent)}
 .dial canvas{filter:contrast(1.06)}
 .indices,.hand,.hours{position:absolute;inset:0;color:var(--accent);border-radius:50%;pointer-events:none}
 .indices{inset:4%;background:repeating-conic-gradient(currentColor 0 .2deg,transparent .2deg 6deg);mask:radial-gradient(closest-side,transparent 96%,black 96.2%);border:1px solid}
 .hand{transform:rotate(28deg)}
 .hand:before{content:'';position:absolute;left:50%;top:3%;height:15%;width:2px;background:currentColor;box-shadow:0 0 8px #221700}
 .hours b{position:absolute;transform:translate(-50%,-50%);top:1%;left:50%;font-weight:400}
 .hours b:nth-child(2){left:99%;top:50%}
 .hours b:nth-child(3){top:99%}
 .hours b:nth-child(4){left:1%;top:50%}
 .inscription{text-align:center}
 .horology h1{font-size:clamp(44px,14vw,16dvh);letter-spacing:-.055em;line-height:.98}
 .inscription h1{margin:.24em auto}
 .horology .meta,.horology a{color:var(--accent)}
 .horology.narrow .dial figure{border-radius:14%}
 .horology.narrow .indices{border-radius:14%;mask:none;background:none}
 .horology.narrow .hand{display:none}
 .horology.narrow .indices{inset:4.7%}
 .horology .statement{border-block:1px solid color-mix(in srgb,var(--accent),transparent 65%)}
 .horology .screen{margin-top:9vw}
 @media(min-width:850px){
 .horology .cover{flex-direction:row-reverse;justify-content:space-between}
 .horology.reverse .cover{flex-direction:row}
 .dial{width:min(49vw,76dvh)}
 .inscription{width:40vw;text-align:left}
 .inscription h1{font-size:clamp(48px,8.25vw,17dvh);margin:.26em 0 .5em}
 .horology.reverse .inscription{text-align:right}
 }
 /* Road magazine */
 .mobility{--face:Archivo,sans-serif;--weight:900;--paper:var(--dark);--ink:var(--light)}
 .mobility .name{font-family:Unbounded,Archivo,sans-serif;font-style:italic;font-size:clamp(16px,1.9vw,36px)}
 .mobility .name i,.stripes{transform:skewX(-22deg);background:repeating-linear-gradient(to right,var(--accent) 0 22%,transparent 22% 33%);width:1.4em}
 .mobility .cover{padding-inline:0}
 .speed{flex:1;clip-path:polygon(0 0,100% 0,100% 88%,0 100%)}
 .mobility.reverse .speed{clip-path:polygon(0 0,100% 0,100% 100%,0 88%)}
 .mobility.narrow .speed{margin-inline:var(--pad);clip-path:none}
 .decal{color:var(--accent);position:relative;margin:0 var(--pad);padding-top:2dvh;transform:skewX(-9deg)}
 .mobility h1{font-size:clamp(40px,12.35vw,23dvh);font-weight:900;line-height:.96;letter-spacing:-.042em;word-spacing:.08em;text-transform:uppercase}
 .decal h1{margin:.045em 0}
 .mobility.reverse .decal{text-align:right}
 .stripes{position:absolute;right:9%;top:1rem;width:16vw;height:9vw}
 .mobility.reverse .stripes{left:9%}
 .barcode{height:10px;margin:12px var(--pad) 0;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 7px,currentColor 7px 9px,transparent 9px 15px)}
 .mobility .statement{background:var(--accent);color:var(--dark)}
 .mobility .screen{padding-inline:0}
 .mobility .screen .meta{padding-inline:var(--pad)}
 .mobility h2{font-style:italic;text-transform:uppercase}
 @media(min-width:780px){
 .speed{clip-path:polygon(0 0,100% 0,100% 76%,0 100%)}
 .mobility.reverse .speed{clip-path:polygon(0 0,100% 0,100% 100%,0 76%)}
 .decal{margin-top:-8dvh;padding:0}
 .decal .meta{display:inline-flex;background:var(--accent);color:var(--dark);padding:8px 14px}
 .decal h1{font-size:min(12.35vw,20dvh);text-shadow:0 3px 0 var(--dark)}
 .stripes{width:min(11vw,17dvh);height:min(5vw,8dvh)}
 }
 /* The ground glass */
 .optics{--face:Bricolage,Archivo,sans-serif;--weight:600}
 .optics .name i{border-radius:50%;box-shadow:inset 0 0 0 .16em var(--dark)}
 .finder{flex:1;position:relative;color:#fff;background:#151515;padding:7px}
 .finder figure{height:100%}
 .cross,.focus{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
 .cross{font:300 36px/1 Mono;mix-blend-mode:difference}
 .focus{height:min(40%,24vw);aspect-ratio:1.35;border:2px solid white;mix-blend-mode:difference;clip-path:polygon(0 0,16% 0,16% 25%,84% 25%,84% 0,100% 0,100% 20%,80% 20%,80% 80%,100% 80%,100% 100%,84% 100%,84% 75%,16% 75%,16% 100%,0 100%,0 80%,20% 80%,20% 20%,0 20%)}
 .readout{position:absolute;bottom:22px;left:22px;background:#141414;padding:.7em}
 .readout:first-letter{color:var(--accent)}
 .label{padding:3dvh 0 1dvh}
 .optics h1{font-size:min(15vw,17dvh);line-height:1;margin:.1em 0 .23em}
 .stops{display:inline-block;padding-top:14px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 3.5%) left top / 100% 9px no-repeat}
 .optics.reverse .label{text-align:right}
 .optics.narrow .label{order:-1}
 .optics .screen{padding-inline:8vw}
 .optics .screen video{border:10px solid var(--dark)}
 @media(min-width:850px){
 .optics .cover{display:grid;grid-template-columns:64% 36%;grid-template-rows:100%;padding-block:2dvh 9dvh}
 .label{align-self:flex-end;padding:0 0 2vw 4vw}
 .label h1{font-size:min(7.8vw,14dvh);line-height:.92;margin:.25em 0 .65em}
 .optics.reverse .cover,.optics.narrow .cover{grid-template-columns:36% 64%}
 .optics.reverse .label,.optics.narrow .label{order:-1;padding:0 4vw 2vw 0}
 .optics.narrow .label{align-self:center}
 .optics.narrow .finder{margin-block:4dvh}
 .optics .statement{grid-template-columns:1fr 2fr}
 }
 @media(prefers-reduced-motion:no-preference){
 .stamp span{animation:rotate calc(var(--tempo) * 3) linear infinite var(--angle)}
 .hand{animation:rotate 60s linear var(--phase) infinite}
 .focus{animation:focus var(--tempo) cubic-bezier(.4,0,.2,1) infinite}
 .stripes{animation:shift var(--tempo) ease-in-out infinite}
 @supports(animation-timeline:view()){
 .statement .lede,.tools,.spread .bodycopy,.preview{animation:develop linear both;animation-timeline:view();animation-range:entry 0% cover 37%}
 .cover canvas,.spread img{animation:drift linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
 .screen video{animation:frame linear both;animation-timeline:view();animation-range:entry 0% cover 49%}
 }
 }
 @keyframes rotate{to{transform:rotate(360deg)}}
 @keyframes shift{50%{transform:skewX(-22deg) translateX(-18%)}}
 @keyframes focus{0%,100%{scale:1}45%,60%{scale:.85}}
 @keyframes drift{to{transform:translateY(9%) scale(1.2)}}
 @keyframes develop{from{opacity:.25;transform:translate(var(--swing),45px)}}
 @keyframes frame{from{clip-path:inset(11% 14%)}to{clip-path:inset(0)}}
 @media(prefers-reduced-motion:reduce){a,.preview img{transition:none}}
</style>
