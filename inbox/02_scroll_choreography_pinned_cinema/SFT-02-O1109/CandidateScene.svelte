<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["A stone arch rises below the old arcade.", "The door opens for a single day.", "An entire summer escapes into the city."];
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
    <header><small>Chapter 09</small><h1>Vault Room</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <rect x={-115-j*26} y={-172-j*19} width={230+j*52} height={347+j*38} rx="104" fill="none" stroke="var(--shade)" stroke-width="9"/>
        {/each}</g>
        <g class="dolly"><g class="subject"><path d="M-96 153V-68A96 96 0 0 1 96 -68V153Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="53" cy="14" r="12" fill="var(--paper)" stroke="none" stroke-width="0"/></g></g>
      <text x="204" y="132" text-anchor="middle" textLength="169" lengthAdjust="spacingAndGlyphs" font-size="265" fill="var(--spot)" stroke="var(--ink)" stroke-width="6" transform="rotate(0 204 132)" >X</text></svg>
    </figure>
    <p aria-live="polite">{notes?'The foundations predate the market.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(83.4% 0.143 87.8); --paper: oklch(28.8% 0.004 321.3); --ink: oklch(96.6% 0.015 93.7); --spot: oklch(83.0% 0.072 85.7); --shade: oklch(52.6% 0.094 57.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  figure {grid-area:field;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(40deg,var(--shade) 22%,transparent 22%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"title title" "field field" "copy bar";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(5.80vw,10dvh)}
    p {font-size:min(2.9vw,5dvh)}p{font-size:min(2.3vw,4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .subject {animation:rise 3.31s ease-in-out alternate infinite}
    @keyframes rise {to{transform:scaleX(.54)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:rotate(-19deg)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
figure{background:repeating-linear-gradient(to bottom,var(--paper) 0 2rem,var(--shade) 2rem 2.7rem);border-radius:18dvh}svg{rotate:19deg}
</style>
