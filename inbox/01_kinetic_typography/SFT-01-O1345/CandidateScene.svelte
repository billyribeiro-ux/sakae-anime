<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Power Chord</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1345" d="M-362 197L-77 -189L121 166L367 -210"/></defs>
      <g class="matrix">
        {#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*36.0)+' 0 0)'}><rect x="-25" y="-265" width="51" height="219" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
        <g class="beat"><circle cx="8" cy="-9" r="155" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="8" cy="-9" r="75" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        <use href="#C1x1345" fill="none" stroke="var(--ink)" stroke-width="106" stroke-linecap="round"/>
        <text font-size="70" fill="var(--paper)" dy="23.0">
          <textPath href="#C1x1345" startOffset="-9%">
            {remix?'POWER CHORD　POWER CHORD　POWER CHORD　POWER CHORD　POWER CHORD　POWER CHORD　POWER CHORD　POWER CHORD':'TURN IT UP　TURN IT UP　TURN IT UP　TURN IT UP　TURN IT UP　TURN IT UP　TURN IT UP　TURN IT UP'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="7.925s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>159 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(71.9% 0.178 237.0); --paper: oklch(64.3% 0.254 38.5); --ink: oklch(15.5% 0.023 297.5); --spot: oklch(93.6% 0.037 91.3); --shade: oklch(27.1% 0.122 317.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:rotate(66deg) scale(1.17);filter:hue-rotate(239deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"groove" "head" "text" "action";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:var(--paper);outline:9px solid var(--spot);outline-offset:-12px}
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
    .beat {animation:pulse 1.132s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translate(-15px,47px) scale(.81)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{font-style:italic}
</style>
