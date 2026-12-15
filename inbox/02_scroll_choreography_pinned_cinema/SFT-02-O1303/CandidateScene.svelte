<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["One voice begins.", "A second starts behind.", "The hall joins in."];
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
  <h1>Study Hall</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C2x1303" d="M-336 92A321 213 0 1 1 311 111"/></defs>
      <g class="matrix">
        <ellipse cx="0" cy="0" rx="296" ry="215" fill="var(--shade)" stroke="none" stroke-width="0"/>
        <g class="beat">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*51)+')'}><path d="M-313 -129Q0 74 309 -121" fill="none" stroke="var(--ink)" stroke-width="9" /></g>
        {/each}</g>
        <use href="#C2x1303" fill="none" stroke="var(--light)" stroke-width="90" stroke-linecap="round"/>
        <text font-size="60" fill="var(--ink)" dy="20.0">
          <textPath href="#C2x1303" startOffset="-9%">
            {pages[page].toUpperCase()}　Fugue　Fugue　Fugue　Fugue　Fugue　Fugue　Fugue　Fugue
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="14.824s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p aria-live="polite">{notes?'The theme returns upside down.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(97.0% 0.060 113.4); --paper: oklch(25.3% 0.029 73.8); --ink: oklch(96.7% 0.040 93.9); --spot: oklch(81.9% 0.111 82.2); --shade: oklch(60.7% 0.148 53.1);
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
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0} figure {transition:none}
  article {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"groove" "head" "text" "action";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-block:4px double}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,5.4vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    article {grid-template-areas:"head text" "groove groove" "groove groove" "action action";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr 1fr auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(5.8vw,11dvh)}
    p {font-size:min(3.15vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 2.118s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:rotate(31deg) skewX(7deg)}}
    @supports (animation-timeline:scroll()){
      .matrix {animation:travel both linear;animation-timeline:scroll(root block)}
      @keyframes travel {50%{transform:scale(1.45) translateX(-9%)}to{transform:rotate(-22deg) scale(1.82)}}
    }
  }
  
text{fill:var(--paper)}
</style>
