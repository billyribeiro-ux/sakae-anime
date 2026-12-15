<script lang="ts">
 import Icon from '@iconify/svelte'
 import ArrowClockwise from 'phosphor-svelte/lib/ArrowClockwise'
 import type {Args} from './record'
 import Ledger from './Ledger.svelte'
 import Plate from './Plate.svelte'
 import Data from './Data.svelte'
 import Deck from './Deck.svelte'
 import confetti from 'canvas-confetti'
 let {score:s,paused,progress}:Args=$props()
 let reset=$state(0)
 let shower:ReturnType<typeof confetti.create>|undefined
 function fireworks(node:HTMLCanvasElement) {
    shower=confetti.create(node,{resize:true,useWorker:false})
    return ()=>{shower?.reset();shower=undefined}
 }
 function celebrate(){
    if(!paused)shower?.({particleCount:70,origin:{x:.67,y:.68},ticks:72,colors:s.pal.slice(1),disableForReducedMotion:true,spread:120})
 }
 const marks=[
 'M2 21V10L5 3v18h2V9l4-6v18h2V8l4-5v18h2V8l3-5v18z',
 'M2 2h7v5H2zM10 2h12v5H10zM2 9h12v5H2zM15 9h7v5h-7zM2 16h7v5H2zM10 16h12v5H10z',
 'M12 1 23 12 12 23 1 12ZM12 7l-5 5 5 5 5-5Z',
 'M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9ZM3 3h3v3H3zm15 15h3v3h-3z',
 'M2 3h14l6 6H8zm0 9h14l6 6H8z'
 ]
</script>
<section class="bureau" style:--paper={s.pal[0]} style:--ink={s.pal[1]} style:--tone={s.pal[2]} style:--pop={s.pal[3]} style:--soft={s.pal[4]} style:--shift={progress} class:still={paused} class:classic={[0,2,5,6,7].includes(s.worldIndex)}>
 <header>
  <span class="insignia"><Icon icon={{body:'<path fill-rule="evenodd" fill="currentColor" d="'+marks[Math.floor(s.mode/5)]+'"/>',width:24,height:24}} width={28} height={28}/></span>
  <strong>{s.collection}</strong>
  <small>{s.code}</small>
  <button aria-label="Reset study" title="Reset study" onclick={()=>{reset++;shower?.reset()}}><ArrowClockwise size={21}/></button>
 </header>
 <article>
 {#key reset}
  {#if s.mode<10}<Data score={s} {progress} {paused}/>
  {:else if s.mode<15}<Ledger score={s} {progress} {paused} {celebrate}/>
  {:else if s.mode<20}<Plate score={s} {progress} {paused} {celebrate}/>
  {:else}<Deck score={s} {progress} {paused}/>{/if}
 {/key}
 </article>
 {#if s.mode>=10&&s.mode<20}<canvas aria-hidden="true" {@attach fireworks}></canvas>{/if}
</section>
<style>
 .bureau{position:relative;isolation:isolate;height:100%;width:100%;padding:0 clamp(16px,4vw,72px) clamp(12px,2dvh,24px);display:grid;grid-template-rows:auto 1fr;overflow:auto;background:var(--paper);color:var(--ink);font:16px/1.2 Beyond,sans-serif;--fade:color-mix(in oklch,var(--ink) 21%,transparent);--heading:Beyond,sans-serif;--letter:-.06em}
 .classic{--heading:Fair,Georgia,serif;--letter:-.035em}
 article{min-width:0;min-height:0;container-type:inline-size}
 header{height:clamp(54px,9dvh,85px);display:flex;align-items:center;gap:clamp(6px,1vw,20px);border-bottom:1px solid var(--ink)}
 strong{font-size:clamp(16px,1.6vw,23px);letter-spacing:-.03em;flex:1}
 small,.bureau :global(.micro){text-transform:uppercase;letter-spacing:.07em;font:500 clamp(10px,1.12vw,13px)/1.5 ui-monospace,monospace}
 .insignia{display:flex;color:var(--tone);transform:rotate(calc(90deg * var(--shift)))}
 .bureau :global(button),.bureau :global(input){min-height:44px;min-width:44px;color:inherit;font:inherit;border:0;border-radius:0;background:none;padding:0 10px;touch-action:manipulation}
 .bureau :global(button){cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:clamp(13px,1.05vw,16px);transition:background-color .2s}
 .bureau :global(button:disabled){opacity:.5;cursor:default}
 .bureau :global(button[data-state=active]),.bureau :global(button.fill){background:var(--ink);color:var(--paper)}
 .bureau :global(:focus-visible){outline:2px solid var(--tone);outline-offset:-3px}
 .bureau :global(h1){font:400 clamp(42px,min(7vw,10dvh),110px)/1 var(--heading);letter-spacing:var(--letter);margin:0;overflow-wrap:anywhere}
 .bureau :global(h2),.bureau :global(p){margin:0}
 .bureau :global(.enter){animation:raise .75s cubic-bezier(.12,.72,.28,1) both}
 .bureau.still :global(*){animation:none!important;transition:none!important}
 canvas{position:absolute;pointer-events:none;width:100%;height:100%;inset:0;z-index:8}
 @keyframes raise{from{transform:translateY(15px);opacity:0}}
 @media(hover:hover) and (pointer:fine){.bureau :global(button:enabled:hover){background:var(--ink);color:var(--paper);box-shadow:inset 0 -3px var(--tone)}}
</style>
