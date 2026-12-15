<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Bird Call</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1340" d="M-253 168Q-334 -108 -4 -204Q327 -211 292 78"/></defs>
      <g class="matrix">
        <path d="M-252 -309V320M-406 136H407" fill="none" stroke="var(--shade)" stroke-width="21" />
        <g class="beat"><ellipse cx="0" cy="10" rx="131" ry="96" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="64" cy="-26" r="18" fill="var(--ink)" stroke="none" stroke-width="0"/><path d="M125 -39L198 -11L112 6Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        <use href="#C1x1340" fill="none" stroke="var(--ink)" stroke-width="106" stroke-linecap="round"/>
        <text font-size="70" fill="var(--paper)" dy="23.0">
          <textPath href="#C1x1340" startOffset="-9%">
            {remix?'BIRD CALL　BIRD CALL　BIRD CALL　BIRD CALL　BIRD CALL　BIRD CALL　BIRD CALL　BIRD CALL':'a little wren　a little wren　a little wren　a little wren　a little wren　a little wren　a little wren　a little wren'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="15.366s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>82 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(78.0% 0.121 7.6); --paper: oklch(17.8% 0.064 310.8); --ink: oklch(90.5% 0.023 55.5); --spot: oklch(72.8% 0.140 14.4); --shade: oklch(65.0% 0.139 300.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:scale(1.3) scale(1.17);filter:hue-rotate(214deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:linear-gradient(19deg,var(--shade),transparent 47%)}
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
    .beat {animation:pulse 2.195s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translateY(-61px)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
