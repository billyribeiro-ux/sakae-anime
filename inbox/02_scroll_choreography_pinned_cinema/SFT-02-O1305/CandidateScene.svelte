<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The first pair turns.", "Two shadows join them.", "A circle closes."];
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
  <h1>Last Waltz</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C2x1305" d="M-356 -114Q-94 309 313 -72"/></defs>
      <g class="matrix">
        {#each Array.from({length:119},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<circle cx="0" cy="0" r="212" fill="var(--spot)" stroke="none" stroke-width="0"/>
        <g class="beat">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*120.0)+' 0 0)'}><ellipse cx="0" cy="-94" rx="73" ry="143" fill="var(--shade)" stroke="var(--paper)" stroke-width="6"/></g>
        {/each}</g>
        <use href="#C2x1305" fill="none" stroke="var(--ink)" stroke-width="106" stroke-linecap="round"/>
        <text font-size="70" fill="var(--paper)" dy="23.0">
          <textPath href="#C2x1305" startOffset="-9%">
            {pages[page].toUpperCase()}　one two three　one two three　one two three　one two three　one two three　one two three　one two three　one two three
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="16.154s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p aria-live="polite">{notes?'A waltz steps forward on one.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(88.6% 0.118 84.7); --paper: oklch(17.8% 0.046 271.3); --ink: oklch(92.9% 0.043 81.5); --spot: oklch(61.9% 0.204 26.4); --shade: oklch(42.6% 0.119 345.7);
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
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0} figure {transition:none}
  article {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-radius:50%;background:radial-gradient(ellipse,var(--shade),transparent 71%)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,5.4vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    article {grid-template-areas:"head action" "groove groove" "text text";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(6vw,11dvh)}
    p {font-size:min(3.15vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 2.308s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translateY(-61px)}}
    @supports (animation-timeline:scroll()){
      .matrix {animation:travel both linear;animation-timeline:scroll(root block)}
      @keyframes travel {50%{transform:scale(1.45) translateX(-9%)}to{transform:rotate(-22deg) scale(1.82)}}
    }
  }
  
</style>
