<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Torch Song</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1341" d="M-411 -107Q-109 179 435 -120"/></defs>
      <g class="matrix">
        {#each Array.from({length:117},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<circle cx="0" cy="0" r="191" fill="var(--shade)" stroke="none" stroke-width="0"/>
        <g class="beat"><path d="M-111 134L39 -213Q67 -53 118 139Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        <use href="#C1x1341" fill="none" stroke="var(--light)" stroke-width="74" stroke-linecap="round"/>
        <text font-size="50" fill="var(--ink)" dy="17.0">
          <textPath href="#C1x1341" startOffset="-9%">
            {remix?'TORCH SONG　TORCH SONG　TORCH SONG　TORCH SONG　TORCH SONG　TORCH SONG　TORCH SONG　TORCH SONG':'hold the line　hold the line　hold the line　hold the line　hold the line　hold the line　hold the line　hold the line'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="21.000s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>60 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(92.6% 0.127 57.7); --paper: oklch(20.6% 0.047 343.9); --ink: oklch(91.6% 0.106 48.8); --spot: oklch(64.8% 0.224 7.2); --shade: oklch(44.8% 0.102 26.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:rotate(31deg) skewX(7deg) scale(1.17);filter:hue-rotate(219deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-radius:50%;background:radial-gradient(ellipse,var(--shade),transparent 71%)}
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
    .beat {animation:pulse 3.000s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:skewX(-16deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{font-style:italic}
text{fill:var(--paper)}
</style>
