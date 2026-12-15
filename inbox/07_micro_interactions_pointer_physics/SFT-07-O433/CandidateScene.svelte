<script lang="ts">
  import '@fontsource-variable/archivo';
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
        type:'spring', stiffness:165, damping:9,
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
  <header>Bitwork Print</header>
  <h1>Typefall</h1>
  <button aria-label="Reverse spring" {@attach field}>
    <svg aria-hidden="true" viewBox="0 0 900 450">
      {#each Array(13) as _,k (k)}
        <text x={30+k*66} y={240+135*pulse*Math.sin(.58*k)} font-size="84" fill={k%4?'currentColor':'var(--key)'} font-weight="850">{'FEELTHEWEIGHT'[k]}</text>
      {/each}
    </svg>
  </button>
  <p>Drag the letters or tap the print.</p>
</main>

<style>
  main {
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;gap:2rem;align-content:center;padding:clamp(18px,5vw,80px)}
  svg{display:block;width:100%}
  button{touch-action:none;width:100%;min-width:0;cursor:grab;padding:0}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:7vw}}
  h1{font-weight:920;font-size:clamp(2.75rem,12vw,9.5rem);text-transform:uppercase}button{border:3px solid currentColor;transform:rotate(-4deg);max-width:112dvh;justify-self:center}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
