<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["A bee turns toward a yellow flag.", "It circles an open flower.", "A loose grain sticks to its wing."];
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
      <small>Field log　/　08</small>
      <h1>Pollen Trail</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*159)+' '+(j*0)+')'}><path d="M-279 -211 -248 -192 -216 -174 -217 -138 -216 -102 -248 -84 -279 -65 -310 -84 -342 -101 -341 -138 -342 -174 -310 -192Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*159)+' '+(j*0)+')'}><path d="M-218 -87 -187 -68 -155 -51 -156 -14 -155 22 -187 40 -218 59 -249 40 -281 23 -280 -14 -281 -51 -249 -68Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*159)+' '+(j*0)+')'}><path d="M-279 46 -248 65 -216 82 -217 119 -216 156 -248 173 -279 192 -310 173 -342 156 -341 119 -342 82 -310 65Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}<g transform="translate(71 0)">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--shade)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g></g>
        <g class="weather"><circle cx="89" cy="21" r="82" fill="var(--light)" stroke="none" stroke-width="0"/>{#each Array.from({length:40},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--spot)"/>
        {/each}</g>
        <path {@attach locate} d="M-285 134C-104 -321 286 -198 169 6S-131 89 58 -77" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="9 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <ellipse cx="0" cy="0" rx="78" ry="54" fill="var(--spot)" stroke="var(--paper)" stroke-width="8"/>{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*24)+' '+(j*0)+')'}><path d="M-23 -41V41" fill="none" stroke="var(--ink)" stroke-width="12" /></g>
        {/each}
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'Pollen travels on the returning bee.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(77.0% 0.102 17.6); --paper: oklch(24.0% 0.050 169.9); --ink: oklch(91.7% 0.103 130.3); --spot: oklch(80.5% 0.137 98.3); --shade: oklch(54.9% 0.089 174.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"mast" "plate" "text" "nav";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:linear-gradient(19deg,var(--shade),transparent 47%);border-radius:50% 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"plate mast" "plate text" "plate nav";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.4vw,10.5dvh)}
    p {font-size:min(3.2vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 3.11s ease-in-out alternate infinite}
    @keyframes weather {to{transform:scale(1.3)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:rotate(66deg)}to{transform:scale(1.45) translateX(13%)}}
    }
  }
  
svg{scale:.91}
figure{border-radius:0 50%;background:repeating-linear-gradient(67deg,var(--shade) 0 31px,var(--paper) 31px 42px)}svg{rotate:12deg;scale:.91}
</style>
