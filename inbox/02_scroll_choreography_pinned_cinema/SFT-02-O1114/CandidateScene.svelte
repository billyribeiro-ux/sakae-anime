<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["The station opens one morning a week.", "A steam engine arrives from the hills.", "Every seat holds a bunch of flowers."];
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
    <header><small>Chapter 14</small><h1>Sunday Train</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:54},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--light)"/>
        {/each}</g>
        <g class="dolly"><g class="subject"><rect x="-125" y="-99" width="251" height="201" rx="29" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*114)+' '+(j*0)+')'}><circle cx="-57" cy="86" r="48" fill="var(--paper)" stroke="var(--spot)" stroke-width="8"/></g>
        {/each}<rect x="-88" y="-67" width="176" height="79" rx="5" fill="var(--spot)" stroke="none" stroke-width="0" /></g></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The florist owns the branch line.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(97.0% 0.060 102.4); --paper: oklch(87.0% 0.020 74.5); --ink: oklch(29.9% 0.027 1.7); --spot: oklch(44.3% 0.099 36.4); --shade: oklch(52.6% 0.041 70.1);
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
  article {position:sticky;top:0;box-sizing:border-box;height:100dvh;display:grid;overflow:clip;grid-template-areas:"field" "title" "copy" "bar";grid-template-rows:1fr auto auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  header {grid-area:title;align-self:center}
  small,output {font:600 clamp(.81rem,1.15vw,1.34rem) system-ui;text-transform:uppercase;letter-spacing:.13em}
  h1 {font-size:clamp(2.05rem,8.5vw,5.9rem);margin:.11em 0 0;line-height:.98;letter-spacing:-.04em}
  p {grid-area:copy;font-size:clamp(1.29rem,5.1vw,3.1rem);line-height:1.16;text-wrap:balance;margin:0;align-self:center}
  footer {grid-area:bar;display:flex;align-items:center;justify-content:space-between;gap:.3rem}
  button {min-width:30%;font-size:clamp(1rem,1.55vw,1.75rem);min-height:7dvh;padding:.2em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  figure {grid-area:field;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(19deg,var(--shade),transparent 47%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"field title" "field copy" "field bar";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(5.80vw,10dvh)}
    p {font-size:min(2.9vw,5dvh)}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference){
    .subject {animation:rise 2.97s ease-in-out alternate infinite}
    @keyframes rise {to{transform:translateX(-62px)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:scaleX(.73)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
</style>
