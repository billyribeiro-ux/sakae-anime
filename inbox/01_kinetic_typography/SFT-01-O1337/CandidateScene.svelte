<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Cross Beam</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1337" d="M-323 82Q-239 -169 -9 -93T291 -115"/></defs>
      <g class="matrix">
        <path d="M-326 241L-74 -234H68L267 216Z" fill="var(--shade)" stroke="none" stroke-width="0" />
        <g class="beat"><path d="M-324 -177L281 112" fill="none" stroke="var(--spot)" stroke-width="51" /></g>
        <use href="#C1x1337" fill="none" stroke="var(--ink)" stroke-width="82" stroke-linecap="round"/>
        <text font-size="55" fill="var(--paper)" dy="18.5">
          <textPath href="#C1x1337" startOffset="-9%">
            {remix?'CROSS BEAM　CROSS BEAM　CROSS BEAM　CROSS BEAM　CROSS BEAM　CROSS BEAM　CROSS BEAM　CROSS BEAM':'clang clang　clang clang　clang clang　clang clang　clang clang　clang clang　clang clang　clang clang'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="13.125s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>96 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(83.4% 0.130 80.8); --paper: oklch(89.0% 0.029 92.5); --ink: oklch(26.9% 0.005 97.6); --spot: oklch(48.3% 0.115 41.7); --shade: oklch(70.9% 0.069 98.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:rotate(-19deg) scale(1.17);filter:hue-rotate(199deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:linear-gradient(50deg,var(--paper) 51%,var(--light) 51%)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,7vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    main {grid-template-areas:"head groove" "text groove" "action groove";grid-template-columns:42fr 58fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(6.5vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.875s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:scale(1.3)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
