<script lang="ts">
 import {onNavigate} from '$app/navigation'
 import {page} from '$app/state'
 import {onMount} from 'svelte'
 import {sites,areas,groups} from '../lib/catalog'
 import {url,index} from '../lib/site'
 import {present,glyph,reduced} from '../lib/motion'
 import Feature from '../lib/Feature.svelte'
 import Gallery from '../lib/Gallery.svelte'
 import './base.css'
 let site=$derived(sites.find(s=>s.slug===page.url.searchParams.get('site')))
 let story=$derived(page.url.searchParams.get('page')==='story')
 let next=$derived(sites[(sites.findIndex(s=>s.slug===site?.slug)+1)%sites.length])
 let open=$state(false)
 let menu=$state<HTMLButtonElement>()
 let icon:Awaited<ReturnType<typeof glyph>>|undefined
 let transition:ViewTransition|undefined
 function toggle(show:boolean){
 open=show
 icon?.set(show)
 menu?.focus({preventScroll:true})
 }
 function mark(node:HTMLCanvasElement){
 let alive=true
 glyph(node,groups.indexOf(site!.group)).then(result=>{
 if(!alive){result.destroy();return}
 icon=result
 if(open)icon.set(true)
 }).catch(()=>{node.dataset.rive='fallback'})
 return ()=>{alive=false;icon?.destroy();icon=undefined}
 }
 function project(node:HTMLElement){return present(node,site!)}
 function keyboard(e:KeyboardEvent){
 if(!open)return
 if(e.key==='Escape')toggle(false)
 if(e.key==='Tab'){
 const items=[...document.querySelectorAll<HTMLElement>('.switcher button,.switcher a')]
 if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1)?.focus()}
 else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus()}
 }
 }
 onMount(()=>{document.documentElement.dataset.active='true'})
 onNavigate(nav=>{
 if(nav.willUnload)return
 if(open)toggle(false)
 transition?.skipTransition()
 if(reduced()||nav.to?.url.hash)return
 if(!document.startViewTransition){
 nav.complete.then(()=>document.body.animate([{opacity:.15,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:780,easing:'ease-out'}))
 return
 }
 const selected=site??sites.find(s=>s.slug===nav.to?.url.searchParams.get('site'))
 const mode=selected&&selected.area>=10?(selected.seed%5)+1:0
 document.documentElement.dataset.cut=String(mode)
 return new Promise<void>(resolve=>{
 const vt=document.startViewTransition(async()=>{resolve();await nav.complete})
 transition=vt
 void vt.ready.catch(()=>resolve())
 })
 })
</script>
<svelte:window onkeydown={keyboard}/>
<svelte:head><title>{site?site.name+' — '+site.direction:'Motion Atlas / Arc'}</title></svelte:head>
{#if site}
 {#key site.slug}
 <div class="switcher" class:open style:--accent={site.accent}>
 <button type="button" bind:this={menu} aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onclick={()=>toggle(!open)}>
 <canvas width="64" height="64" aria-hidden="true" {@attach mark}></canvas>
 <span aria-hidden="true">{open?'×':'☰'}</span>
 </button>
 {#if open}
 <nav aria-label="Edition menu">
 <small>{site.direction} &nbsp; / &nbsp; {String(site.variant+1).padStart(2,'0')}</small>
 <a href={url(site,!story)}>{story?'Home':'Read the story'} <span>↗</span></a>
 <a href={url(next)}>Next site <span>→</span></a>
 <a href={index(site.area)}>{areas[site.area]} <span>{site.area>=10?100:60}</span></a>
 <a href="/">Arc <span>1,000</span></a>
 <a href="/?area=new">Frontiers <span>600</span></a>
 <a href="/?area=all">Full index <span>2,600</span></a>
 </nav>
 {/if}
 </div>
 {#key story}
 <main class="project" data-group={site.group} data-slug={site.slug} style:--light={site.light} style:--dark={site.dark} style:--accent={site.accent} inert={open} {@attach project}>
 <Feature s={site} {story}/>
 <div class="progress" aria-hidden="true"></div>
 </main>
 {/key}
 {/key}
{:else}
 <Gallery/>
{/if}