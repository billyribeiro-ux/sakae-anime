<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The water is low at the lock.", "A small boat enters the chamber.", "The upper gate rises at last."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  let route=$state<SVGPathElement>();
  function locate(path:SVGPathElement){
    route=path;
    return ()=>{route=undefined};
  }
  const fraction=$derived(Math.min(1,Math.max(0,y/Math.max(1,height*2))));
  const position=$derived(route?.getPointAtLength(route.getTotalLength()*fraction));
  function turn(){
    window.scrollTo({top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main>
  <article>
    <header>
      <small>Field log　/　13</small>
      <h1>Canal Patrol</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--shade)"/>
        {/each}<path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        <g class="weather">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-391 109Q-228 54 -102 111T173 111T453 111" fill="none" stroke="var(--paper)" stroke-width="7" /></g>
        {/each}</g>
        <path {@attach locate} d="M-299 29C-152 -131 19 164 299 66" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="9 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M-89 -9H78L43 34H-43ZM-11 -122L56 -24H-11Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The keeper records each crossing.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(86.4% 0.079 41.0); --paper: oklch(95.0% 0.041 134.7); --ink: oklch(21.9% 0.008 121.4); --spot: oklch(51.5% 0.115 183.8); --shade: oklch(78.7% 0.146 77.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"plate" "mast" "text" "nav";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--paper);border-left:3vw solid var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast nav" "plate plate" "text text";grid-template-columns:62fr 38fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7vw,10.5dvh)}
    p {font-size:min(2.65vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 5.51s ease-in-out alternate infinite}
    @keyframes weather {to{transform:rotate(66deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:scale(1.3)}to{transform:scale(1.18) translateX(-11%)}}
    }
  }
  
</style>
