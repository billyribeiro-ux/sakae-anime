<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The cable climbs above the glacier.", "We pass a polished steel tower.", "The upper station disappears into mist."];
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
      <small>Field log　/　02</small>
      <h1>Alpine Wire</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M44 252V-116M-43 -73H149" fill="none" stroke="var(--ink)" stroke-width="17" /></g>
        <g class="weather"><g transform="translate(-77 -167) scale(1)"><path d="M-139 11Q-139 -23 -74 -25Q-12 -131 42 -31Q87 -51 111 -21Q153 -22 161 11Z" fill="var(--light)" stroke="none" stroke-width="0" /></g></g>
        <path {@attach locate} d="M-309 98Q-3 74 304 -209" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M0 0V52" fill="none" stroke="var(--ink)" stroke-width="8" /><rect x="-71" y="52" width="142" height="101" rx="21" fill="var(--spot)" stroke="none" stroke-width="0" /><rect x="-48" y="68" width="97" height="43" rx="5" fill="var(--paper)" stroke="none" stroke-width="0" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'Cabins leave on the quarter hour.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(97.0% 0.067 77.4); --paper: oklch(91.4% 0.052 191.1); --ink: oklch(28.2% 0.089 258.8); --spot: oklch(46.2% 0.256 284.0); --shade: oklch(55.4% 0.091 234.8);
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
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"mast" "plate" "text" "nav";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:linear-gradient(21deg,var(--paper),var(--light),var(--shade));border-bottom:2.8rem solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"plate mast" "plate text" "plate nav";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.4vw,10.5dvh)}
    p {font-size:min(3.2vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 3.59s ease-in-out alternate infinite}
    @keyframes weather {to{transform:skewX(-16deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:translate(33px,-28px)}to{transform:scale(1.27) translateX(-3%)}}
    }
  }
  
svg{scale:.91}
</style>
