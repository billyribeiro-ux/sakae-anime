<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["Pink lights flicker on in the rain.", "A puddle doubles the size of the city.", "One taxi crosses both bridges at once."];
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
    <header><small>Chapter 20</small><h1>Neon Rain</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--shade)"/>
        {/each}{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 32)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--spot)" stroke-width="9" /></g></g>
        {/each}</g>
        <g class="dolly"><g class="subject">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*57)+' '+(j*0)+')'}><rect x="-121" y="-177" width="28" height="354" rx="14" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The streets shimmer until the sun returns.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(96.1% 0.113 210.3); --paper: oklch(94.2% 0.054 320.6); --ink: oklch(26.6% 0.069 319.1); --spot: oklch(58.0% 0.226 346.9); --shade: oklch(55.6% 0.200 295.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  figure {grid-area:field;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade),transparent 71%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"title copy" "field field" "bar bar";grid-template-columns:47fr 53fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(5.80vw,10dvh)}
    p {font-size:min(2.9vw,5dvh)}footer{justify-self:center;width:60vw}
  }
  @media(prefers-reduced-motion:no-preference){
    .subject {animation:rise 2.97s ease-in-out alternate infinite}
    @keyframes rise {to{transform:skewX(-22deg)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:translate(-15px,47px) scale(.81)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
</style>
