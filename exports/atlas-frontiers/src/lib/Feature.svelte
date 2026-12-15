<script lang="ts">
 import {sites,areas,type Site} from './catalog'
 import {url,photo,index} from './site'
 import Race from './Race.svelte'
 import Space from './Space.svelte'
 import Cinema from './Cinema.svelte'
 import Shop from './Shop.svelte'
 import Type from './Type.svelte'
 import Garden from './Garden.svelte'
 import Rooms from './Rooms.svelte'
 import Survey from './Survey.svelte'
 import Press from './Press.svelte'
 import Audio from './Audio.svelte'
 import Geometry from './expansion/Geometry.svelte'
 import Flight from './expansion/Flight.svelte'
 import Athlete from './expansion/Athlete.svelte'
 import Physics from './expansion/Physics.svelte'
 import Rig from './expansion/Rig.svelte'
 import Document from './expansion/Document.svelte'
 import Portal from './expansion/Portal.svelte'
 import Editorial from './expansion/Editorial.svelte'
 import Shopfront from './expansion/Shopfront.svelte'
 import palette from './expansion/palette.json'
 import './features.css'
 let {s,story}:{s:Site;story:boolean}=$props()
 const scenes=[Race,Space,Cinema,Shop,Type,Garden,Rooms,Audio,Survey,Press,Geometry,Flight,Athlete,Physics,Rig,Document,Geometry,Portal,Editorial,Shopfront]
 let Hero=$derived(scenes[s.area])
 let next=$derived(sites[s.seed-s.variant+(s.variant+1)%10])
 let film=$state<HTMLVideoElement>()
 let stopped=$state(true),silent=$state(true),elapsed=$state(0)
 function toggleFilm(){
 if(!film)return
 if(film.paused)void film.play().catch(()=>{if(film)film.controls=true})
 else film.pause()
 }
 let selected=$state(2)
 let active=$state(0)
 let current=$derived(sites[s.seed-s.variant+(s.variant+active)%10])
</script>
<div class={'feature style'+s.style+' area'+s.area} style:--cap={Math.min(1,5/s.name.length)} style:--spin={s.seed*17+'deg'}>
 {#if story}
 <article>
 <a data-back href={url(s)}>← Return to {s.name}</a>
 <div class="article">
 <img alt={s.alt} src={photo(s)}/>
 <div>
 <div class="micro">{s.direction} &nbsp; / &nbsp; {s.number}</div>
 <h1>{s.name}</h1>
 {#if s.area>=10}
 <div class="pigments">{#each palette[s.seed-600] as tone,n (n)}<button aria-label={'Inspect colour '+tone} aria-pressed={selected===n} onclick={()=>selected=n} style:background={tone}></button>{/each}</div>
 <div class="micro strip"><span>Photographic palette</span><output aria-live="polite">{palette[s.seed-600][selected]}</output></div>
 <h2>{s.alt}</h2>
 {:else}<h2>{s.intro}</h2>{/if}
 <p>{s.story}</p>
 <a class="outline" href={url(next)}>Next &nbsp; · &nbsp; {next.name} ↗</a>
 </div>
 </div>
 </article>
 {:else}
 <Hero {s}/>
 <section class="reel">
 <div class="micro strip"><span>02 &nbsp;/&nbsp; {s.direction}</span><span>Motion study</span></div>
 <h2>{s.area>=10?s.name+' / '+s.direction:s.intro}</h2>
 <video bind:this={film} onpause={()=>stopped=true} onplay={()=>stopped=false} ontimeupdate={()=>elapsed=film?.currentTime??0} data-film muted playsinline loop preload="metadata" aria-label={s.name+' motion study'}>
 {#if s.area>=10}<source media="(orientation:portrait)" src={s.film.replace('.webm','-tall.webm')} type="video/webm"/>{/if}
 <source src={s.film} type="video/webm"/></video>
 {#if s.area>=10}
 <div class="filmbar">
 <button aria-pressed={!stopped} onclick={toggleFilm}>{stopped?'▶ Play':'Ⅱ Pause'}</button>
 <input type="range" min="0" max="12" step=".01" aria-label="Film position" value={elapsed} oninput={e=>{if(film)film.currentTime=e.currentTarget.valueAsNumber}}/>
 <button aria-pressed={!silent} onclick={()=>{silent=!silent;if(film)film.muted=silent}}>Sound {silent?'off':'on'}</button>
 </div>
 {/if}
 <div class="strip"><a data-story href={url(s,true)}>Read the notes ↗</a><span class="micro">{s.area>=10?'12 seconds · Original score':'04 seconds · Loop'}</span></div>
 </section>
 <section class="roll">
 <div class="strip">
 <div class="micro">03 &nbsp;/&nbsp; Contact sheet</div>
 <div class="row"><button aria-label="Previous frame" onclick={()=>active=(active+9)%10}>←</button><span class="micro">{current.number} / 10</span><button aria-label="Next frame" onclick={()=>active=(active+1)%10}>→</button></div>
 </div>
 {#key active}<a class="print" href={url(current,true)}><img loading="lazy" src={photo(current)} alt={current.alt}/></a>{/key}
 <div class="strip"><a href={url(current)}>{current.name} ↗</a><a href={index(s.area)}>All {areas[s.area].toLowerCase()} →</a></div>
 </section>
 {/if}
</div>
