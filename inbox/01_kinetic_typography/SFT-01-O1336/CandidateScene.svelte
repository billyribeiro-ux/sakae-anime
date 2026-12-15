<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Radar Love</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1336" d="M-247 137A241 242 0 1 1 204 150"/></defs>
      <g class="matrix">
        {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <circle r={18+j*28} stroke="var(--shade)" stroke-width="2" fill="none"/>
        {/each}<path d="M-368 0H369M0 -297V296" fill="none" stroke="var(--ink)" stroke-width="4" />
        <g class="beat"><path d="M0 0L288 -79L219 -202Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        <use href="#C1x1336" fill="none" stroke="var(--ink)" stroke-width="74" stroke-linecap="round"/>
        <text font-size="50" fill="var(--paper)" dy="17.0">
          <textPath href="#C1x1336" startOffset="-9%">
            {remix?'RADAR LOVE　RADAR LOVE　RADAR LOVE　RADAR LOVE　RADAR LOVE　RADAR LOVE　RADAR LOVE　RADAR LOVE':'ONE PING　ONE PING　ONE PING　ONE PING　ONE PING　ONE PING　ONE PING　ONE PING'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="10.161s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>124 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(59.7% 0.258 254.4); --paper: oklch(21.2% 0.033 181.0); --ink: oklch(93.4% 0.079 145.1); --spot: oklch(89.2% 0.284 107.6); --shade: oklch(57.1% 0.082 180.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translateX(48px) scale(1.17);filter:hue-rotate(194deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"groove" "head" "text" "action";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,7vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    main {grid-template-areas:"groove head" "groove text" "groove action";grid-template-columns:61fr 39fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(6vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.452s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translate(33px,-28px)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{text-transform:uppercase}
</style>
