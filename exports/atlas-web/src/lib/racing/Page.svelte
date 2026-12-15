<script lang="ts">
 import {photo,film,url,type Site} from '../site'
 import {sites} from './sites'
 let {site:s,story}:{site:Site;story:boolean}=$props()
 let number=$derived(String(s.variant+1).padStart(2,'0'))
 let shot=$state(0)
 let current=$derived(sites[(s.variant+shot)%10])
</script>
<div class="race" class:right={s.variant%3===1} class:boxed={s.variant%3===2} style:--skew={(-6-s.variant)+'deg'}>
 <header><b><i></i>{s.name}</b><small>Independent race journal &nbsp; / &nbsp; Vol. {number}</small></header>
 {#if story}
 <article>
 <a data-back href={url(s)}>← &nbsp; Back to {s.name}</a>
 <p>{s.credit} &nbsp; / &nbsp; Race diary</p>
 <h1>{s.title}</h1>
 <img src={photo(s)} alt={s.alt}/>
 <h2>{s.intro}</h2><p class="text">{s.story}</p>
 <a class="more" href={url(sites[(s.variant+1)%10])}>Next journal &nbsp; ↗</a>
 </article>
 {:else}
 <section class="hero">
 <canvas data-gl aria-label={s.alt}></canvas>
 <div class="type">
 <div class="meter">{s.credit} <span></span> No. {number}</div>
 <h1>{s.title.split(' ')[0]}<br/>{s.title.split(' ').slice(1).join(' ')}</h1>
 </div>
 <div class="foot"><a data-story href={url(s,true)}>Read the diary <strong>↗</strong></a><span>Scroll to explore ↓</span></div>
 </section>
 <section class="intro">
 <div class="flag"></div>
 <small>01 &nbsp; / &nbsp; Trackside</small>
 <h2>{s.intro}</h2>
 <video data-film src={film(s)} aria-label="A rolling grid of animated speed marks" preload="metadata" muted playsinline loop></video>
 </section>
 <section class="contact">
 <small>02 &nbsp; / &nbsp; Contact sheet</small>
 <div class="controls">
 <button aria-label="Previous photograph" onclick={()=>shot=(shot+9)%10}>←</button>
 {String(shot+1).padStart(2,'0')} / 10
 <button aria-label="Next photograph" onclick={()=>shot=(shot+1)%10}>→</button>
 </div>
 {#key shot}<img src={photo(current)} alt={current.alt} loading="lazy"/>{/key}
 <p aria-live="polite">{current.title} &nbsp; / &nbsp; {current.credit}</p>
 <a class="more" href={url(s,true)}>Read the diary <strong>↗</strong></a>
 </section>
 {/if}
</div>
<style>
.race{font-weight:600;background:var(--dark);color:var(--light);overflow:clip;--pad:clamp(20px,4vw,76px)}
header,.foot,.meter,.controls,.contact,header b,a{display:flex;align-items:center;justify-content:space-between}
header{padding:0 84px 0 var(--pad);height:74px;position:absolute;inset:0 0 auto;z-index:3}
header b{font:800 clamp(16px,2vw,28px) Unbounded;letter-spacing:-.06em;gap:18px;text-transform:uppercase}
header i{width:8px;height:1em;margin:0 4px;background:var(--accent);transform:skewX(-28deg);box-shadow:10px 0 var(--accent)}
header small{display:none}
small,.foot span,.meter,.contact p,.controls,article p{font:500 clamp(11px,1vw,15px) Mono;text-transform:uppercase;letter-spacing:.04em}
.hero{position:relative;min-height:100dvh;isolation:isolate;display:flex;align-items:flex-end;padding:112px var(--pad) max(142px,16dvh)}
.hero canvas,.hero:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
.hero:after{content:'';background:linear-gradient(#070613a6,transparent 24%,transparent 40%,#050508c9 93%);z-index:-1}
.type{width:100%}
.meter{justify-content:flex-start;gap:16px;margin:0 0 20px 4px}
.meter span{width:70px;height:11px;transform:skew(-30deg);background:repeating-linear-gradient(90deg,var(--accent) 0 3px,transparent 3px 7px)}
h1{font:900 min(18.5vw,15dvh)/.83 Archivo,sans-serif;letter-spacing:-.065em;text-transform:uppercase;transform:skewX(var(--skew));transform-origin:bottom left}
.foot{position:absolute;bottom:26px;left:var(--pad);right:var(--pad);padding-top:18px;border-top:1px solid #fff7}
a,button{min-width:48px;min-height:48px;font-size:clamp(15px,1.35vw,25px);gap:14px}
strong{color:var(--accent);font-size:1.5em}
.intro,.contact,article{padding:12dvh var(--pad)}
.flag{height:36px;background:conic-gradient(var(--accent) 25%,transparent 0 50%,var(--accent) 0 75%,transparent 0) 0 0/36px 36px;margin-bottom:32px;width:144px}
h2{font-size:clamp(34px,5.8vw,100px);font-weight:650;line-height:1;letter-spacing:-.052em;margin:5dvh 0 10dvh;max-width:23ch}
video,img{display:block;object-fit:cover;width:100%;aspect-ratio:16/9}
.contact{flex-wrap:wrap;padding-top:4dvh;gap:12px}
.controls{gap:8px}
button{font-size:24px;background:none;border:1px solid #fff5;border-radius:50%}
.contact img{aspect-ratio:1.6;animation:flash .65s both}
.more{border-bottom:2px solid var(--accent);width:fit-content}
article{padding-top:104px}
article a{width:fit-content}
article p{margin:40px 0 24px;color:var(--accent)}
article h1{font-size:min(13vw,150px);margin:0 0 32px;max-width:95%}
article h2{font-size:clamp(34px,4vw,72px);margin-bottom:20px}
article .text{max-width:43ch;margin:1em 0 3em;font:400 clamp(21px,2.35vw,42px)/1.35 Archivo;text-transform:none;color:inherit;letter-spacing:-.02em}
.right .type{text-align:right;padding-right:5vw}
.right .meter{justify-content:flex-end}
.right h1{transform-origin:right center}
.boxed .hero canvas{top:12%;height:66%;width:94%;left:3%}
.boxed h1{color:var(--accent);text-shadow:0 0 20px #000a}
@media(min-width:768px){header small{display:block}.hero{align-items:center;padding:108px 6vw}.hero:after{background:linear-gradient(#000a,transparent 24%,transparent 64%,#000c),linear-gradient(90deg,#05050994,transparent 70%)}.right .hero:after{transform:scaleX(-1)}h1{font-size:min(13.2vw,20dvh)}.meter{margin-left:3vw}.boxed .hero{align-items:flex-end}.boxed .hero canvas{left:25%;height:76%;width:72%}.contact{gap:28px}.contact img{aspect-ratio:2.2}}
@media(hover:hover) and (pointer:fine){a:hover,button:hover{color:var(--accent);border-color:var(--accent)}}
@supports(animation-timeline:view()){
@media(prefers-reduced-motion:no-preference){
.intro h2,video{animation:expose linear both;animation-timeline:view();animation-range:entry 0% cover 45%}
}}
@keyframes expose{from{clip-path:inset(15% 20% 12% 4%);translate:0 14%}to{clip-path:inset(0);translate:0 0}}
@keyframes flash{from{opacity:.65;transform:scale(.99)}}
</style>
