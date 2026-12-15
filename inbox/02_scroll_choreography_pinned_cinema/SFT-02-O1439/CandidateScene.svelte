<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["We mark the first tree in bloom.", "The grove begins to hum.", "By evening three rows are pink."];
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
      <small>Field log　/　19</small>
      <h1>Plum Orchard</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain"><path d="M-456 36Q-283 -222 -141 -63T137 11Q228 -85 453 67L473 336H-465Z" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="111" cy="-128" r="134" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        <g class="weather">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*197)+' '+(j*0)+')'}><circle cx="-316" cy="-67" r="77" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        <path {@attach locate} d="M-262 162Q-87 -128 24 68T252 19" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="27 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M0 -111L-89 62H91ZM-16 62V119H17V62Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'An old stake marks the earliest blossom.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(79.9% 0.112 55.2); --paper: oklch(21.6% 0.021 210.9); --ink: oklch(85.8% 0.041 108.5); --spot: oklch(69.0% 0.205 26.9); --shade: oklch(60.9% 0.046 147.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--paper);border-bottom:.65rem solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"plate plate" "mast text" "mast nav";grid-template-columns:52fr 48fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.9vw,10.5dvh)}
    p {font-size:min(2.3vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 5.03s ease-in-out alternate infinite}
    @keyframes weather {to{transform:rotate(31deg) skewX(7deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:translateX(48px)}to{transform:scale(1.36) translateX(5%)}}
    }
  }
  h1{font-style:italic}
</style>
