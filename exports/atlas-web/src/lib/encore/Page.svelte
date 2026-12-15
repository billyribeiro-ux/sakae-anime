<script lang="ts">
 import {type Site,photo,film,url} from '../site'
 import {sites,roster} from './sites'
 import Beat from './Beat.svelte'
 import Study from './Study.svelte'
 let {site:s,story}:{site:Site;story:boolean}=$props()
 let i=$derived(s.series??0)
 let v=$derived(s.variant)
 let artist=$derived(roster[s.group])
 let n=$derived(String(v+1).padStart(2,'0'))
 let layout=$derived((v*3+i*7)%10)
 let face=$derived((Math.floor(i/10)+v+Math.floor(i/3))%7)
 let next=$derived(sites[10*i+(v+1)%10])
 let words=$derived(s.title.split(' '))
 let length=$derived(Math.max(...words.map(w=>w.length)))
 let ratio=$derived(Math.min(1,2/words.length,(face===3?3.7:4.9)/length))
 let coverLabel=$derived(artist?s.name.split(' · ')[1]:s.credit)
</script>

<div class={'edition l'+layout+' f'+face} class:inverse={i%2===1} class:detail={story} style:--scale={ratio} style:--angle={i%2?'-7deg':'7deg'}>
<header>
 <div class="identity">
 <svg width="38" height="38" viewBox="0 0 50 50" fill="none" aria-hidden="true">
 {#each Array(4+i%8) as _,j (j)}
 <path transform={'rotate('+(360*j/(4+i%8))+' 25 25)'} d={['M25 2v15','M25 2q16 2 0 20','M25 3l9 19','M24 3h7v13h-7z','M12 4l13 18'][i%5]} stroke="currentColor" stroke-width={i%5===0?6:3}/>
 {/each}
 </svg>
 <b>{artist?artist.role:s.collection}</b>
 </div>
 <span>{artist?artist.base:s.direction} &nbsp; / &nbsp; {n}</span>
</header>
{#if story}
 <article>
 <a data-back href={url(s)}>← &nbsp; Return to cover</a>
 <div class="essay">
 <img src={photo(s)} alt={s.alt}/>
 <div>
 <small>{coverLabel} &nbsp; / &nbsp; {n}</small>
 <h1>{s.title}</h1>
 <p>{s.story}</p>
 {#if artist}
  <div class="links">{#each artist.links as link (link.url)}<a href={link.url}>{link.label} ↗</a>{/each}</div>
 {/if}
 <a class="more" href={url(next)}>Next &nbsp; / &nbsp; {next.name} ↗</a>
 </div>
 </div>
 </article>
{:else}
 <section class="cover">
 <div class="plate"><canvas data-gl aria-label={s.alt}></canvas></div>
 <div class="copy">
 <div class="spec"><i></i> {coverLabel} &nbsp; &nbsp; / &nbsp; &nbsp; {n}</div>
 <h1>{#each words as word,j (j)}<span>{word}</span>{/each}</h1>
 </div>
 <div class="seal" aria-hidden="true">
 <svg viewBox="0 0 100 100" fill="none">
 {#each Array(17) as _,j (j)}
 <ellipse cx="50" cy="50" rx={12+i%16} ry={42} transform={'rotate('+(j*180/17)+' 50 50)'} stroke="currentColor" stroke-width=".95" />
 {/each}
 </svg>
 </div>
 <footer>
 <a data-story href={url(s,true)}>{artist?'Artist notes':'Read the essay'} <strong>↗</strong></a>
 <a class="go" href={artist?'#rhythm':'#study'}>{artist?'Play the kit':'Print room'} ↓</a>
 </footer>
 </section>
 {#if artist}<Beat {s}/>{/if}
 <div class="statement"><small>{s.name} &nbsp; / &nbsp; {s.credit}</small><h2>{s.intro}</h2></div>
 <figure>
 <video data-film src={film(s)} muted playsinline loop preload="metadata" aria-label={s.direction+' motion study'}></video>
 <figcaption><small>{s.direction} / Motion study</small><small>04 s &nbsp; · &nbsp; Loop</small></figcaption>
 </figure>
 {#if !artist}<div id="study"><Study {s}/></div>{/if}
 <div class="after"><a href={url(s,true)}>{artist?'About '+s.title:'Read the essay'} ↗</a><a href={url(next)}>{next.name} →</a></div>
{/if}
</div>
<style>
.edition{--pad:clamp(19px,4vw,90px);--font:Archivo;--weight:820;--spacing:-.065em;--title:min(21vw,15dvh);--bg:var(--light);--fg:var(--dark);background:var(--bg);color:var(--fg);overflow:clip;position:relative}
.f1{--font:Instrument;--weight:400;--spacing:-.049em}
.f1 h1 span:last-child,.f5 h1 span:last-child{font-style:italic}
.f2{--font:Bricolage;--weight:720}
.f3{--font:Unbounded;--weight:750;--spacing:-.06em}
.f4{--font:Fraunces;--weight:410}
.f5{--font:Newsreader;--weight:440;--spacing:-.06em}
.f6 h1,.f0 h1{text-transform:uppercase}
.f6 h1{font-style:italic}
header,footer,figcaption,.identity,.after,.spec,.links{display:flex;align-items:center;justify-content:space-between;gap:14px}
header{position:absolute;z-index:5;padding:0 80px 0 var(--pad);inset:0 0 auto;height:74px}
.identity{font-size:clamp(16px,1.7vw,33px);letter-spacing:-.045em;gap:10px}
.identity svg{width:clamp(28px,3vw,58px);height:auto}
header>span{display:none}
header>span,small,.spec,.go{font:500 clamp(10.5px,1vw,15px)/1.35 Mono;letter-spacing:.015em;text-transform:uppercase}
a{display:inline-flex;align-items:center;gap:14px;min-height:46px;min-width:46px;font-weight:550;font-size:clamp(15px,1.5vw,25px);letter-spacing:-.02em}
strong{font-size:1.3em}
.cover{height:100dvh;min-height:580px;position:relative;isolation:isolate}
.plate{position:absolute;overflow:hidden;inset:12% 5% 32%;z-index:-2}
canvas{width:100%;height:100%}
.copy{position:absolute;left:var(--pad);right:var(--pad);bottom:12%}
h1{font:var(--weight) calc(var(--title) * var(--scale))/.91 var(--font),sans-serif;letter-spacing:var(--spacing)}
h1 span{display:block}
.spec{margin:0 0 clamp(12px,1.6vw,36px) .25em;justify-content:flex-start}
.spec i{width:9px;height:9px;border-radius:100%;background:currentColor}
.seal{width:clamp(62px,9vw,174px);position:absolute;top:13%;right:var(--pad);color:var(--accent);filter:drop-shadow(0 1px 5px #0003)}
.seal svg{display:block;animation:turn 40s linear infinite}
footer{position:absolute;left:var(--pad);right:var(--pad);bottom:1.6dvh;border-top:1px solid color-mix(in srgb,currentColor 45%,transparent);padding-top:6px}
.l0,.l2,.l5,.l6,.l9{--bg:var(--dark);--fg:var(--light)}
:is(.l0,.l6) .plate{inset:0}
:is(.l0,.l6) .plate:after{content:'';position:absolute;inset:0;background:linear-gradient(#030307ac,transparent 33%,#050508cf 95%)}
:is(.l0,.l6) header,:is(.l0,.l6) footer,:is(.l0,.l6) .copy{color:#fff}
:is(.l0,.l6) .spec i{background:var(--accent)}
.l0 .copy{bottom:16%}
.l0 h1 span:last-child{color:var(--accent)}
.l6 .copy{text-align:center;top:50%;bottom:auto;translate:0 -50%;text-shadow:0 2px 32px #1119}
.l6 .plate:after{background:#0006}
.l6 .spec{justify-content:center}
.l6 .seal{top:auto;bottom:13%;left:var(--pad)}
.l1 .plate,.l7 .plate{inset:11% 5% 39%}
.l1 .seal,.l7 .seal{right:9%;top:15%}
.l2 .plate{border-radius:100%;aspect-ratio:1;width:min(78vw,42dvh);inset:12% auto auto 50%;translate:-50%}
.l2 .copy,.l4 .copy{text-align:center;bottom:14%}
.l2 .spec,.l4 .spec{justify-content:center}
.l2 .seal{top:36%}
.l3 .copy,.l8 .copy{top:12%;bottom:auto}
.l3 .plate,.l8 .plate{inset:42% var(--pad) 12%}
.l3 .seal,.l8 .seal{top:auto;bottom:17%;right:9%}
.l4 .plate{border-radius:50% 50% 0 0 / 46% 46% 0 0;inset:12% 10% 41%}
.l5 .plate{inset:11% 0 38%;clip-path:polygon(0 0,100% 0,100% 84%,0 100%)}
.l5 .copy{text-align:right}
.l5 .spec{justify-content:flex-end}
.l7 .plate{clip-path:polygon(0 18%,22% 0,100% 0,100% 82%,78% 100%,0 100%)}
.l8 .plate{border-radius:50%}
.l9 .plate{inset:14% var(--pad) 14%}
.l9 .plate:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent,#08080caa)}
.l9 .copy{bottom:18%;left:8%;color:#fff}
.l9 .seal{top:9%;right:8%}
.statement{padding:clamp(80px,12vw,200px) var(--pad)}
h2{font:var(--weight) clamp(38px,6.5vw,124px)/1.04 var(--font);letter-spacing:-.05em;margin-top:36px;max-width:24ch;overflow-wrap:anywhere}
figure{margin:0 var(--pad);padding-bottom:8vw}
video{width:100%;display:block;aspect-ratio:16/9;object-fit:cover}
figcaption{padding-top:12px}
.after{padding:32px var(--pad);flex-wrap:wrap}
.detail{--fg:var(--dark);--bg:var(--light);min-height:100dvh}
.detail header{color:var(--dark)}
article{padding:86px var(--pad) 72px}
.essay{display:grid;align-items:center;gap:5vw;margin-top:26px}
.essay img{width:100%;height:clamp(240px,41dvh,580px);object-fit:cover}
.essay h1{font-size:calc(15vw * var(--scale));margin:30px 0;overflow-wrap:anywhere}
.essay p{font-size:clamp(19px,1.75vw,34px);letter-spacing:-.025em;line-height:1.42;max-width:48ch}
.more{margin-top:28px;border-bottom:2px solid}
.links{justify-content:flex-start;flex-wrap:wrap}
@media(min-width:768px){
 header>span{display:block}
 .edition{--title:min(15.4vw,21dvh)}
 .l1,.l2,.l4,.l5,.l7,.l8{--title:min(10.8vw,18dvh)}
 :is(.l1,.l2,.l4,.l5,.l7,.l8) .copy{top:50%;bottom:auto;translate:0 -50%;text-align:left}
 :is(.l1,.l2,.l4,.l5,.l7,.l8) .spec{justify-content:flex-start}
 :is(.l1,.l2,.l4,.l5,.l7,.l8) .plate{inset:13% 4% 13% 51%;translate:none;width:auto;aspect-ratio:auto}
 .l2 .plate{aspect-ratio:1;width:min(45vw,72dvh);height:auto;inset:50% 4% auto auto;translate:0 -50%}
 .l2 .seal,.l4 .seal,.l7 .seal{top:auto;bottom:12%;right:5%}
 .l4 .seal{right:auto;left:5%;bottom:16%;color:var(--dark)}
 .l7 .plate,.l8 .plate,.l5 .plate{left:4%;right:51%}
 .l5 .plate{inset:12% 48% 12% 0;clip-path:polygon(0 0,100% 0,81% 100%,0 100%)}
 :is(.l5,.l7,.l8) .copy{left:53%}
 .l5 .seal,.l7 .seal,.l8 .seal{right:auto;left:8%;bottom:16%;top:auto}
 .l3 .copy{top:11%}
 .l3 .copy h1 span{display:inline}
 .l3 .copy h1 span+span{margin-left:.19em}
 .l3{--title:min(9vw,15dvh)}
 .l3 .plate{top:37%}
 .l3 .seal{bottom:17%;right:6%}
 .l9 .copy{left:9%;bottom:20%}
 .essay{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 .essay img{height:67dvh}
 .essay h1{font-size:calc(8vw * var(--scale))}
}
@media(min-width:768px) and (max-aspect-ratio:1/1){.l3 .plate{top:31%}.l1 .plate,.l5 .plate,.l7 .plate,.l4 .plate{top:20%;bottom:20%}}
@media(hover:hover) and (pointer:fine){a:hover{text-decoration:underline;text-underline-offset:.23em}}
@supports(animation-timeline:view()){
@media(prefers-reduced-motion:no-preference){
.statement h2,figure{animation:open-up linear both;animation-timeline:view();animation-range:entry 0% cover 44%}
.plate{animation:float-out linear both;animation-timeline:scroll(root block);animation-range:0 100dvh}
}}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes open-up{from{opacity:.25;transform:translateY(7vh);clip-path:inset(10% 5% 15% 5%)}to{opacity:1;transform:translateY(0);clip-path:inset(0)}}
@keyframes float-out{from{transform:translateY(0)}to{transform:translateY(12vh)}}
</style>
