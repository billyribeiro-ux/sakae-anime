<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {animate} from 'motion';
  import type {Attachment} from 'svelte/attachments';
  let pulse=$state(0);
  const field: Attachment<HTMLButtonElement> = node=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let stop=()=>{};
    let to=1;
    let moved=false;
    function launch(target:number){
      stop();
      to=target;
      if(media.matches){pulse=to;return}
      const motion=animate(pulse,to,{
        type:'spring', stiffness:120, damping:6,
        onUpdate:value=>pulse=value
      });
      stop=()=>motion.stop();
    }
    function reverse(event:MouseEvent){
      if(!moved||event.detail===0) launch(to>0?-1:1);
    }
    function touch(event:PointerEvent){
      moved=false;
      node.setPointerCapture(event.pointerId);
    }
    function drag(event:PointerEvent){
      if(!node.hasPointerCapture(event.pointerId)) return;
      const box=node.getBoundingClientRect();
      moved=true;
      stop();
      pulse=Math.max(-1,Math.min(1,2*(event.clientX-box.left)/box.width-1));
    }
    function release(){if(moved) launch(pulse>0?1:-1)}
    const settle=()=>{stop();pulse=to};
    node.addEventListener('click',reverse);
    node.addEventListener('pointerdown',touch);
    node.addEventListener('pointermove',drag);
    node.addEventListener('lostpointercapture',release);
    media.addEventListener('change',settle);
    launch(1);
    return ()=>{
      stop();
      node.removeEventListener('click',reverse);
      node.removeEventListener('pointerdown',touch);
      node.removeEventListener('pointermove',drag);
      node.removeEventListener('lostpointercapture',release);
      media.removeEventListener('change',settle);
    };
  };
</script>

<main>
  <section><b>Nautilus Ring</b><h1>Orbit</h1><p>Touch the rings to open the orbit.</p></section>
  <button aria-label="Reverse spring" {@attach field}>
    <svg aria-hidden="true" viewBox="0 0 900 450">
      {#each Array(16) as _,k (k)}
        <ellipse cx="450" cy="225" rx={161+k*6} ry={72+30*pulse*Math.sin(k)} stroke={k%4?'currentColor':'var(--key)'} stroke-width="4" fill="none" transform={'rotate('+(k*(2+7*pulse))+' 450 225)'}/>
      {/each}
    </svg>
  </button>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;gap:2rem;align-content:center;padding:clamp(18px,5vw,80px)}
  svg{display:block;width:100%}
  button{touch-action:none;width:100%;min-width:0;cursor:grab;padding:0}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:7vw}}
  section{display:grid;gap:1em}button{border:none;background:repeating-linear-gradient(transparent 0 21px,var(--line) 21px 22px)}@media(min-width:900px){main{grid-template-columns:1fr 2fr;align-items:center}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
