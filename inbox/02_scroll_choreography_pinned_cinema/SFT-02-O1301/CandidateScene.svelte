<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["Strike a rail.", "Listen for the bridge.", "Leave it humming."];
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
  <h1>Steel Voice</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C2x1301" d="M-338 113Q-188 -197 -86 -41T342 -171"/></defs>
      <g class="matrix">
        {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*51)+' '+(j*0)+')'}><rect x="-450" y="-340" width="25" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
        <g class="beat">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <circle r={18+j*36} stroke="var(--spot)" stroke-width="16" fill="none"/>
        {/each}</g>
        <use href="#C2x1301" fill="none" stroke="var(--ink)" stroke-width="74" stroke-linecap="round"/>
        <text font-size="50" fill="var(--paper)" dy="17.0">
          <textPath href="#C2x1301" startOffset="-9%">
            {pages[page].toUpperCase()}　metal to air　metal to air　metal to air　metal to air　metal to air　metal to air　metal to air　metal to air
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="12.353s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p aria-live="polite">{notes?'The bridge holds the longest note.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(96.6% 0.067 133.4); --paper: oklch(91.3% 0.034 314.3); --ink: oklch(19.2% 0.057 316.5); --spot: oklch(54.5% 0.232 296.7); --shade: oklch(78.0% 0.068 334.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0} figure {transition:none}
  article {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:linear-gradient(25deg,var(--light),transparent)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,5.4vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    article {grid-template-areas:"groove head" "groove text" "groove action";grid-template-columns:61fr 39fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(6vw,11dvh)}
    p {font-size:min(3.15vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.765s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translate(33px,-28px)}}
    @supports (animation-timeline:scroll()){
      .matrix {animation:travel both linear;animation-timeline:scroll(root block)}
      @keyframes travel {50%{transform:scale(1.45) translateX(-9%)}to{transform:rotate(-22deg) scale(1.82)}}
    }
  }
  
</style>
