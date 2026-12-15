<script lang="ts">
 import {sites,groups} from './catalog'
 import {url} from './site'
 import {page} from '$app/state'
 import {goto} from '$app/navigation'
 import {departments,roster} from './encore/sites'
 let {group}:{group:string}=$props()
 const labels=groups.map(g=>sites.find(s=>s.group===g)!)
 const shelves=[...departments,'Originals']
 const ordered=Array.from({length:10},(_,variant)=>sites.filter(s=>s.variant===variant).sort((a,b)=>(a.series??100)-(b.series??100))).flat()
 let term=$state('')
 let label=$derived(labels.find(s=>s.group===group))
 let requested=$derived(page.url.searchParams.get('shelf')??'')
 let shelf=$derived(label?(label.collection??'Originals'):shelves.includes(requested)?requested:'')
 let visible=$derived(ordered.filter(s=>(label?s.group===group:!shelf||(s.collection??'Originals')===shelf)&&[s.name,s.title,s.direction,s.credit,s.collection,s.slug].join(' ').toLowerCase().includes(term.trim().toLowerCase())))
 let options=$derived(labels.filter(s=>!shelf||(s.collection??'Originals')===shelf))
 let selected=$derived(label?.group??'')
 function choose(value:string){term='';void goto(value?'/?group='+value:shelf?'/?shelf='+encodeURIComponent(shelf):'/')}
</script>
<main id="top">
 <header>
 <a href="/" aria-label="Motion Atlas index"><svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
 {#each Array(9) as _,i (i)}<path d="M20 0V40" transform={'rotate('+i*20+' 20 20)'} stroke="#f43b15" stroke-width="3.6"/>{/each}
 </svg> MA / 02</a>
 <div><a href="/proof.html" data-sveltekit-reload>Test results ↗</a><a href="/atlas.zip" download>Download ↓</a></div>
 </header>
 <div class="headline">
 <h1>Motion <em>Atlas</em></h1>
 <p>1,000 websites<br/>100 collections<br/>7 motion techniques</p>
 </div>
 <nav aria-label="Browse by theme">
 <a href="/" onclick={()=>term=''} aria-current={!shelf?'page':undefined}>All</a>
 {#each shelves as item (item)}
 <a href={'/?shelf='+encodeURIComponent(item)} onclick={()=>term=''} aria-current={shelf===item?'page':undefined}>{item}</a>
 {/each}
 </nav>
 <div class="bar">
 <input type="search" aria-label="Search sites" placeholder="Search sites" bind:value={term}/>
 <select aria-label="Choose collection" value={selected} onchange={(e)=>choose(e.currentTarget.value)}>
 <option value="">Collections ({options.length})</option>
 {#each options as item (item.group)}
 <option value={item.group}>{item.direction}</option>
 {/each}
 </select>
 <a class="edit" href={'/?studio='+(roster[selected]?selected:'pulse')}>Edit musician profiles ↗</a>
 </div>
 <div class="total"><span>{label?.direction??(shelf||'Full index')} &nbsp; ({visible.length})</span><span>Choose a site ↘</span></div>
 {#if !visible.length}<button onclick={()=>term=''}>No matches · Clear search</button>{/if}
 <div class="grid">
 {#each visible as item,pos (item.slug)}
 <a href={url(item)} data-site={item.slug}>
 <figure><img src={'/covers/'+item.slug+'.jpg'} loading={pos>8?'lazy':'eager'} alt={item.alt}/></figure>
 <div class="caption"><h2>{item.name}</h2><small>{item.credit && roster[item.group]?item.credit:item.direction} / {String(item.variant+1).padStart(2,'0')}</small></div>
 </a>
 {/each}
 </div>
 <footer><a href="#top">Back to top ↑</a><a href="/sources.html" data-sveltekit-reload>Media credits ↗</a></footer>
</main>
<style>
main{padding:0 4vw 48px;min-height:100dvh}
header,header div,header a,.headline,.caption,.total,footer{display:flex;justify-content:space-between;align-items:center}
header{border-bottom:1px solid;height:80px;font-weight:600;font-size:clamp(12px,1.2vw,20px)}
header div{gap:3vw}
header a,footer a{gap:8px;min-height:44px}
.headline{padding:5vw 0 4vw}
h1{font-size:17.4vw;line-height:1;letter-spacing:-.082em;font-weight:650}
em{font:italic 400 1.07em/.8 Instrument;letter-spacing:-.06em}
.headline p{display:none}
nav{display:flex;gap:5px;flex-wrap:wrap}
nav a{display:grid;place-content:center;min-width:48px;min-height:44px;padding:0 clamp(12px,1.2vw,26px);border:1px solid #19181550;border-radius:40px;font-size:clamp(13px,1.1vw,19px);font-weight:500;transition:background .25s,color .25s}
nav a[aria-current]{background:#191815;color:white}
.total,.headline p,small{font:500 clamp(10px,.85vw,16px)/1.45 Mono;text-transform:uppercase}
.total{margin:20px 0 16px;border-top:1px solid;padding-top:14px}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:36px 1.65vw}
figure{aspect-ratio:1.6;background:#e9e6df;overflow:hidden}
img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.caption{padding-top:14px;gap:10px}
h2{font-size:clamp(19px,1.6vw,36px);letter-spacing:-.035em;font-weight:600}
small{text-align:right;max-width:46%}
footer{margin-top:64px;border-top:1px solid}
footer a{display:grid;align-items:center}
@media(min-width:680px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.headline p{display:block}h1{font-size:14vw}}
@media(min-width:1150px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.headline p{font-size:1.2vw}}
@media(hover:hover) and (pointer:fine){a:hover img{transform:scale(1.045)}nav a:hover{background:#f43b15;color:white;border-color:#f43b15}header a:hover,footer a:hover{color:#bc2900}}

.bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:20px}
.bar input,.bar select,.edit,button{font:500 clamp(14px,1.1vw,18px) Archivo;min-height:48px;border:1px solid #1b191849;border-radius:4px;display:flex;align-items:center;background:transparent;padding:0 14px;color:#181716}
.bar input{width:min(100%,322px);flex:1 0 164px;min-width:0}
.bar select{flex:1 0 168px;max-width:100%;min-width:0;padding-right:26px}
.edit{background:#1c1b18;color:#fff;justify-content:center;flex:1 0 180px}
.grid>a{content-visibility:auto;contain-intrinsic-size:auto 330px}
@media(min-width:768px){.bar select{max-width:300px}.edit{flex:0 0 auto;margin-left:auto}.bar input{max-width:340px}}
@media(hover:hover) and (pointer:fine){.edit:hover{background:#a72e13}}
</style>
