<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["A probe approaches the inner ring.", "An orbit turns into a spiral.", "Telemetry stops at the centre."];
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
      <small>Field log　/　17</small>
      <h1>Zero Drift</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <circle r={18+j*18} stroke="var(--shade)" stroke-width="5" fill="none"/>
        {/each}{#each Array.from({length:79},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}</g>
        <g class="weather"><ellipse cx="0" cy="0" rx="347" ry="121" fill="none" stroke="var(--ink)" stroke-width="14"/><circle cx="-133" cy="-106" r="74" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="79" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        <path {@attach locate} d="M-221 112A249 211 0 1 1 107 192Q-89 211 0 0" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M-76 -24L82 -59L-14 53L-19 1Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="9" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The last packet reports zero drift.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(60.7% 0.258 257.4); --paper: oklch(20.4% 0.066 250.5); --ink: oklch(94.7% 0.044 253.3); --spot: oklch(74.2% 0.183 255.2); --shade: oklch(60.8% 0.220 254.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;background-size:17px 17px}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast nav" "plate plate" "text text";grid-template-columns:62fr 38fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7vw,10.5dvh)}
    p {font-size:min(2.65vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 4.07s ease-in-out alternate infinite}
    @keyframes weather {to{transform:translate(33px,-28px)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:skewX(-16deg)}to{transform:scale(1.18) translateX(-11%)}}
    }
  }
  h1{text-transform:uppercase}
figure{background:linear-gradient(62deg,var(--shade) 0 23%,var(--paper) 23% 72%,var(--spot) 72%);border-radius:0 9rem} svg{scale:.9;rotate:13deg}
</style>
