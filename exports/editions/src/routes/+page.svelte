<script lang="ts">
 import {onMount} from 'svelte'
 type Card=[string,string,string,string,number,number,string,string]
 const first=['cinema','illustration','spatial','interactive']
 const second=['mechanics','theatre','geology','print']
 const third=['kitchen','athletics','charts','puzzles','textiles','couture','interiors','concert']
 const fresh=['rail', 'ocean', 'botany', 'orbit', 'metropolis', 'kites', 'aviary', 'regatta']
 const selections:Record<string,string[]>={first,second,third,new:fresh,previous:[...first,...second],archive:[...third,...first,...second],all:[...fresh,...third,...second,...first]}
 let batch=$state('new')
 const tabs=$derived(['all',...selections[shelf?'all':batch]])
 const label=(x:string)=>x==='all'?'All projects':x[0].toUpperCase()+x.slice(1)
 const path=(id:string)=>id.slice(1,3)+'/'+id
 const playing=(id:string)=>'/projects/'+path(id)+'.html'
 const stamp=(s:number)=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
 let items=$state.raw<Card[]>([]),term=$state(''),tab=$state('all'),chunk=$state(0),saved=$state<string[]>([]),shelf=$state(false),series=$state(''),warning=$state(''),ready=$state(false)
 let index=$state.raw<Record<string,[string,number,string,number]>>({})
 let selected=$state.raw<Card|null>(null),panel:HTMLDialogElement,about:HTMLDialogElement
 let lanes=$state(false),range=$state(false),opening=$state(false)
 let hover=$state(''),spot=$state(0)
 const per=24
 const pool=$derived(batch==='all'||shelf?items:items.filter(x=>selections[batch].includes(x[2])))
 const counts=$derived([pool.length,pool.reduce((n,x)=>n+x[5],0)])
 const sets=$derived([...new Set(pool.filter(x=>tab==='all'||x[2]===tab).map(x=>x[3]))].sort())
 const rows=$derived.by(()=>{
   const words=term.trim().toLowerCase().split(/\s+/).filter(Boolean)
   const keep=new Set(saved)
   return pool.filter(x=>(!range||index[x[0]]?.[1]<=.85)&&(!opening||index[x[0]]?.[3]<=.85)&&(!shelf||keep.has(x[0]))&&(tab==='all'||x[2]===tab)&&(!series||x[3]===series)&&(!words.length||words.every(q=>[x[0],x[1],x[2],x[3],x[6],x[7]].join(' ').toLowerCase().includes(q))))
 })
 const pages=$derived(Math.ceil(rows.length/per))
 const visible=$derived(rows.slice(chunk*per,chunk*per+per))
 function reset(){series='';term='';chunk=0;range=false;opening=false}
 function pick(t:string){tab=t;reset()}
 function choose(value:string){
  batch=value;shelf=false;pick('all')
  history.replaceState(history.state,'','/?batch='+value)
 }
 function marked(){shelf=!shelf;pick('all')}
 function flip(n:number){chunk=n;scrollTo(0,0)}
 function save(k:string){
   saved=saved.includes(k)?saved.filter(v=>v!==k):[...saved,k]
   try{localStorage.editionStars=JSON.stringify(saved)}catch{warning='Saved locally for this visit.'}
   if(chunk&&chunk*per>=rows.length)chunk--
 }
 function inspect(card:Card){selected=card;panel.showModal()}
 function preview(e:PointerEvent,k:string,n:number){
   if(e.pointerType!=='mouse'||!matchMedia('(hover: hover) and (pointer: fine)').matches)return
   const b=(e.currentTarget as HTMLElement).getBoundingClientRect()
   hover=k;spot=Math.max(0,Math.min(n-1,Math.floor(n*(e.clientX-b.x)/b.width)))
 }
 onMount(()=>{
   const query=new URLSearchParams(location.search)
   const kind=query.get('division')||'all'
   const chosen=query.get('batch')||''
   batch=Object.hasOwn(selections,chosen)?chosen:first.includes(kind)?'first':second.includes(kind)?'second':query.has('q')?'all':'new'
   if(kind!=='all'&&selections.all.includes(kind)&&!selections[batch].includes(kind))batch='all'
   if(tabs.includes(kind))tab=kind
   term=query.get('q')||''
   try{saved=JSON.parse(localStorage.editionStars||'[]')}catch{saved=[]}
   fetch('/index.json').then(r=>r.json()).then((data:Card[])=>{items=data;ready=true}).catch(()=>warning='Could not load the catalog. Refresh to retry.')
   fetch('/similar.json').then(r=>r.ok?r.json():{}).then(d=>{index=d;if(query.has("range")&&Object.keys(d).length)range=true;if(query.has("opening")&&Object.keys(d).length)opening=true}).catch(()=>{})
 })
</script>
<svelte:head><title>Folio • Motion editions</title><meta name="description" content="Explore 60,000 standalone animated projects. Browse by medium, inspect the sequence and save each as a single playable file."/></svelte:head>
{#snippet bookmark(on:boolean)}
 <svg width="19" height="20" viewBox="0 0 22 22" fill={on?'currentColor':'none'} stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h12v16l-6-4.4L5 19Z"/></svg>
{/snippet}
{#snippet download()}
 <svg width="18" height="18" viewBox="0 0 22 22" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M11 2v12m-5-5 5 5 5-5M3 14v5h16v-5"/></svg>
{/snippet}
<main>
 <header>
  <a href="/" class="logo" aria-label="Folio home"><svg width="37" height="36" viewBox="0 0 40 40" fill="#f14b25" aria-hidden="true">{#each Array(9) as _,i (i)}<rect width="8" height="19" rx="1" x="16" y="1" transform={'rotate('+(40*i)+' 20 20)'}/>{/each}</svg>FOLIO</a>
  <div class="side"><a class="downloads" href="/coverage.html">Coverage</a><a class="downloads" href="/downloads.html">Downloads</a><button onclick={()=>about.showModal()}>About</button><button class:current={shelf} aria-pressed={shelf} onclick={marked}>{@render bookmark(shelf)} Saved <span>{saved.length}</span></button></div>
 </header>
 <section class="hero"><h1>Motion <em>editions</em></h1>
  <div class="totals"><div><b>{ready?counts[0].toLocaleString('en-US'):'—'}</b> Projects</div><div><b>{ready?counts[1].toLocaleString('en-US'):'—'}</b> Scenes</div></div>
 </section>
 <section class="toolbar">
 <nav aria-label="Art direction">
 <select class="batch" aria-label="Collection" value={shelf?'all':batch} onchange={(e)=>choose(e.currentTarget.value)}>
 <option value="new">New 20,000</option><option value="all">All 60,000</option><option value="archive">First 40,000</option><option value="third">Middle 20,000</option><option value="previous">First 20,000</option><option value="first">First 10,000</option><option value="second">Second 10,000</option>
 </select>
 {#each tabs as t (t)}
  <button class:active={t===tab} aria-pressed={t===tab} onclick={()=>pick(t)}>{label(t)}</button>
 {/each}
 </nav>
 <label class="find"><svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" placeholder="Search projects" aria-label="Search projects" bind:value={term} oninput={()=>chunk=0}/></label>
 </section>
 <div class="modes">
 <select aria-label="Series" bind:value={series} onchange={()=>chunk=0}><option value="">All series</option>{#each sets as s (s)}<option>{s}</option>{/each}</select>
 {#if index[items[0]?.[0]]}<button class="range" aria-pressed={range} onclick={()=>{range=!range;chunk=0}}>Visual range</button><button class="range" aria-pressed={opening} title="Show only projects with opening similarity at most 0.85" onclick={()=>{opening=!opening;chunk=0}}>Distinct openings</button>{/if}
 <small aria-live="polite">{ready?rows.length.toLocaleString('en-US')+' results':'Loading…'}</small>
 <button aria-label="Grid view" title="Grid" aria-pressed={!lanes} onclick={()=>lanes=false}><svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M0 0h8v8H0zm12 0h8v8h-8zM0 12h8v8H0zm12 0h8v8h-8z"/></svg></button>
 <button aria-label="Filmstrip view" title="Filmstrips" aria-pressed={lanes} onclick={()=>lanes=true}><svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M0 2h20v3H0zm0 6h20v3H0zm0 6h20v3H0z"/></svg></button>
 </div>
 {#if warning}<p>{warning}</p>{/if}
 {#if ready&&!rows.length}
 <section class="empty"><h2>{shelf&&!saved.length?'Your saved projects will appear here.':'No matching projects'}</h2><button onclick={()=>choose('all')}>See all projects ↗</button></section>
 {/if}
 <section class="grid" class:lanes>
 {#each visible as card (card[0])}
 <article>
 <a class="art" href={playing(card[0])} target="_blank" rel="noopener" aria-label={'Play '+card[1]} onpointermove={e=>preview(e,card[0],card[5])} onpointerleave={()=>hover=''}>
 <img loading="lazy" src={'/'+(lanes?'strips':'covers')+'/'+path(card[0])+'.webp'} alt={card[1]}/>
 {#if !lanes&&hover===card[0]}
 <img class="strip" style:width={card[5]*100+'%'} style:left={-spot*100+'%'} src={'/strips/'+path(card[0])+'.webp'} alt=""/>
 <div class="slices">{#each Array(card[5]) as _,n (n)}<i class:hot={spot===n}></i>{/each}</div>
 {/if}
 <span class="time">▶　{stamp(card[4])}</span>
 </a>
 <div class="title">
 <button class="details" onclick={()=>inspect(card)}><strong>{card[1]}</strong><small>{label(card[2])}　·　{card[5]} scenes　↗</small></button>
 <button class="mark" aria-label={'Save '+card[0]} aria-pressed={saved.includes(card[0])} onclick={()=>save(card[0])}>{@render bookmark(saved.includes(card[0]))}</button>
 </div>
 </article>
 {/each}
 </section>
 {#if pages}
 <footer><button disabled={chunk===0} onclick={()=>flip(chunk-1)}>← Previous</button><label>Page <select aria-label="Page" value={chunk} onchange={e=>flip(+e.currentTarget.value)}>{#each Array(pages) as _,i (i)}<option value={i}>{i+1}</option>{/each}</select> / {pages}</label><button disabled={chunk+1>=pages} onclick={()=>flip(chunk+1)}>Next →</button></footer>
 {/if}
</main>
<dialog bind:this={panel}>
 <div class="row"><small>{selected?.[0]}　 /　 {selected?.[3]}</small><button onclick={()=>panel.close()}>Close ×</button></div>
 {#if selected}
 <h2>{selected[1]}</h2><p>{selected[6]}</p>
 <img src={'/strips/'+path(selected[0])+'.webp'} alt="All scenes in order"/>
 <p>{selected[5]} scenes　·　{stamp(selected[4])}　·　{selected[7]}</p>
 <div class="links"><a class="primary" target="_blank" rel="noopener" href={playing(selected[0])}>Play project ↗</a><a href={playing(selected[0])} download={selected[0]+'.html'}>{@render download()} Offline HTML</a><a href={'/projects/'+path(selected[0])+'.json'} download>JSON</a></div>
 {#if index[selected[0]]}
 <p class="match">Closest opening <button onclick={()=>selected=items.find(x=>x[0]===index[selected![0]][2])||null}>{index[selected[0]][2]} ↗</button>　{index[selected[0]][3].toFixed(3)} cosine</p>
 <p class="match">Closest sequence <button onclick={()=>selected=items.find(x=>x[0]===index[selected![0]][0])||null}>{index[selected[0]][0]} ↗</button>　{index[selected[0]][1].toFixed(3)} cosine</p>
 {/if}
 {/if}
</dialog>
<dialog bind:this={about}>
 <div class="row"><small>FOLIO　 /　 EDITIONS</small><button onclick={()=>about.close()}>Close ×</button></div>
 <h2>Inside the collection</h2>
 <p>Twenty-four drawing systems power these 60,000 projects. The gallery opens on the newest 20,000. Use the collection menu to explore every release. Each combines original procedural artwork with a sequence of four to six scenes. Related works share subjects, settings and motion patterns.</p>
 <p>Open a cover to play. Select the title for its filmstrip and an offline copy. The downloaded HTML contains the animation and controls in a single file. Saved projects stay in this browser.</p>
 <p>Visual range shows projects whose nearest sequence scores at most 0.85. Distinct openings applies the same threshold to the opening image. We compare six evenly spaced scene positions using DINOv2 Small. The score measures visual resemblance in stills. It cannot grade storytelling, motion or usability.</p>
 <div class="links"><a href="/transitions.html">Compare transitions ↗</a><a class="primary" href="/downloads.html">Downloads &amp; tests ↗</a><a href="/?batch=all">Browse all 60,000 ↗</a><a href="/coverage.html">Coverage ↗</a></div>
</dialog>
<style>
 @font-face{font-family:Body;src:url(/beyond.woff2);font-display:swap}
 @font-face{font-family:Fair;src:url(/fair-i.woff2);font-style:italic;font-display:swap}
 :global(*){box-sizing:border-box}
 :global(body){margin:0;--paper:oklch(97.9% .009 86);--line:#d5d2c8;--ink:#181816;--red:#c83c19;background:var(--paper);color:var(--ink);font:15px/1.35 Body,Arial,sans-serif}
 :global(body:has(dialog[open])){overflow:hidden}
 :global(:focus-visible){outline:3px solid #f85828;outline-offset:-3px}
 main{width:100%;max-width:1960px;margin:auto;min-height:100dvh;padding:0 clamp(15px,3.8vw,72px) 36px}
 a,button,select,input{font:inherit;color:inherit;border:none;background:none;min-height:44px;min-width:44px;padding:0}
 a,button,select{cursor:pointer}
 a,button{display:inline-flex;gap:7px;align-items:center;justify-content:center;text-decoration:none}
 svg{flex-shrink:0}
 header,.row,.side,.totals,.toolbar,nav,.title,.modes,footer,.links,.find,footer label,.hero{display:flex;align-items:center}
 header,.row,.hero,footer{justify-content:space-between}
 header{height:70px;border-bottom:1px solid var(--ink)}
 .logo{font:bold 23px Arial,sans-serif;letter-spacing:-.07em}
 .side{gap:15px;font-size:14px}
 .side span{background:#e7e5dc;font:12px monospace;border-radius:20px;min-width:22px;padding:4px}
 .current,.mark[aria-pressed=true],.match button{color:var(--red)}
 .hero{align-items:flex-start;gap:16px;flex-direction:column;padding:29px 0 21px}
 h1,h2,strong{font-weight:400;margin:0;line-height:1.04;letter-spacing:-.055em}
 h1{font-size:clamp(39px,12.45vw,78px)}
 em{font-family:Fair,Georgia,serif;letter-spacing:-.055em;color:var(--red)}
 .totals{gap:22px;font:12px ui-monospace,monospace;letter-spacing:-.03em}
 .totals div{display:flex;gap:7px;align-items:center}
 b{font:18px Body,Arial,sans-serif;letter-spacing:-.04em}
 .toolbar{align-items:stretch;flex-direction:column-reverse;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--line)}
 nav{flex-wrap:wrap;gap:5px}
 nav button,.find{border-radius:40px;border:1px solid var(--line);padding:0 13px;font-size:14px}
 .batch{width:128px;font-size:14px;color:var(--red);padding:0 5px;border-bottom:1px solid currentColor;margin-right:4px}
 .find{gap:10px}
 input{outline:none!important;flex:1;width:100%}
 .find:focus-within{border-color:#333}
 nav button.active,.primary{background:var(--ink);color:white;border-color:var(--ink)}
 .modes{padding:7px 0}
 select{max-width:100%;padding-right:3px}
 .modes select{width:min(23vw,148px);font-size:13px}
 .modes small{margin-left:auto;text-align:right;letter-spacing:-.04em}
 .modes button{color:#6c6b64}
 .modes button[aria-pressed=true]{color:var(--red)}
 .range{border-left:1px solid var(--line);margin-left:8px;padding:0 6px;font-size:12px}
 small{font:11px/1.45 ui-monospace,monospace;color:#55554e}
 .grid{display:grid;grid-template-columns:minmax(0,1fr);gap:26px 19px}
 .art{display:block;position:relative;overflow:clip;border-radius:4px;background:#e2ded3}
 img{display:block;width:100%;height:auto}
 .grid:not(.lanes) img{aspect-ratio:1.835;object-fit:cover}
 .strip{position:absolute;top:0;height:100%}
 .slices{position:absolute;bottom:9px;display:flex;left:10px;right:10px;gap:4px}
 i{height:3px;background:#ffffff66;flex:1}
 .hot{background:white}
 .time{position:absolute;right:9px;top:9px;color:#fff;font:11px/1.4 ui-monospace,monospace;letter-spacing:-.04em;background:#12120fd4;padding:3px 7px;border-radius:3px}
 .title{align-items:flex-start;padding-top:5px}
 .details{display:flex;align-items:flex-start;flex-direction:column;flex:1;gap:6px;text-align:left;padding-top:7px}
 strong{font-size:clamp(19px,1.42vw,28px);letter-spacing:-.032em;line-height:1.11;overflow-wrap:anywhere}
 .mark{margin-right:-9px}
 .lanes .time{display:none}
 .empty{padding:10vh 0}
 footer{margin-top:35px;padding:19px 0;border-top:1px solid var(--line);font-size:14px}
 footer label{gap:6px}
 footer select{border-bottom:1px solid var(--ink)}
 button[disabled]{opacity:.4;cursor:default}
 dialog{width:min(93vw,680px);background:var(--paper);color:var(--ink);border:none;padding:clamp(18px,3vw,40px);max-height:90dvh}
 dialog::backdrop{background:#141512aa;backdrop-filter:blur(9px)}
 h2{font-size:clamp(29px,4vw,54px);margin-top:10px}
 p{font-size:17px;line-height:1.4}
 .links{flex-wrap:wrap;gap:8px 18px}
 .links a{border-bottom:1px solid currentColor}
 .links .primary{padding:0 20px;border-radius:32px}
 .match{font-size:14px;margin:20px 0 0;border-top:1px solid var(--line);padding-top:10px}
 .downloads{display:none}
 @media(max-width:639px){
  .modes{flex-wrap:wrap}
  .modes select{width:36%}
  .modes .range{padding:0 4px;margin-left:4px}
  .modes small{margin-right:auto;margin-left:0;width:calc(100% - 100px);text-align:left}
  nav button{font-size:13px;padding:0 10px}
  .batch{width:106px;font-size:13px}
  .hero{padding-top:20px;padding-bottom:13px;gap:8px}
 }
 @media(min-width:640px){
  .downloads{display:inline-flex}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hero{flex-direction:row;align-items:center;padding:3vw 0}
  .totals{flex-direction:column;gap:6px;align-items:flex-start}
  h1{font-size:clamp(58px,8.45vw,138px)}
  .modes select{font-size:15px}
  small{font-size:12px}
  .modes small{margin-right:16px}
  .range{font-size:14px;padding:0 20px;margin-left:20px}
 }
 @media(min-width:960px){
  .grid{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:32px}
  header{height:79px}
  .logo{font-size:26px}
  .side{font-size:16px;gap:32px}
  .toolbar{flex-direction:row;justify-content:space-between;padding-bottom:20px}
  nav{gap:8px}
  nav button,.find{padding:0 clamp(12px,.94vw,18px);font-size:14px}
  .find{flex:none;width:clamp(210px,20vw,360px);align-self:center}
  .totals{flex-direction:row;gap:2.65vw;font-size:13px}
  .totals div{display:grid;gap:4px}
  b{font-size:clamp(32px,3vw,54px);line-height:1}
  .modes{padding:10px 0}
 }
 @media(min-width:1360px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
 .grid.lanes{grid-template-columns:minmax(0,1fr)}
 @media(min-width:1260px){.grid.lanes{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(hover:hover) and (pointer:fine){
   button:not(:disabled):not(.active):hover,.links a:not(.primary):hover{color:var(--red)}
   nav button:hover{border-color:var(--red)}
 }
</style>
