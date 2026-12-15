<script lang="ts">
 import {replaceState} from '$app/navigation'
 import {onMount} from 'svelte'
 import {page} from '$app/state'
 import {sites,areas} from './catalog'
 import legacy from './legacy.json'
 const original='http://127.0.0.1:4325/'
 const fresh=sites.toSorted((a,b)=>Number(b.area>=10)-Number(a.area>=10) || a.variant-b.variant || a.style-b.style || a.area-b.area).map(s=>({...s,base:'/',category:areas[s.area]}))
 const prior=legacy.map(s=>({...s,area:-1,base:original,category:s.collection}))
 const all=[...fresh,...prior]
 const tabs=['Latest 1,000','Frontiers 600','Original 1,000','All 2,600',...areas.slice(10),...areas.slice(0,10)]
 const ids=['arc','new','original','all',...areas.slice(10).map((_,i)=>String(i+10)),...areas.slice(0,10).map((_,i)=>String(i))]
 let key=$derived(page.url.searchParams.get('area')??'arc')
 let query=$derived((page.state as {query?:string}).query??page.url.searchParams.get('q')??'')
 function search(value:string){
 const u=new URL(location.href)
 if(value.trim())u.searchParams.set('q',value);else u.searchParams.delete('q')
 replaceState(u,{query:value})
 }
 function remember(slug:string){
 replaceState(location.href,{query,card:slug,offset:scrollY})
 }
 onMount(()=>{
 const {card,offset}=page.state as {card?:string;offset?:number}
 if(!card)return
 const id=requestAnimationFrame(()=>{
 const a=document.querySelector<HTMLElement>('[data-slug="'+CSS.escape(card)+'"]')
 if(!a)return
 a.focus({preventScroll:true})
 window.scrollTo(0,offset??0)
 const r=a.getBoundingClientRect()
 if(r.bottom<0||r.top>innerHeight)a.scrollIntoView({block:'center'})
 })
 return ()=>cancelAnimationFrame(id)
 })
 function matches(area:number){
 if(key==='latest')return area===8||area===9
 if(key==='arc')return area>=10
 if(key==='new')return area>=0&&area<10
 return key==='all'||(key==='original'?area===-1:key===String(area))
 }
 const terms=['sport replay','3d particles','scroll video','shopping store','typography','state machine','3d photography','audio synthesizer','maps data','print photography','3d mesh materials','3d scroll camera','sport athlete','physics simulation','state machine','film audio','3d architecture','navigation','story branches','shopping reservation store']
 let visible=$derived(all.filter(s=>matches(s.area)&&[s.name,s.category,s.direction,s.slug,terms[s.area],s.category==='Drummers'?'drum audio music':'',/dining|food|cuisine/i.test(s.direction)?'restaurant':'',s.area===15?'documentary video audio film':'','webgl rive motion photography scroll video'].join(' ').toLowerCase().includes(query.trim().toLowerCase())))
</script>
<main id="top">
 <header><a href="/"><i></i>Motion Atlas &nbsp; / &nbsp; 04</a><div><a href="http://127.0.0.1:4328/" data-sveltekit-reload>Rushes ↗</a><a href="/arc.html" data-sveltekit-reload>Files ↓</a></div></header>
 <section>
 <h1>Arc<em>.</em></h1>
 <p>2,600 websites<br/>1,000 new editions<br/>100 new collections</p>
 </section>
 <nav aria-label="Choose a collection">{#each tabs as t,i (t)}
 <a href={i===0?'/':'/?area='+ids[i]} aria-current={key===ids[i]?'page':undefined}>{t}</a>
 {/each}</nav>
 <div class="bar"><span>Index &nbsp; / &nbsp; {visible.length.toLocaleString('en-US')}</span>
 <input aria-label="Search websites" type="search" placeholder="Search sites" value={query} oninput={e=>search(e.currentTarget.value)}/></div>
 {#if visible.length===0}<button onclick={()=>search('')}>No matches · Clear search</button>{/if}
 <div class="grid">
 {#each visible as s,i (s.base+s.slug)}
 <a href={s.base+'?site='+s.slug} data-slug={s.slug} onclick={()=>remember(s.slug)}>
 <figure><img loading={i<6?'eager':'lazy'} alt={s.name+' · '+s.direction} src={s.base+'covers/'+s.slug+'.jpg'}/></figure>
 <div class="line"><h2>{s.name}</h2><small>{s.direction}</small></div>
 </a>
 {/each}
 </div>
 <footer><a href="#top">Top ↑</a><a href="/arc.html#results" data-sveltekit-reload>Results ↗</a><a href="/sources.html" data-sveltekit-reload>Credits ↗</a></footer>
</main>
<style>
main{min-height:100dvh;padding:0 4vw 42px;background:#f6f5ef}
header,header div,a,.bar,.line,section,footer{display:flex;align-items:center;justify-content:space-between;gap:12px}
header,footer{font-size:clamp(12px,1.2vw,19px);font-weight:600;height:70px;border-bottom:1px solid}
a,button,input{min-height:44px;min-width:44px}
header a{gap:6px}
i{width:24px;height:24px;background:repeating-linear-gradient(120deg,#fa4812 0 4px,transparent 4px 6px);border-radius:50%}
section{padding:2vw 0}
h1{font:650 26vw/.86 Archivo;letter-spacing:-.089em}
em{color:#fa4812}
p{display:none}
nav{display:flex;flex-wrap:wrap;gap:6px}
nav a{padding:0 clamp(11px,1.4vw,24px);border:1px solid #201f1c47;border-radius:38px;font-size:clamp(13px,1.05vw,19px);justify-content:center}
nav a[aria-current]{background:#171714;color:white}
.bar,small,p{font:500 clamp(10px,.89vw,16px)/1.42 Mono;text-transform:uppercase}
.bar{margin:22px 0 14px;padding-top:10px;border-top:1px solid #171714}
input{border:1px solid #17171440;background:none;border-radius:4px;width:min(46vw,300px);padding:0 12px;font:400 16px Archivo}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:34px 1.6vw}
.grid a{display:block;content-visibility:auto;contain-intrinsic-size:auto 330px}
figure{width:100%;aspect-ratio:1.6;overflow:hidden;background:#e1e1d9}
img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .85s cubic-bezier(.2,.8,.22,1)}
.line{padding-top:12px}
h2{font:600 clamp(20px,1.6vw,32px) Archivo;letter-spacing:-.045em}
small{text-align:right;max-width:50%}
footer{margin-top:48px;border-top:1px solid;border-bottom:none}
@media(min-width:680px){p{display:block;font-size:1.35vw}h1{font-size:15.5vw}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1170px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(hover:hover) and (pointer:fine){nav a:hover{background:#ed4715;color:white}.grid a:hover img{transform:scale(1.055)}header a:hover,footer a:hover{color:#a93109}}
</style>
