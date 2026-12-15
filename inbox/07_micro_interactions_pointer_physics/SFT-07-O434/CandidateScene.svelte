<script lang="ts">
  import '@fontsource-variable/fraunces';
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
        type:'spring', stiffness:100, damping:11,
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
  <header><h1>Bloom</h1><strong>Palma Grove</strong></header>
  <figure><button aria-label="Reverse spring" {@attach field}>
    <svg aria-hidden="true" viewBox="0 0 900 450">
      {#each Array(22) as _,k (k)}
        <ellipse cx="450" cy={120+pulse*64} rx={34+k%5*5} ry="113" fill={k%2?'var(--key)':'var(--wash)'} fill-opacity=".63" transform={'rotate('+(16.36*k+pulse*38)+' 450 231)'}/>
      {/each}
    </svg>
  </button><figcaption>Tap to fold. Drag to open the petals.</figcaption></figure>
</main>

<style>
  main {
    --paper:#e3e4c7; --ink:#233327; --key:#235542; --wash:#d5923d; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;gap:2rem;align-content:center;padding:clamp(18px,5vw,80px)}
  svg{display:block;width:100%}
  button{touch-action:none;width:100%;min-width:0;cursor:grab;padding:0}

  @media(min-width:768px){main{padding-inline:7vw}}
  header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}figure{margin:0;text-align:center}button{border:0}h1{font-style:italic}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
