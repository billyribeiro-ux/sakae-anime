<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The floor gives way.", "A hand reaches down.", "We jump as one."];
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
  <h1>Mosh Pit</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C2x1302" d="M-407 -173L-47 127L408 -154"/></defs>
      <g class="matrix">
        <path d="M0 -242 23 -109 98 -221 65 -90 180 -162 96 -56 230 -75 110 -12 241 25 106 34 210 121 82 74 142 196 45 101 50 237 0 111 -50 237 -45 101 -142 196 -82 74 -210 121 -106 34 -241 25 -110 -12 -230 -75 -96 -56 -180 -162 -65 -90 -98 -221 -23 -109Z" fill="var(--shade)" stroke="none" stroke-width="0" />
        <g class="beat"><text x="0" y="117" text-anchor="middle" textLength="515" lengthAdjust="spacingAndGlyphs" font-size="311" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 117)" >GO</text></g>
        <use href="#C2x1302" fill="none" stroke="var(--light)" stroke-width="82" stroke-linecap="round"/>
        <text font-size="55" fill="var(--ink)" dy="18.5">
          <textPath href="#C2x1302" startOffset="-9%">
            {pages[page].toUpperCase()}　LET GO　LET GO　LET GO　LET GO　LET GO　LET GO　LET GO　LET GO
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="7.456s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p aria-live="polite">{notes?'The beat doubles after the break.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(75.9% 0.137 217.0); --paper: oklch(15.9% 0.029 265.8); --ink: oklch(97.0% 0.026 93.0); --spot: oklch(71.1% 0.232 304.0); --shade: oklch(91.5% 0.224 115.5);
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
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0} figure {transition:none}
  article {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:var(--spot);rotate:-5deg}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,5.4vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    article {grid-template-areas:"head groove" "text groove" "action groove";grid-template-columns:42fr 58fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(6.5vw,11dvh)}
    p {font-size:min(3.15vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.065s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:scale(1.3)}}
    @supports (animation-timeline:scroll()){
      .matrix {animation:travel both linear;animation-timeline:scroll(root block)}
      @keyframes travel {50%{transform:scale(1.45) translateX(-9%)}to{transform:rotate(-22deg) scale(1.82)}}
    }
  }
  
text{fill:var(--paper)}
</style>
