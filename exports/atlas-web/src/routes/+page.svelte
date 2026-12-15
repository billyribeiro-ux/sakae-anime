<script lang="ts">
 import {onNavigate} from '$app/navigation'
 import {page} from '$app/state'
 import {onMount} from 'svelte'
 import {sites,groups,team} from '../lib/catalog'
 import {url} from '../lib/site'
 import {present,glyph,reduced} from '../lib/motion'
 import Field from '../lib/field/Page.svelte'
 import Culture from '../lib/culture/Page.svelte'
 import ObjectPage from '../lib/object/Page.svelte'
 import Racing from '../lib/racing/Page.svelte'
 import Studio from '../lib/encore/Studio.svelte'
 import {roster} from '../lib/encore/sites'
 import Encore from "../lib/encore/Page.svelte"
 import Gallery from '../lib/Gallery.svelte'
 import './base.css'
 const layouts={field:Field,culture:Culture,object:ObjectPage,racing:Racing,encore:Encore}
 let site=$derived(sites.find(s=>s.slug===page.url.searchParams.get('site')))
 let musician=$derived(page.url.searchParams.get('studio')??'')
 let Layout=$derived(site?layouts[team(site.group)]:Racing)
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
 return new Promise<void>(resolve=>{
 const vt=document.startViewTransition(async()=>{resolve();await nav.complete})
 transition=vt
 void vt.ready.catch(()=>resolve())
 })
 })
</script>
<svelte:window onkeydown={keyboard}/>
<svelte:head><title>{site?site.name+' — '+(story?site.credit:site.title):'Motion Atlas • 1,000 interactive sites'}</title></svelte:head>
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
 <a href={'/?group='+site.group}>All {site.direction.toLowerCase()} <span>↗</span></a>
 {#if roster[site.group]}<a href={'/?studio='+site.group}>Edit profile <span>↗</span></a>{/if}
 <a href="/">Full index <span>1,000</span></a>
 </nav>
 {/if}
 </div>
 {#key story}
 <main class="project" data-group={site.group} data-slug={site.slug} style:--light={site.light} style:--dark={site.dark} style:--accent={site.accent} inert={open} {@attach project}>
 <Layout {site} {story}/>
 <div class="progress" aria-hidden="true"></div>
 </main>
 {/key}
 {/key}
{:else if Object.hasOwn(roster,musician)}
 {#key musician}<Studio id={musician}/>{/key}
{:else}
 <Gallery group={page.url.searchParams.get('group')??''}/>
{/if}
