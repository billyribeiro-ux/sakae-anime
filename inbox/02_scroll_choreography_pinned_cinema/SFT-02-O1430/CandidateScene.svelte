<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["A distress call repeats at dawn.", "We triangulate a second burst.", "The receiver locks on the island."];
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
      <small>Field log　/　10</small>
      <h1>Beacon Trace</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <circle r={18+j*27} stroke="var(--shade)" stroke-width="4" fill="none"/>
        {/each}<path d="M-390 0H390M0 -281V284" fill="none" stroke="var(--shade)" stroke-width="4" /></g>
        <g class="weather"><text x="-74" y="21" text-anchor="middle" textLength="231" lengthAdjust="spacingAndGlyphs" font-size="197" fill="var(--paper)" stroke="var(--shade)" stroke-width="6" transform="rotate(0 -74 21)" >N</text><path d="M0 0L287 -119L198 -246Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*-26)+' '+(j*56)+')'}><path d="M121 -178L324 -98" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}<path {@attach locate} d="M-282 114L-52 -112L87 79L264 -191" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="4 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <circle cx="0" cy="0" r="59" fill="var(--spot)" stroke="var(--paper)" stroke-width="7"/><circle cx="0" cy="0" r="18" fill="var(--ink)" stroke="none" stroke-width="0"/>
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'Each pulse shifts four degrees east.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(61.7% 0.184 240.4); --paper: oklch(23.2% 0.023 167.0); --ink: oklch(95.4% 0.057 131.1); --spot: oklch(91.2% 0.203 93.6); --shade: oklch(59.1% 0.059 166.7);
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
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"plate" "mast" "text" "nav";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;outline:1px solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast plate" "text plate" "nav plate";grid-template-columns:41fr 59fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5.8vw,10.5dvh)}
    p {font-size:min(3.2vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 4.07s ease-in-out alternate infinite}
    @keyframes weather {to{transform:scaleX(.73)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:rotate(-19deg)}to{transform:scale(1.27) translateX(-3%)}}
    }
  }
  h1{text-transform:uppercase}
figure{background:linear-gradient(127deg,var(--shade) 0 39%,var(--paper) 39%);border-radius:51% 0;border:0} svg{rotate:19deg;scale:.92}h1{font-style:italic}
</style>
