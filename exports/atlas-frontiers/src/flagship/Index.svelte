<script lang="ts">
import {onMount} from 'svelte'
import type {Entry} from './art'
let items=$state<Entry[]>([]),report=$state<Record<string,string>>({}),err=$state(false)
const params=new URLSearchParams(location.hash.slice(1)||location.search)
let industry=$state(params.get('industry')||''),wave=$state(params.get('wave')||''),length=$state(params.get('sections')||''),style=$state(params.get('art')||''),q=$state(params.get('q')||''),pg=$state(Number(params.get('p'))||1)
const take=24
let matches=$derived(items.filter(s=>(!industry||s.industry===industry)&&(!wave||s.wave===+wave)&&(!length||s.length===+length)&&(!style||s.style===style)&&[s.name,s.task,s.industry,s.style,s.id].join(' ').toLowerCase().includes(q.trim().toLowerCase())))
let pages=$derived(Math.max(1,Math.ceil(matches.length/take)))
let page=$derived(Math.min(pages,Math.max(1,Math.trunc(pg))))
function update(n=1,move=false){
 pg=n
 const p=new URLSearchParams()
 for(const [key,v] of Object.entries({industry,wave,sections:length,art:style,q,p:String(pg)}))if(v)p.set(key,v)
 location.replace('/#'+p)
 if(move)window.scrollTo({top:0,behavior:'instant'})
}
function clear(){industry=wave=length=style=q='';update()}
onMount(()=>{
 fetch('/catalog.json').then(r=>r.json()).then(d=>{items=d}).catch(()=>{err=true})
 fetch('/review.json').then(r=>r.ok?r.json():{}).then(d=>{report=d}).catch(()=>{})
})
</script>
<main class="library">
<header class="mast"><a class="logo" href="/"><b class="stamp"></b>Motion Atlas</a><span class="micro">Independent web studies　 /　 Vol. 07</span><a class="under" href="/comparison/">Scroll comparison ↗</a></header>
<div class="opener"><h1>Longform<span>.</span></h1><div><p>420 interactive websites across 21 industries. Open a site and scroll to draw its story, then rewind the film by scrolling back.</p><a class="under" href="/Flagships-420.xlsx" download>Creative plan ↓</a> <a class="under" href="/results.html">Checks ↗</a> <a class="under" href="/longform.zip" download>Full ZIP ↓</a></div></div>
<div class="filters">
<label><span>Search</span><input type="search" placeholder="Title, ID or activity" bind:value={q} oninput={()=>queueMicrotask(()=>update())}/></label>
<label><span>Industry</span><select bind:value={industry} onchange={()=>queueMicrotask(()=>update())}><option value="">All industries</option>{#each [...new Set(items.map(d=>d.industry))].sort() as x (x)}<option>{x}</option>{/each}</select></label>
<label><span>Art direction</span><select bind:value={style} onchange={()=>queueMicrotask(()=>update())}><option value="">All directions</option>{#each [...new Set(items.map(d=>d.style))].sort() as x (x)}<option>{x}</option>{/each}</select></label>
<label><span>Length</span><select bind:value={length} onchange={()=>queueMicrotask(()=>update())}><option value="">Any length</option>{#each [5,6,7,8] as n (n)}<option value={String(n)}>{n} sections</option>{/each}</select></label>
<label><span>Wave</span><select bind:value={wave} onchange={()=>queueMicrotask(()=>update())}><option value="">All waves</option>{#each [1,2,3,4] as n (n)}<option value={String(n)}>Wave {n}</option>{/each}</select></label>
</div>
<div class="summary"><span aria-live="polite">{matches.length} websites</span><button onclick={clear}>Reset filters ×</button></div>
{#if err}<p>Catalog unavailable. <a href="/">Retry</a></p>{:else if items.length&&!matches.length}<div class="empty">No matches. <button onclick={clear}>Show all 420 →</button></div>{/if}
<div class="shelf">{#each matches.slice((page-1)*take,page*take) as s (s.id)}
<article>
<a href={s.url} onclick={()=>{try{sessionStorage.setItem('shelf',location.hash||location.search)}catch{ /* storage optional */ }}}>
<div class="cover"><img alt="" src={'/previews/'+s.id+'.jpg'} loading={s.i<4?'eager':'lazy'} onerror={e=>{if(!e.currentTarget.src.includes('/media/'))e.currentTarget.src=s.images[0].path}}/>{#if report[s.id]==='Scroll checked'}<img class="scrub-cover" src={'/scrubs/'+s.id+'.jpg'} alt="" loading="lazy"/>{/if}<span>↗</span></div>
<div class="caption"><h2>{s.name}</h2><small>{s.id}</small></div>
<div class="sub">{s.industry} · {s.length} sections</div></a>
<div class="links"><a href={'/pages/'+s.id+'.jpg'}>Full page ↗</a><span>{report[s.id]||'Review pending'}</span></div>
</article>
{/each}</div>
<footer class="pagination"><button disabled={page<=1} onclick={()=>update(page-1,true)}>← Previous</button><select aria-label="Page" value={page} onchange={e=>update(+e.currentTarget.value,true)}>{#each Array(pages) as _,i (i)}<option value={i+1}>{i+1} / {pages}</option>{/each}</select><button disabled={page>=pages} onclick={()=>update(page+1,true)}>Next →</button></footer>
</main>
