<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The wheels leave a rubber line.", "The curve sends us up a wall.", "We cross the finish sideways."];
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
      <small>Field log　/　03</small>
      <h1>Fast Lane</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain"><rect x="-367" y="-191" width="725" height="374" rx="184" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="weather"><text x="0" y="85" text-anchor="middle" textLength="304" lengthAdjust="spacingAndGlyphs" font-size="226" fill="var(--paper)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 85)" >03</text></g>
        <path {@attach locate} d="M-312 122H171Q326 119 292 -47Q274 -169 64 -159H-292" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="9 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <circle cx="-56" cy="0" r="33" fill="var(--shade)" stroke="var(--paper)" stroke-width="9"/><circle cx="56" cy="0" r="33" fill="var(--shade)" stroke="var(--paper)" stroke-width="9"/><path d="M-56 0L0 -77L56 0Z" fill="none" stroke="var(--spot)" stroke-width="16" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The track tilts at the final turn.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(78.9% 0.150 257.0); --paper: oklch(18.9% 0.032 305.8); --ink: oklch(97.0% 0.029 133.0); --spot: oklch(74.1% 0.255 344.0); --shade: oklch(94.5% 0.247 155.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"mast" "text" "plate" "nav";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--spot);rotate:-5deg}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast mast" "plate plate" "text nav";grid-template-columns:59fr 41fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7vw,10.5dvh)}
    p {font-size:min(2.32vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 4.07s ease-in-out alternate infinite}
    @keyframes weather {to{transform:rotate(66deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:scale(1.3)}to{transform:scale(1.36) translateX(5%)}}
    }
  }
  h1{text-transform:uppercase}
figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}
</style>
