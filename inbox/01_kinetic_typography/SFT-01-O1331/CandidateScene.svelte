<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Deep Ink</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1331" d="M-319 209L-127 -189L128 165L328 -192"/></defs>
      <g class="matrix">
        {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
        <g class="beat"><rect x="-238" y="-226" width="454" height="464" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <use href="#C1x1331" fill="none" stroke="var(--ink)" stroke-width="74" stroke-linecap="round"/>
        <text font-size="50" fill="var(--paper)" dy="17.0">
          <textPath href="#C1x1331" startOffset="-9%">
            {remix?'DEEP INK　DEEP INK　DEEP INK　DEEP INK　DEEP INK　DEEP INK　DEEP INK　DEEP INK':'READ IT OUT　READ IT OUT　READ IT OUT　READ IT OUT　READ IT OUT　READ IT OUT　READ IT OUT　READ IT OUT'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="11.150s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>113 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(87.4% 0.101 3.0); --paper: oklch(43.4% 0.237 249.8); --ink: oklch(97.0% 0.034 83.3); --spot: oklch(89.5% 0.214 86.5); --shade: oklch(20.9% 0.024 223.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:rotate(31deg) skewX(7deg) scale(1.17);filter:hue-rotate(169deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-bottom:6dvh solid var(--shade)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,7vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    main {grid-template-areas:"head action" "groove groove" "text text";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(6vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.593s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:skewX(-16deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{text-transform:uppercase}
</style>
