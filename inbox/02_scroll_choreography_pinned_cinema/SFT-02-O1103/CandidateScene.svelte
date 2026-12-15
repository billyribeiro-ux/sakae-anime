<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["One kilometre of empty track remains.", "The rider leans into the final curve.", "The stopwatch catches up at dusk."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  function turn(){
    window.scrollTo({top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main>
  <article>
    <header><small>Chapter 03</small><h1>Final Lap</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*19)+')'}><rect x="-317" y="-222" width="626" height="433" rx="202" fill="none" stroke="var(--shade)" stroke-width="6" /></g>
        {/each}</g>
        <g class="dolly"><g class="subject">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*228)+' '+(j*0)+')'}><circle cx="-114" cy="19" r="85" fill="var(--spot)" stroke="var(--ink)" stroke-width="13"/></g>
        {/each}<path d="M-111 19L-38 -99L39 23H-111M39 23L94 -52L132 47" fill="none" stroke="var(--ink)" stroke-width="12" /></g></g>
      <text x="-270" y="-178" text-anchor="middle" textLength="159" lengthAdjust="spacingAndGlyphs" font-size="92" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 -270 -178)" >03</text></svg>
    </figure>
    <p aria-live="polite">{notes?'The loop closes just beyond the line.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(76.9% 0.137 228.0); --paper: oklch(22.0% 0.002 101.6); --ink: oklch(97.0% 0.031 98.4); --spot: oklch(66.4% 0.199 29.0); --shade: oklch(90.2% 0.181 115.0);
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
  article {position:sticky;top:0;box-sizing:border-box;height:100dvh;display:grid;overflow:clip;grid-template-areas:"title" "copy" "field" "bar";grid-template-rows:auto auto 1fr auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  header {grid-area:title;align-self:center}
  small,output {font:600 clamp(.81rem,1.15vw,1.34rem) system-ui;text-transform:uppercase;letter-spacing:.13em}
  h1 {font-size:clamp(2.05rem,8.5vw,5.9rem);margin:.11em 0 0;line-height:.98;letter-spacing:-.04em}
  p {grid-area:copy;font-size:clamp(1.29rem,5.1vw,3.1rem);line-height:1.16;text-wrap:balance;margin:0;align-self:center}
  footer {grid-area:bar;display:flex;align-items:center;justify-content:space-between;gap:.3rem}
  button {min-width:30%;font-size:clamp(1rem,1.55vw,1.75rem);min-height:7dvh;padding:.2em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  figure {grid-area:field;position:relative;min-height:0;margin:0;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"title title" "field field" "copy bar";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(5.80vw,10dvh)}
    p {font-size:min(2.9vw,5dvh)}p{font-size:min(2.3vw,4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .subject {animation:rise 3.31s ease-in-out alternate infinite}
    @keyframes rise {to{transform:translate(92px,-11px)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:rotate(31deg) skewX(7deg)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
figure{background:repeating-linear-gradient(to right,var(--paper) 0 5%,var(--shade) 5% 5.3%);border-bottom:.7rem solid var(--spot)}svg{rotate:-12deg}
</style>
