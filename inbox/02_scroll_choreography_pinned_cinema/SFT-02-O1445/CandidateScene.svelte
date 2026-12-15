<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["A silver balloon leaves the pad.", "The coast becomes a thin line.", "The instrument touches the stratosphere."];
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
      <small>Field log　/　25</small>
      <h1>Sky Lift</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain"><path d="M-456 36Q-283 -222 -141 -63T137 11Q228 -85 453 67L473 336H-465Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 123)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g>
        <g class="weather"><g transform="translate(-29 -117) scale(1)"><path d="M-139 11Q-139 -23 -74 -25Q-12 -131 42 -31Q87 -51 111 -21Q153 -22 161 11Z" fill="var(--light)" stroke="none" stroke-width="0" /></g></g>
        <path {@attach locate} d="M-262 144Q-108 -109 32 14T252 -138" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="4 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <ellipse cx="0" cy="-28" rx="65" ry="77" fill="var(--spot)" stroke="var(--paper)" stroke-width="7"/><path d="M0 51V99" fill="none" stroke="var(--ink)" stroke-width="11" /><rect x="-26" y="89" width="52" height="39" rx="8" fill="var(--ink)" stroke="none" stroke-width="0" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The balloon carries one glass sensor.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(97.0% 0.048 66.4); --paper: oklch(29.7% 0.032 231.6); --ink: oklch(97.0% 0.009 194.9); --spot: oklch(83.3% 0.095 222.6); --shade: oklch(72.2% 0.113 278.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:linear-gradient(149deg,var(--shade),var(--light),var(--paper));border-radius:0 0 13rem 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast nav" "plate plate" "text text";grid-template-columns:62fr 38fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7vw,10.5dvh)}
    p {font-size:min(2.65vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 4.55s ease-in-out alternate infinite}
    @keyframes weather {to{transform:rotate(-19deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:scaleX(.73)}to{transform:scale(1.18) translateX(-11%)}}
    }
  }
  
svg{scale:.91}
</style>
