<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The needle enters the silk.", "A golden seam follows the fold.", "We tie the last knot in shade."];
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
      <small>Field log　/　24</small>
      <h1>Gold Thread</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*93)+' '+(j*0)+')'}><rect x="-361" y="-212" width="66" height="431" rx="33" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="weather"><ellipse cx="0" cy="0" rx="203" ry="184" fill="none" stroke="var(--light)" stroke-width="29"/></g>
        <path {@attach locate} d="M-311 16Q-231 -148 -148 16T31 16T211 16L307 -121" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="27 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M-59 96L47 -68" fill="none" stroke="var(--spot)" stroke-width="13" /><ellipse cx="47" cy="-68" rx="21" ry="27" fill="none" stroke="var(--spot)" stroke-width="9"/>
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'A thin thread closes the outer edge.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(97.0% 0.071 97.4); --paper: oklch(91.0% 0.034 81.6); --ink: oklch(30.8% 0.027 46.8); --spot: oklch(52.3% 0.126 47.5); --shade: oklch(75.7% 0.084 82.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--paper);outline:4px double var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"plate plate" "mast text" "mast nav";grid-template-columns:52fr 48fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.9vw,10.5dvh)}
    p {font-size:min(2.3vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 4.07s ease-in-out alternate infinite}
    @keyframes weather {to{transform:translateX(48px)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:rotate(31deg) skewX(7deg)}to{transform:scale(1.45) translateX(13%)}}
    }
  }
  
</style>
