<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["We catalogue the first arch.", "The centre span shows a crack.", "The last block bears a small handprint."];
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
      <small>Field log　/　04</small>
      <h1>Stone Atlas</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*210)+' '+(j*0)+')'}><path d="M-409 263V-59H-189V264H-221V67A78 75 0 0 0 -378 67V264Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="weather"><circle cx="49" cy="-101" r="132" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        <path {@attach locate} d="M-249 61Q-27 -306 241 59" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="27 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M0 0Q-118 -137 0 -138Q118 -137 0 0Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="7" /><circle cx="0" cy="-91" r="23" fill="var(--ink)" stroke="none" stroke-width="0"/>
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'A builder left the impression in lime.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(93.3% 0.071 93.4); --paper: oklch(86.0% 0.034 77.6); --ink: oklch(25.8% 0.027 42.8); --spot: oklch(47.3% 0.126 43.5); --shade: oklch(70.7% 0.084 78.1);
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
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"plate" "mast" "text" "nav";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--paper);outline:5px double var(--shade);outline-offset:-7px}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"plate mast" "plate text" "nav text";grid-template-columns:48fr 52fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.6vw,10.5dvh)}
    p {font-size:min(3.5vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 4.55s ease-in-out alternate infinite}
    @keyframes weather {to{transform:translateX(48px)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:rotate(31deg) skewX(7deg)}to{transform:scale(1.45) translateX(13%)}}
    }
  }
  
</style>
