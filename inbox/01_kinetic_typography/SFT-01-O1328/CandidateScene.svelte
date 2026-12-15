<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Code Beat</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1328" d="M-315 -193H341V72H-337V202H313"/></defs>
      <g class="matrix">
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*77)+')'}><path d="M-384 -272H397" fill="none" stroke="var(--shade)" stroke-width="9" /></g>
        {/each}
        <g class="beat"><text x="0" y="-39" text-anchor="middle" textLength="368" lengthAdjust="spacingAndGlyphs" font-size="169" fill="var(--spot)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 -39)" >01</text></g>
        <use href="#C1x1328" fill="none" stroke="var(--ink)" stroke-width="90" stroke-linecap="round"/>
        <text font-size="60" fill="var(--paper)" dy="20.0">
          <textPath href="#C1x1328" startOffset="-9%">
            {remix?'CODE BEAT　CODE BEAT　CODE BEAT　CODE BEAT　CODE BEAT　CODE BEAT　CODE BEAT　CODE BEAT':'01 + 10　01 + 10　01 + 10　01 + 10　01 + 10　01 + 10　01 + 10　01 + 10'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="9.844s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>128 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(54.7% 0.203 256.4); --paper: oklch(16.2% 0.026 183.0); --ink: oklch(88.4% 0.062 147.1); --spot: oklch(84.2% 0.223 109.6); --shade: oklch(52.1% 0.064 182.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translate(-15px,47px) scale(.81) scale(1.17);filter:hue-rotate(154deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;outline:1px solid;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px}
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
    .beat {animation:pulse 1.406s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:rotate(31deg) skewX(7deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{text-transform:uppercase}
</style>
