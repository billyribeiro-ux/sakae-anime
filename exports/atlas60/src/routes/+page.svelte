<script lang="ts">
import {page} from '$app/state'
import {goto} from '$app/navigation'
import {onMount} from 'svelte'
import Stage from '#lib/Stage.svelte'
type Entry={id:string;title:string;collection:string;group:string;category:string;duration:number;tags:string[];volume:number;img?:string;search:string}
const labels:Record<string,string>={fluid:'Fluid dynamics',transport:'Path tracing',compute:'GPU compute',splats:'Gaussian splats',rig:'Facial rigs',fracture:'Fracture',flock:'Collective motion',volume:'Atmospheres',material:'Materials',engines:'Experimental 3D',fashion:'Fashion',auto:'Automotive',architecture:'Architecture',product:'Product',type:'Typography',titles:'Film titles',surreal:'Illusions',character:'Character',museum:'Installations',story:'Story branches',scroll:'Scroll cinema',morph:'Morphing',spatial:'Spatial navigation',enterprise:'Workspaces',audio:'Sound',gestures:'Gestures',data:'Visualization',navigation:'Navigation',adaptive:'Adaptive layouts',fusion:'Crossovers'}
const roman=['All','I','II','III','IV','V','VI']
const series=['All volumes','Origins','Motion studies','Moving archive','Frontier engineering','Cinematic art direction','Interaction & experience']
const file=(id:string)=>'/scores/'+id.slice(1,3)+'/'+id+'.json'
const host=(x:Entry)=>x.volume<=3?'http://127.0.0.1:'+(4319+x.volume):''
const thumb=(x:Entry)=>x.img?host(x)+'/'+x.img:'/thumb/'+x.id.slice(1,3)+'/'+x.id+'.webp'
const stamp=(n:number)=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
let volume=$state(0),range=$state(false),spaced=$state.raw<Set<string>>(new Set())
function sortArchive(current:Entry[],prior:Entry[]){
 const blocks=series.map(()=>[] as Entry[])
 for(const r of [...current,...prior]){
   r.search=[r.id,r.title,r.collection,labels[r.category],r.category,...r.tags].join(' ').toLowerCase()
   blocks[r.volume].push(r)
 }
 const out:Entry[]=[]
 for(let i=0;i<10000;i++){
   const j=i%10*1000+(Math.floor(i/10)*137+i%10*81)%1000
   for(const k of [4,5,6,1,2,3])out.push(blocks[k][k>3?Math.floor(j/1000)*1000+(j+(k-4)*307)%1000:i])
 }
 return out
}
let time=$state(0),sequence=$state(0)
let records=$state.raw<Entry[]>([]),status=$state(''),favorite=$state<string[]>([]),ready=$state(false)
let score=$state.raw<any>(null),paused=$state(false),progress=$state(0),reduced=$state(false),hidden=$state(false),info=$state<HTMLDialogElement>()
let group=$state(''),query=$state(''),collection=$state(''),shelf=$state(false),chunk=$state(0)
const id=$derived(page.url.searchParams.get('scene')||''), proof=$derived(page.url.searchParams.has('proof'))
const subject=$derived(records.filter(r=>(!volume||(volume===7?r.volume>=4:volume===r.volume))&&(!range||spaced.has(r.id))&&(!group||r.category===group)))
const results=$derived.by(()=>{
 const words=query.toLowerCase().trim().split(/\s+/),stars=new Set(favorite)
 return subject.filter(r=>(!collection||r.collection===collection)&&(!shelf||stars.has(r.id))&&words.every(w=>r.search.includes(w)))
})
const sets=$derived([...new Set(subject.map(r=>r.collection))].sort())
function pick(v:number){volume=v;group=collection=query='';shelf=false;if(!v)range=false;change()}
let scrollPosition=0
let queue=$state.raw<string[]>([])
const pos=$derived(queue.indexOf(id))
const cards=$derived(results.slice(chunk*30,chunk*30+30))
function change(){chunk=0}
function save(k:string){
 favorite=favorite.includes(k)?favorite.filter(f=>f!==k):[...favorite,k]
 localStorage.atlasSixtyShelf=JSON.stringify(favorite)
 if(chunk*30>=results.length&&chunk)chunk--
}
function flip(n:number){chunk=n;scrollTo(0,0)}
function go(n:number){if(queue.length)void goto('/?scene='+queue[(pos+n+queue.length)%queue.length],{replace:true})}
function select(){scrollPosition=scrollY;queue=results.filter(r=>r.volume>3).map(r=>r.id)}
function key(e:KeyboardEvent){
 if(!id||info?.open||e.defaultPrevented||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.target instanceof HTMLTextAreaElement)return
 if(e.key==='Escape')void goto('/')
 if(e.key==='ArrowRight'&&e.altKey)go(1)
 if(e.key==='ArrowLeft'&&e.altKey)go(-1)
}
let last=0,raf=0,target=0
function tick(t:number){
 raf=0
 if(!id||!score||hidden||proof)return
 const dt=last?Math.min(50,t-last):0
 last=t
 if(!paused&&!reduced)time=(time+dt*.001)%score.duration
 const a=1-Math.exp(-dt/97)
 progress=reduced?target:progress+(target-progress)*a
 if(Math.abs(target-progress)<.00015)progress=target
 if((!paused&&!reduced)||target!==progress)raf=requestAnimationFrame(tick)
 else last=0
}
function wake(){if(!raf&&!proof)raf=requestAnimationFrame(tick)}
function scrub(){
 if(!id||proof)return
 target=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
 wake()
}
$effect(()=>{
 if(!proof&&score&&!hidden){void paused;void reduced;wake()}
})
onMount(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 function sync(){reduced=media.matches;hidden=document.hidden}
 sync()
 media.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 if(proof){
 const handler=(e:MessageEvent)=>{
 if(e.origin!==location.origin||e.data?.folio!==1)return
 if('work'in e.data)score=e.data.work
 progress=e.data.p;time=e.data.t||0;paused=!!e.data.pause;sequence++
 }
 window.addEventListener('message',handler)
 ready=true
 return ()=>window.removeEventListener('message',handler)
 }
 const v=Number(page.url.searchParams.get('volume'))
 volume=Number.isInteger(v)&&v>=1&&v<=7?v:0
 group=page.url.searchParams.get('category')||''
 if(!Object.hasOwn(labels,group))group=''
 range=page.url.searchParams.has('range')
 fetch('/range.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{spaced=new Set(data.ids)}).catch(()=>{range=false})
 favorite=JSON.parse(localStorage.atlasSixtyShelf||'[]')
 Promise.all(['current','prior'].map(n=>fetch('/'+n+'.json').then(r=>r.json()))).then(([a,b])=>{
 records=sortArchive(a,b);queue=records.filter(r=>r.volume>3).map(r=>r.id);ready=true
 }).catch(()=>status='Could not load the library. Refresh to retry.')
 return ()=>{cancelAnimationFrame(raf);media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
})
$effect(()=>{
 if(proof)return
 const key=id,controller=new AbortController()
 score=null;status='';progress=target=time=0;paused=false;cancelAnimationFrame(raf);raf=0;last=0
 if(!key){if(scrollPosition)requestAnimationFrame(()=>scrollTo(0,scrollPosition));return}
 if(!/^A([345]\d{4}|60000)$/.test(key)){status='Unknown scene';return}
 fetch(file(key),{signal:controller.signal}).then(r=>r.json()).then(w=>{if(!controller.signal.aborted)score=w}).catch(()=>{if(!controller.signal.aborted)status='Scene unavailable'})
 return ()=>controller.abort()
})
</script>
<svelte:head><title>{score?.title||'Atlas of motion'} · ATLAS</title></svelte:head>
<svelte:window onkeydown={key} onscroll={scrub} onresize={scrub}/>
{#if proof}
<div class="sample" data-ready={ready} data-sequence={sequence}>{#if score}{#key score.id}<Stage {score} {time} {progress} paused={paused||reduced}/>{/key}{/if}</div>
{:else if id}
<div class="track">
<div class="fixed">
<nav aria-label="Scene navigation" data-progress={progress.toFixed(5)}>
 <a href="/" title="Library" aria-label="All scenes">▦</a>
 <button class="name" onclick={()=>info?.showModal()}>{score?.title||status||'Loading…'} <span>ⓘ</span></button>
 <label class="clock"><input type="range" aria-label="Playback time" min="0" max={score?.duration||60} step="0.01" value={time} oninput={e=>{paused=true;time=e.currentTarget.valueAsNumber}}/>{stamp(time)} / {stamp(score?.duration||0)}</label>
 <button aria-label="Save scene"  aria-pressed={favorite.includes(id)} onclick={()=>save(id)}>{favorite.includes(id)?'★':'☆'}</button>
 <button aria-label={paused?'Play':'Pause'} disabled={reduced} onclick={()=>paused=!paused}>{paused||reduced?'▷':'Ⅱ'}</button>
 <button aria-label="Previous scene" onclick={()=>go(-1)}>←</button>
 <button aria-label="Next scene" onclick={()=>go(1)}>→</button>
 <i style:transform={'scaleX('+progress+')'}></i>
</nav>
<div class="stage">{#if score}{#key score.id}<Stage {score} {time} {progress} paused={paused||hidden||reduced}/>{/key}{/if}</div>
</div>
</div>
<dialog bind:this={info}>
 <button class="close" onclick={()=>info?.close()}>Close ×</button>
 {#if score}
 <small>{id} / {score.collection} / {score.duration.toFixed(1)} s</small><h2>{score.title}</h2>
 <p>{score.description}</p><p>{score.tags.join(' · ')}</p>
 <label class="scrubber">Seek in the scene <input aria-label="Seek" type="range" min="0" max={score.duration} step="0.01" value={time} oninput={e=>{paused=true;time=e.currentTarget.valueAsNumber}}/></label>
 {#if score.film}<p>Original film · {score.film.name} · {score.film.origin}</p>{/if}
 <a href={file(id)} download>Download scene ↓</a>
 <a href={'/evidence.html#'+id}>Render checks ↗</a>
 {/if}
</dialog>
{:else}
<main>
<header><strong><svg viewBox="0 0 36 36" width="34" aria-hidden="true">{#each Array(12) as _,i (i)}<ellipse cx="18" cy="9" rx="2.25" ry="8.7" fill="currentColor" transform={'rotate('+30*i+' 18 18)'}/>{/each}</svg> FOLIO</strong><span>Motion library</span><a href="/evidence.html">Audit &amp; downloads ↗</a></header>
<section class="intro"><h1>Atlas of <em>motion</em></h1><div><b>{volume===7?'New volumes · IV – VI':volume?roman[volume]+'  /  '+series[volume]:'Six volumes'}</b><br/>{subject.length.toLocaleString('en-US')} scenes　·　{sets.length.toLocaleString('en-US')} collections</div></section>
<div class="tools">
<select class="mobile" aria-label="Volume" value={volume} onchange={e=>pick(+e.currentTarget.value)}>
<option value={0}>All six volumes</option>
<option value={7}>New volumes IV – VI</option>
{#each series.slice(1) as title,i (title)}<option value={i+1}>{roman[i+1]}　{title}</option>{/each}</select>
<button class="wide" class:active={volume===7&&!shelf} aria-pressed={volume===7&&!shelf} onclick={()=>pick(7)}>New · 30k</button>
{#each series as name,i (i)}<button class="wide" style:order={i===0?-1:0} class:active={volume===i&&!shelf} aria-pressed={volume===i&&!shelf} onclick={()=>pick(i)}>{i?roman[i]+'　'+name:'All'}</button>{/each}
<button class:active={shelf} aria-label="Favorites" aria-pressed={shelf} onclick={()=>{shelf=!shelf;change()}}>★ {favorite.length}</button>
</div>
<div class="filter">
<input type="search" aria-label="Search" placeholder="Title, technique, library or ID" bind:value={query} oninput={change}/>
{#if !volume||volume>3}<select aria-label="Discipline" bind:value={group} onchange={()=>{collection='';change()}}>
<option value="">New disciplines</option>
{#each Object.entries(labels) as [key,name],i (key)}
{#if !volume||volume===7||volume===4+Math.floor(i/10)}<option value={key}>{name}</option>{/if}
{/each}</select>{/if}
<select aria-label="Collection" bind:value={collection} onchange={change}><option value="">All collections</option>{#each sets as name (name)}<option>{name}</option>{/each}</select>
<button class="range" aria-pressed={range} disabled={!spaced.size} title="Filter for desktop previews with pairwise similarity no higher than 0.85" onclick={()=>{range=!range;collection='';change()}}>{range?'✓ ':''}Visual range</button>
<small aria-live="polite">{results.length.toLocaleString('en-US')} results</small>
</div>
{#if range}<p class="explainer">Showing a selection with wider visual differences. <a href="/evidence.html">How we compared previews ↗</a></p>{/if}
<div class="grid">
{#each cards as card (card.id)}
<article><a href={host(card)+'/?scene='+card.id} target={card.volume<4?'_blank':undefined} rel="noopener" onclick={()=>{if(card.volume>3)select()}}>
<img loading="lazy" src={thumb(card)} alt={card.title} /><span class="runtime">{roman[card.volume]} {card.duration?' / '+stamp(card.duration):' ↗'}</span>
<div>{card.title}</div><small>{card.collection}　/　{card.id}</small></a>
<button aria-label={'Save '+card.title} aria-pressed={favorite.includes(card.id)} onclick={()=>save(card.id)}>{favorite.includes(card.id)?'★':'☆'}</button></article>
{:else}<p>{status||(ready?'No matches. Choose All to reset the filters.':'Opening the archive…')}</p>{/each}
</div>
<footer>{#if results.length}
<button disabled={!chunk} onclick={()=>flip(chunk-1)}>← Previous</button>
<select value={chunk} aria-label="Go to page" onchange={e=>flip(+e.currentTarget.value)}>{#each Array(Math.ceil(results.length/30)) as _,i (i)}<option value={i}>Page {i+1}</option>{/each}</select>
<button disabled={(chunk+1)*30>=results.length} onclick={()=>flip(chunk+1)}>Next →</button>
{/if}</footer>
</main>
{/if}
<style>
main{max-width:2200px;margin:auto;padding:0 4vw 5vw}
a,button,input,select{color:inherit;font:inherit;text-decoration:none;border:none;background:none;min-height:44px;min-width:44px;cursor:pointer}
a,button{display:inline-flex;justify-content:center;align-items:center}
input,select{border:1px solid #a6a49c;padding:0 12px;border-radius:4px;max-width:100%}
header,.intro,.tools,.filter,footer,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
header{border-bottom:1px solid;padding:10px 0;font-size:14px;gap:12px}
strong{display:flex;align-items:center;gap:7px;font-size:23px;letter-spacing:-1.1px}strong svg{color:#e5461b}header a{margin-left:auto}header>span{color:#615c54}.intro>div{line-height:1.6}.intro b{font-weight:500;font-size:21px}@media(max-width:500px){header>span{display:none}}
.intro{margin:clamp(26px,3.6vw,64px) 0;justify-content:space-between}
h1,h2{font:500 clamp(49px,7.5vw,140px)/.97 Beyond,sans-serif;margin:0;letter-spacing:-.07em}
em{font:italic 1.06em/.94 Fair,serif;color:#b13716}
p{line-height:1.5}small{color:#5c5b55;font:12px/1.55 ui-monospace,monospace}
.tools{gap:6px}.tools button{border:1px solid #b5b4aa;border-radius:40px;padding:0 14px;font-size:14px}
.tools button.active{background:#22241f;color:white;border-color:transparent}
.filter{padding:18px 0 24px}.filter input{width:min(100%,350px);cursor:text}.filter small{margin-left:auto}
.grid{display:grid;gap:32px 16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,315px),1fr))}
article{position:relative}.runtime{position:absolute;right:9px;top:9px;border-radius:3px;background:#101015c4;color:white;padding:3px 7px;font:11px/1.4 monospace}
.clock,.scrubber{display:flex;align-items:center;gap:12px;font:12px monospace}.clock input,.scrubber input{padding:0;accent-color:#ff734e}
.clock input{width:clamp(110px,19vw,340px)}.scrubber input{flex:1}
@media(max-width:760px){.clock{display:none}}article a{display:block}article small{display:block;padding-right:44px}article{min-width:0;overflow-wrap:anywhere}.filter select{width:min(250px,100%)}article a div{padding:12px 44px 0 0;font-size:21px;letter-spacing:-.045em}article button{position:absolute;right:0;bottom:8px;font-size:22px}
img{width:100%;aspect-ratio:1.706;display:block;object-fit:cover;background:#dddacf;border-radius:3px}
footer{justify-content:center;margin-top:44px}
.track{height:280dvh}.fixed{position:sticky;top:0;height:100dvh;overflow:clip}
nav{position:relative;height:56px;flex-wrap:nowrap;gap:0;background:#181817;color:#fffcf3;padding:0 2vw;font-size:22px}
nav button,nav a{padding:0}button:disabled{opacity:.45;cursor:default}
.name{flex:1;text-align:left;justify-content:start;font-size:clamp(14px,1.5vw,19px);min-width:0;line-height:1.08;overflow:hidden;max-height:52px;letter-spacing:-.02em}
.name span{opacity:.65;margin-left:7px}nav i{pointer-events:none;position:absolute;left:0;bottom:0;height:2px;background:coral;width:100%;transform-origin:left}
.stage,.sample{position:relative;height:calc(100dvh - 56px);overflow:clip}.sample{margin-top:56px}
dialog{width:min(490px,93vw);padding:32px;border:none;background:#faf8ef;color:#151615;transition:display .2s allow-discrete,opacity .2s,translate .2s,overlay .2s allow-discrete}
dialog::backdrop{background:#12121299}dialog[open]{opacity:1;translate:0}dialog a{margin-right:20px;text-decoration:underline}h2{clear:both;font-size:48px;margin:20px 0}.close{float:right}
@starting-style{dialog[open]{opacity:0;translate:0 16px}}
@media(min-width:768px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}nav{gap:10px}.tools button{font-size:14px;padding:0 12px}}
@media(min-width:1040px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1400px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(hover:hover) and (pointer:fine){a:hover,button:hover{color:#e9572c}article a:hover img{outline:3px solid #e9572c}}
@media(prefers-reduced-motion:reduce){dialog{transition:none}}
@media(max-width:760px){.tools{flex-wrap:nowrap;overflow:auto;padding-bottom:4px}.tools button{white-space:nowrap;flex:none}.filter select{width:calc(50% - 5px)}.filter input{width:100%}.intro>div{font-size:13px}.intro>div b{font-size:16px}}
.range{border:1px solid #99988e;padding:0 13px;font-size:14px;border-radius:4px}
.range[aria-pressed=true]{color:white;background:#23231f}
.explainer{font-size:14px;margin:0 0 16px}.explainer a{text-decoration:underline}
.filter input{width:min(100%,310px)}
@media(min-width:761px){.tools button{font-size:13px;padding:0 11px}}
@media(max-width:760px){.filter input{width:100%}}
.mobile{display:none}
@media(max-width:760px){
 .tools{overflow:visible}.tools .wide{display:none}.mobile{display:block;flex:1;min-width:0;border-radius:4px}
}
</style>
