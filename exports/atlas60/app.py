from pathlib import Path
s=Path('../volume3/src/routes/+page.svelte').read_text()
def span(a,b,t):
 global s
 s=s[:s.index(a)]+t+s[s.index(b,s.index(a)):]
span('type Entry','let time=',"""type Entry={id:string;title:string;collection:string;group:string;category:string;duration:number;tags:string[];volume:number;img?:string;search:string}
const labels:Record<string,string>={fluid:'Fluid dynamics',transport:'Path tracing',compute:'GPU compute',splats:'Gaussian splats',rig:'Facial rigs',fracture:'Fracture',flock:'Collective motion',volume:'Atmospheres',material:'Materials',engines:'Experimental 3D',fashion:'Fashion',auto:'Automotive',architecture:'Architecture',product:'Product',type:'Typography',titles:'Film titles',surreal:'Illusions',character:'Character',museum:'Installations',story:'Story branches',scroll:'Scroll cinema',morph:'Morphing',spatial:'Spatial navigation',enterprise:'Workspaces',audio:'Sound',gestures:'Gestures',data:'Visualization',navigation:'Navigation',adaptive:'Adaptive layouts',fusion:'Crossovers'}
const roman=['All','I','II','III','IV','V','VI']
const series=['All volumes','Origins','Motion studies','Moving archive','Frontier engineering','Cinematic art direction','Interaction & experience']
const file=(id:string)=>'/scores/'+id.slice(1,3)+'/'+id+'.json'
const host=(x:Entry)=>x.volume<=3?'http://127.0.0.1:'+(4319+x.volume):''
const thumb=(x:Entry)=>x.img?host(x)+'/'+x.img:'/thumb/'+x.id.slice(1,3)+'/'+x.id+'.webp'
const stamp=(n:number)=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
let volume=$state(0)
function sortArchive(current:Entry[],prior:Entry[]){
 const blocks=series.map(()=>[] as Entry[])
 for(const r of [...current,...prior]){
   r.search=[r.id,r.title,r.collection,labels[r.category],r.category,...r.tags].join(' ').toLowerCase()
   blocks[r.volume].push(r)
 }
 const out:Entry[]=[]
 for(let i=0;i<10000;i++){
   const j=i%10*1000+Math.floor(i/10)*137%1000
   for(const k of [4,5,6,1,2,3])out.push(blocks[k][k>3?j:i])
 }
 return out
}
""")
span("let edit=", "let group=", "")
span("const results=","let scrollPosition", """const subject=$derived(records.filter(r=>(!volume||volume===r.volume)&&(!group||r.category===group)))
const results=$derived.by(()=>{
 const words=query.toLowerCase().trim().split(/\\s+/),stars=new Set(favorite)
 return subject.filter(r=>(!collection||r.collection===collection)&&(!shelf||stars.has(r.id))&&words.every(w=>r.search.includes(w)))
})
const sets=$derived([...new Set(subject.map(r=>r.collection))].sort())
function pick(v:number){volume=v;group=collection=query='';shelf=false;change()}
""")
s=s.replace('chunk*40','chunk*30').replace('chunk*30+40','chunk*30+30').replace('queue=results.map(r=>r.id)','queue=results.filter(r=>r.volume>3).map(r=>r.id)').replace('immersiveShelf','atlasSixtyShelf')
span(" edit=page.",' return ()=>{cancelAnimationFrame',""" const v=Number(page.url.searchParams.get('volume'))
 volume=Number.isInteger(v)&&v>=1&&v<=6?v:0
 group=page.url.searchParams.get('category')||''
 if(!Object.hasOwn(labels,group))group=''
 favorite=JSON.parse(localStorage.atlasSixtyShelf||'[]')
 Promise.all(['current','prior'].map(n=>fetch('/'+n+'.json').then(r=>r.json()))).then(([a,b])=>{
 records=sortArchive(a,b);queue=records.filter(r=>r.volume>3).map(r=>r.id);ready=true
 }).catch(()=>status='Could not load the library. Refresh to retry.')
""")
s=s.replace('/^V(2\\d{4}|30000)$/','/^A([345]\\d{4}|60000)$/').replace('The moving archive','Atlas of motion').replace('VOLUME III','ATLAS').replace("target-progress)*a","target-progress)*a")
s=s.replace('if(!key){if(scrollPosition)','if(!key){if(scrollPosition)').replace('score.collection} /','score.collection} /')
s=s.replace('<a href="/" title="Library"','<a href="/" title="Library"').replace(' <button aria-label="Save scene"', ' <button aria-label="Save scene"')
span(' <header>' if ' <header>' in s else '<header>', '<style>',"""<header><strong><svg viewBox="0 0 36 36" width="34" aria-hidden="true">{#each Array(12) as _,i (i)}<ellipse cx="18" cy="9" rx="2.25" ry="8.7" fill="currentColor" transform={'rotate('+30*i+' 18 18)'}/>{/each}</svg> FOLIO</strong><span>Motion library</span><a href="/evidence.html">Audit &amp; downloads ↗</a></header>
<section class="intro"><h1>Atlas of <em>motion</em></h1><div><b>{volume?roman[volume]+'  /  '+series[volume]:'Six volumes'}</b><br/>{volume?'10,000':'60,000'} scenes　·　{sets.length.toLocaleString('en-US')} collections</div></section>
<div class="tools">
{#each series as name,i (i)}<button class:active={volume===i&&!shelf} aria-pressed={volume===i&&!shelf} onclick={()=>pick(i)}>{i?roman[i]+'　'+name:'All'}</button>{/each}
<button class:active={shelf} aria-label="Favorites" aria-pressed={shelf} onclick={()=>{shelf=!shelf;change()}}>★ {favorite.length}</button>
</div>
<div class="filter">
<input type="search" aria-label="Search" placeholder="Title, technique, library or ID" bind:value={query} oninput={change}/>
{#if !volume||volume>3}<select aria-label="Discipline" bind:value={group} onchange={()=>{collection='';change()}}>
<option value="">New disciplines</option>
{#each Object.entries(labels) as [key,name],i (key)}
{#if !volume||volume===4+Math.floor(i/10)}<option value={key}>{name}</option>{/if}
{/each}</select>{/if}
<select aria-label="Collection" bind:value={collection} onchange={change}><option value="">All collections</option>{#each sets as name (name)}<option>{name}</option>{/each}</select>
<small aria-live="polite">{results.length.toLocaleString('en-US')} results</small>
</div>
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
""")
s=s.replace('strong{margin-right:auto;font-size:19px;letter-spacing:-1px}', 'strong{display:flex;align-items:center;gap:7px;font-size:23px;letter-spacing:-1.1px}strong svg{color:#e5461b}header a{margin-left:auto}header>span{color:#615c54}.intro>div{line-height:1.6}.intro b{font-weight:500;font-size:21px}@media(max-width:500px){header>span{display:none}}')
s=s.replace('grid-template-columns:repeat(4,minmax(0,1fr))','grid-template-columns:repeat(4,minmax(0,1fr))').replace('article a{display:block}', 'article a{display:block}article small{display:block;padding-right:44px}article{min-width:0;overflow-wrap:anywhere}.filter select{width:min(250px,100%)}')
s=s.replace('font:500 clamp(49px,7vw,140px)','font:500 clamp(49px,7.5vw,140px)').replace('font-size:14px;padding:0 13px','font-size:14px;padding:0 12px')
s=s.replace('</style>',"""@media(max-width:760px){.tools{flex-wrap:nowrap;overflow:auto;padding-bottom:4px}.tools button{white-space:nowrap;flex:none}.filter select{width:calc(50% - 5px)}.filter input{width:100%}.intro>div{font-size:13px}.intro>div b{font-size:16px}}
</style>""")
Path('src/routes/+page.svelte').write_text(s)

