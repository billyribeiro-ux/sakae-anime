<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Soft Drum</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1338" d="M-314 -167C-187 128 137 166 336 -95"/></defs>
      <g class="matrix">
        <ellipse cx="0" cy="0" rx="229" ry="181" fill="var(--shade)" stroke="none" stroke-width="0"/>
        <g class="beat"><circle cx="12" cy="43" r="153" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-82" cy="-106" r="67" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        <use href="#C1x1338" fill="none" stroke="var(--ink)" stroke-width="90" stroke-linecap="round"/>
        <text font-size="60" fill="var(--paper)" dy="20.0">
          <textPath href="#C1x1338" startOffset="-9%">
            {remix?'SOFT DRUM　SOFT DRUM　SOFT DRUM　SOFT DRUM　SOFT DRUM　SOFT DRUM　SOFT DRUM　SOFT DRUM':'ton • ton　ton • ton　ton • ton　ton • ton　ton • ton　ton • ton　ton • ton　ton • ton'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="17.260s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>73 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(87.9% 0.095 94.2); --paper: oklch(96.7% 0.032 108.5); --ink: oklch(32.9% 0.021 231.0); --spot: oklch(52.9% 0.182 65.5); --shade: oklch(64.4% 0.038 205.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translate(-15px,47px) scale(.81) scale(1.17);filter:hue-rotate(204deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-block:1px solid}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,7vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    main {grid-template-areas:"groove groove" "head text" "head action";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 2.466s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:rotate(31deg) skewX(7deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  svg{rotate:-22deg}
</style>
