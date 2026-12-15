<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["A caterpillar disappears inside silk.", "Fourteen nights pass on the same branch.", "Morning unfolds a pair of wings."];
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
    <header><small>Chapter 19</small><h1>Silk House</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{#each Array.from({length:53},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--shade)"/>
        {/each}<path d="M-511 229Q-37 -51 517 184" fill="none" stroke="var(--shade)" stroke-width="37" /></g>
        <g class="dolly"><g class="subject">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*172)+' '+(j*0)+')'}><ellipse cx="-86" cy="-8" rx="79" ry="139" fill="var(--spot)" stroke="var(--ink)" stroke-width="6"/><circle cx="-84" cy="-37" r="34" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}<ellipse cx="0" cy="0" rx="23" ry="141" fill="var(--ink)" stroke="none" stroke-width="0"/></g></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'A thread ties this house to a single leaf.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(81.0% 0.102 343.6); --paper: oklch(28.0% 0.050 135.9); --ink: oklch(95.7% 0.103 96.3); --spot: oklch(84.5% 0.137 64.3); --shade: oklch(58.9% 0.089 140.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  article {position:sticky;top:0;box-sizing:border-box;height:100dvh;display:grid;overflow:clip;grid-template-areas:"title" "field" "copy" "bar";grid-template-rows:auto 1fr auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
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
    article {grid-template-areas:"field title" "field copy" "field bar";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(5.80vw,10dvh)}
    p {font-size:min(2.9vw,5dvh)}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference){
    .subject {animation:rise 2.63s ease-in-out alternate infinite}
    @keyframes rise {to{transform:scaleX(.56)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:rotate(-19deg)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
</style>
