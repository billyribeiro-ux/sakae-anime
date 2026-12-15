<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Candy Pop</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1339" d="M-362 131C-132 -260 136 2 372 -135"/></defs>
      <g class="matrix">
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*67)+' '+(j*75)+')'}><ellipse cx="-216" cy="-273" rx="248" ry="26" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}
        <g class="beat"><path d="M66 -127 122 -71 201 -71 201 8 257 64 201 120 201 199 122 199 66 255 10 199 -69 199 -69 120 -125 64 -69 8 -69 -71 10 -71Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        <use href="#C1x1339" fill="none" stroke="var(--ink)" stroke-width="98" stroke-linecap="round"/>
        <text font-size="65" fill="var(--paper)" dy="21.5">
          <textPath href="#C1x1339" startOffset="-9%">
            {remix?'CANDY POP　CANDY POP　CANDY POP　CANDY POP　CANDY POP　CANDY POP　CANDY POP　CANDY POP':'sugar rush　sugar rush　sugar rush　sugar rush　sugar rush　sugar rush　sugar rush　sugar rush'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="10.244s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>123 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(89.1% 0.113 176.3); --paper: oklch(87.2% 0.054 286.6); --ink: oklch(19.6% 0.069 285.1); --spot: oklch(51.0% 0.226 312.9); --shade: oklch(48.6% 0.200 261.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translate(33px,-28px) scale(1.17);filter:hue-rotate(209deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"groove" "head" "text" "action";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:linear-gradient(43deg,var(--shade),var(--spot));border-radius:20rem 20rem 0 0}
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
    .beat {animation:pulse 1.463s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:scaleX(.73)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
