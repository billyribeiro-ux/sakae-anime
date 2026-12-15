<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["A cat waits in a late cinema.", "The screen flickers back to life.", "On the screen another cat is waiting."];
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
    <header><small>Chapter 15</small><h1>Blue Witness</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*54)+' '+(j*0)+')'}><rect x="-352" y="-278" width="31" height="612" rx="5" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="dolly"><g class="subject"><path d="M-163 -141L-22 -49L153 -131L179 22Q12 221 -167 34Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="7" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*162)+' '+(j*0)+')'}><ellipse cx="-81" cy="3" rx="29" ry="44" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The projection booth has been empty for years.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(96.6% 0.109 122.7); --paper: oklch(25.8% 0.042 309.3); --ink: oklch(97.0% 0.040 119.5); --spot: oklch(69.9% 0.188 64.4); --shade: oklch(50.6% 0.110 23.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
  figure {grid-area:field;position:relative;min-height:0;margin:0;overflow:hidden;background:repeating-radial-gradient(ellipse,transparent 0 27px,color-mix(in oklch,var(--ink) 21%,transparent) 27px 28px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"title copy" "field field" "bar bar";grid-template-columns:47fr 53fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(5.80vw,10dvh)}
    p {font-size:min(2.9vw,5dvh)}footer{justify-self:center;width:60vw}
  }
  @media(prefers-reduced-motion:no-preference){
    .subject {animation:rise 3.31s ease-in-out alternate infinite}
    @keyframes rise {to{transform:scale(1.21)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:translateY(-61px)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
</style>
