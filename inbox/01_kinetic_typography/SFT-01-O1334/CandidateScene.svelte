<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Night Car</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1334" d="M-406 87Q-6 190 411 98"/></defs>
      <g class="matrix">
        {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--shade)"/>
        {/each}{#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
        <g class="beat"><rect x="-142" y="-58" width="286" height="147" rx="36" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="-81" cy="108" r="49" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="91" cy="108" r="49" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        <use href="#C1x1334" fill="none" stroke="var(--ink)" stroke-width="98" stroke-linecap="round"/>
        <text font-size="65" fill="var(--paper)" dy="21.5">
          <textPath href="#C1x1334" startOffset="-9%">
            {remix?'NIGHT CAR　NIGHT CAR　NIGHT CAR　NIGHT CAR　NIGHT CAR　NIGHT CAR　NIGHT CAR　NIGHT CAR':'taxi taxi　taxi taxi　taxi taxi　taxi taxi　taxi taxi　taxi taxi　taxi taxi　taxi taxi'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="16.364s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>77 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(89.6% 0.109 88.7); --paper: oklch(18.8% 0.042 275.3); --ink: oklch(93.9% 0.040 85.5); --spot: oklch(62.9% 0.188 30.4); --shade: oklch(43.6% 0.110 349.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:skewX(-16deg) scale(1.17);filter:hue-rotate(184deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,7vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    main {grid-template-areas:"head text" "groove groove" "groove groove" "action action";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr 1fr auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(5.8vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 2.338s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:rotate(-19deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{font-style:italic}
</style>
