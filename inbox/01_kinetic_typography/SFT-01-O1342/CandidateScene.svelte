<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Spin Class</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1342" d="M-230 176A229 210 0 1 1 207 166"/></defs>
      <g class="matrix">
        {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*48)+' '+(j*0)+')'}><rect x="-227" y="-257" width="15" height="513" rx="2" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
        <g class="beat"><circle cx="0" cy="0" r="144" fill="var(--spot)" stroke="none" stroke-width="0"/><text x="0" y="74" text-anchor="middle" textLength="181" lengthAdjust="spacingAndGlyphs" font-size="206" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 74)" >IX</text></g>
        <use href="#C1x1342" fill="none" stroke="var(--ink)" stroke-width="82" stroke-linecap="round"/>
        <text font-size="55" fill="var(--paper)" dy="18.5">
          <textPath href="#C1x1342" startOffset="-9%">
            {remix?'SPIN CLASS　SPIN CLASS　SPIN CLASS　SPIN CLASS　SPIN CLASS　SPIN CLASS　SPIN CLASS　SPIN CLASS':'Rondo No. IX　Rondo No. IX　Rondo No. IX　Rondo No. IX　Rondo No. IX　Rondo No. IX　Rondo No. IX　Rondo No. IX'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="12.727s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>99 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(97.0% 0.055 95.4); --paper: oklch(92.0% 0.026 79.6); --ink: oklch(31.8% 0.021 44.8); --spot: oklch(53.3% 0.097 45.5); --shade: oklch(76.7% 0.065 80.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:scaleX(.73) scale(1.17);filter:hue-rotate(224deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"groove" "head" "text" "action";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:linear-gradient(153deg,var(--shade) 27%,transparent 27%)}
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
    .beat {animation:pulse 1.818s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:rotate(66deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
