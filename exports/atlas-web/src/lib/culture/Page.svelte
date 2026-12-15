<script lang="ts">
 import type {Site} from '../site'
 import Sound from './Sound.svelte'
 import Dining from './Dining.svelte'
 import Flora from './Flora.svelte'
 import City from './City.svelte'
 import Flight from './Flight.svelte'
 let {site:s,story}:{site:Site;story:boolean}=$props()
 const layouts:Record<string,typeof Sound>={sound:Sound,dining:Dining,flora:Flora,city:City,flight:Flight}
 let Layout=$derived(layouts[s.group])
</script>

<div class="issue" style:--tilt={(s.variant%2?-1:1)*(1+s.variant%5)+'deg'} style:--travel={(s.variant%2?-1:1)*(8+s.variant*2)+'%'}>
 {#key s.slug}
  <Layout {s} {story}/>
 {/key}
</div>

<style>
 .issue{overflow:clip;--edge:clamp(1.25rem,4vw,5rem);--micro:clamp(.72rem,1vw,.98rem);--body:clamp(1.05rem,1.6vw,1.65rem);color:var(--dark);background:var(--light);min-height:100dvh}
 .issue :global(button){background:transparent;border:none;padding:0}
 .issue :global(a),.issue :global(button){display:inline-flex;justify-content:center;align-items:center;min-width:44px;min-height:44px}
 .issue :global(canvas),.issue :global(video),.issue :global(img){display:block;object-fit:cover}
 .issue :global(a:focus-visible),.issue :global(button:focus-visible){outline:3px dashed currentColor;outline-offset:3px}
 @media(hover:hover) and (pointer:fine){
 .issue :global(a:hover),.issue :global(button:hover){text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.25em}
 }
 @supports (animation-timeline:view()){
 @media(prefers-reduced-motion:no-preference){
 .issue :global([data-reveal]){animation:enter linear both;animation-timeline:view();animation-range:entry 0% cover 41%}
 .issue :global([data-drift]){animation:drift linear both;animation-timeline:view();animation-range:entry 0% exit 100%}
 .issue :global([data-lift]){animation:lift linear both;animation-timeline:scroll(root);animation-range:0 100dvh}
 }}
 @keyframes enter{from{clip-path:inset(0 0 30% 0);translate:0 6vh}to{clip-path:inset(0);translate:0 0}}
 @keyframes drift{from{translate:var(--travel) 0}to{translate:calc(-1 * var(--travel)) 0}}
 @keyframes lift{from{scale:1}to{scale:1.16;rotate:var(--tilt)}}
</style>
