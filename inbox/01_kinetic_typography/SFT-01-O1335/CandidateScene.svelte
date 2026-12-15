<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Lute Study</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1335" d="M-377 -167Q0 172 371 -183"/></defs>
      <g class="matrix">
        {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*45)+')'}><path d="M-385 -117H385" fill="none" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}
        <g class="beat"><ellipse cx="51" cy="63" rx="127" ry="175" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="49" cy="94" r="76" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        <use href="#C1x1335" fill="none" stroke="var(--light)" stroke-width="106" stroke-linecap="round"/>
        <text font-size="70" fill="var(--ink)" dy="23.0">
          <textPath href="#C1x1335" startOffset="-9%">
            {remix?'LUTE STUDY　LUTE STUDY　LUTE STUDY　LUTE STUDY　LUTE STUDY　LUTE STUDY　LUTE STUDY　LUTE STUDY':'Allegro　Allegro　Allegro　Allegro　Allegro　Allegro　Allegro　Allegro'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="11.667s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>108 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(96.3% 0.071 126.4); --paper: oklch(89.7% 0.019 99.7); --ink: oklch(24.4% 0.018 328.4); --spot: oklch(45.6% 0.149 50.6); --shade: oklch(43.1% 0.081 277.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:rotate(66deg) scale(1.17);filter:hue-rotate(189deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border:9px double var(--shade);border-radius:6rem 0}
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
    .beat {animation:pulse 1.667s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translate(-15px,47px) scale(.81)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
