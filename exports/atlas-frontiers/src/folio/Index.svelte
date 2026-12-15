<script lang="ts">
 import { onMount } from 'svelte'
 import type { Card } from './types'
 let items=$state.raw<Card[]>([])
 const params=new URLSearchParams(location.search)
 const tabs=['Folio','All','Rushes','Arc','Frontiers','Original']
 const current=params.get('view')||'Folio'
 let view=$state(tabs.includes(current)? current : 'Folio')
 let q=$state(params.get('q')??''), group=$state(params.get('area')??'')
 let page=$state(Math.max(0,Number(params.get('p'))|0))
 let failure=$state(false)
 let batch=$derived(view==='All'?items:items.filter(s=>s.batch===view))
 let categories=$derived([...new Set(batch.map(s=>s.area))].sort())
 let rows=$derived(batch.filter(s=>(!group||s.area===group)&&[s.id,s.name,s.area,s.theme,s.batch].join(' ').toLowerCase().includes(q.toLowerCase().trim())))
 let pages=$derived(Math.max(1,Math.ceil(rows.length/40)))
 let offset=$derived(Math.min(page,pages-1)*40)
 onMount(()=>{
  const stop=new AbortController()
  fetch('/catalog.json',{signal:stop.signal}).then(r=>r.json()).then(data=>{items=data;if(!categories.includes(group))group=''}).catch(()=>{failure=true})
  return ()=>stop.abort()
 })
 function change(p=0){
  page=p
  history.replaceState(null,'','/?'+new URLSearchParams({view,q,area:group,p:String(p)}))
 }
 function choose(v:string){view=v;group='';q='';change()}
 function note(){try{sessionStorage.setItem('folio:return',location.href)}catch{}}
 function jump(n:number){change(n);document.querySelector('#browse')?.scrollIntoView()}
</script>
<main class="library" id="top">
 <header><a class="logo" href="/"><i aria-hidden="true"></i>Motion Atlas</a><span class="mono">Website collection &nbsp; / &nbsp; 06</span><a href="/results.html">Results ↗</a></header>
 <section class="mast">
  <h1>Folio<span>.</span></h1>
  <p>The complete index<br/><b>4,000 websites</b></p>
 </section>
 <div id="browse">
 <nav aria-label="Website collection">
  {#each tabs as tab (tab)}
   <button aria-pressed={view===tab} onclick={()=>choose(tab)}>{tab==='Folio'?'New 400':tab==='All'?'All 4,000':tab}</button>
  {/each}
 </nav>
 <div class="search"><select aria-label="Category" value={group} onchange={e=>{group=e.currentTarget.value;change()}}><option value="">All categories</option>{#each categories as key (key)}<option value={key}>{key}</option>{/each}</select>
 <input type="search" aria-label="Search websites" value={q} placeholder="Title, theme or ID" oninput={e=>{q=e.currentTarget.value;change()}}/>
 </div></div>
 <div class="pager"><span class="mono" role="status">{items.length?rows.length.toLocaleString('en-US')+' sites   /   '+(offset/40+1)+' of '+pages:failure?'Index unavailable':'Loading…'}</span>
 <div><button aria-label="Previous page" disabled={offset===0} onclick={()=>jump(offset/40-1)}>←</button>
 <button aria-label="Next page" disabled={offset/40+1>=pages} onclick={()=>jump(offset/40+1)}>→</button></div>
 </div>
 {#if items.length&&!rows.length}<button onclick={()=>choose(view)}>Clear filters</button>{/if}
 <div class="tiles">
 {#each rows.slice(offset,offset+40) as s,i (s.id)}
 <a class="card" data-id={s.id} href={s.url} onclick={note}>
  <div><img src={s.img} alt="" width="640" height="400" loading={i<8?'eager':'lazy'} /><i aria-hidden="true">↗</i></div>
  <div><b>{s.name}</b><span class="mono">{s.id}</span></div>
  <p>{s.theme} · {s.area}</p>
 </a>
 {/each}
 </div>
 <footer><a href="#top">Back to top ↑</a><a href="/catalog.json" download>Index ↓</a><button disabled={offset/40+1>=pages} onclick={()=>jump(offset/40+1)}>Next →</button></footer>
</main>
