<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  const chapters=["A new star appears during the rehearsal.", "A violinist plays one long note.", "The last sound fades with the light."];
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
    <header><small>Chapter 10</small><h1>Soft Nova</h1></header>
    <figure>
      <svg aria-hidden="true" viewBox="-386 -300 772 600">
        <g class="terrain">{#each Array.from({length:141},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <circle r={18+j*24} stroke="var(--shade)" stroke-width="2" fill="none"/>
        {/each}</g>
        <g class="dolly"><g class="subject"><path d="M0 -242 27 -108 112 -214 74 -83 199 -137 104 -39 240 -29 110 13 226 86 91 63 160 181 52 98 58 235 0 111 -58 235 -52 98 -160 181 -91 63 -226 86 -110 13 -240 -29 -104 -39 -199 -137 -74 -83 -112 -214 -27 -108Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="0" cy="0" r="65" fill="var(--ink)" stroke="none" stroke-width="0"/></g></g>
      <circle cx="233" cy="-61" r="52" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="-187" cy="162" r="76" fill="var(--spot)" stroke="none" stroke-width="0"/></svg>
    </figure>
    <p aria-live="polite">{notes?'The conductor counts in pulses of blue.':chapters[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{ notes=false;turn() }}>{page===2?'Return ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(97.0% 0.113 154.3); --paper: oklch(29.2% 0.045 195.4); --ink: oklch(97.0% 0.037 278.1); --spot: oklch(80.1% 0.188 304.8); --shade: oklch(66.1% 0.201 243.7);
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
  article {position:sticky;top:0;box-sizing:border-box;height:100dvh;display:grid;overflow:clip;grid-template-areas:"title" "field" "copy" "bar";grid-template-rows:auto 1fr auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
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
    .subject {animation:rise 3.65s ease-in-out alternate infinite}
    @keyframes rise {to{transform:rotate(38deg)}}
    @supports (animation-timeline:scroll()) {
      .dolly,.terrain {animation:focus linear both;animation-timeline:scroll(root block)}
      .terrain {animation-name:track}
      @keyframes focus {50%{transform:translate(-15px,47px) scale(.81)}to{transform:scale(1.58) rotate(-13deg)}}
      @keyframes track {50%{transform:translateX(-17%) scale(1.19)}to{transform:scale(2);opacity:.31}}
    }
  }
  
figure{background:linear-gradient(77deg,var(--shade) 50%,var(--paper) 50%);clip-path:polygon(8% 0%,100% 12%,91% 100%,0 90%)}
</style>
