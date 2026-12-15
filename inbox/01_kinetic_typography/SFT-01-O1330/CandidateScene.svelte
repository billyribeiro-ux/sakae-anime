<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Mirror Dub</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1330" d="M-359 115C-162 -383 166 376 368 -109"/></defs>
      <g class="matrix">
        {#each Array.from({length:23},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*15.652)+' 0 0)'}><ellipse cx="0" cy="0" rx="299" ry="57" fill="none" stroke="var(--spot)" stroke-width="4"/></g>
        {/each}
        <g class="beat"><circle cx="-119" cy="-102" r="113" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="131" cy="87" r="104" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        <use href="#C1x1330" fill="none" stroke="var(--ink)" stroke-width="106" stroke-linecap="round"/>
        <text font-size="70" fill="var(--paper)" dy="23.0">
          <textPath href="#C1x1330" startOffset="-9%">
            {remix?'MIRROR DUB　MIRROR DUB　MIRROR DUB　MIRROR DUB　MIRROR DUB　MIRROR DUB　MIRROR DUB　MIRROR DUB':'back to back　back to back　back to back　back to back　back to back　back to back　back to back　back to back'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="11.887s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>106 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(93.1% 0.123 227.3); --paper: oklch(22.7% 0.078 325.9); --ink: oklch(97.0% 0.022 233.8); --spot: oklch(92.4% 0.124 234.7); --shade: oklch(70.4% 0.195 351.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:scale(1.3) scale(1.17);filter:hue-rotate(164deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"groove" "head" "text" "action";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:conic-gradient(var(--paper),var(--shade),var(--spot),var(--paper));border-radius:50%}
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
    .beat {animation:pulse 1.698s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translateY(-61px)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
