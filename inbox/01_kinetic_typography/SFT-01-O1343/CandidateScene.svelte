<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>On Repeat</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1343" d="M-393 221L-177 -219L55 193L303 -193"/></defs>
      <g class="matrix"><circle cx="203" cy="-109" r="94" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-184" cy="132" r="73" fill="var(--ink)" stroke="none" stroke-width="0"/>
        <rect x="-318" y="-191" width="648" height="388" rx="2" fill="var(--spot)" stroke="none" stroke-width="0" />
        <g class="beat">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*153)+' '+(j*0)+')'}><circle cx="-232" cy="42" r="79" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        <use href="#C1x1343" fill="none" stroke="var(--ink)" stroke-width="90" stroke-linecap="round"/>
        <text font-size="60" fill="var(--paper)" dy="20.0">
          <textPath href="#C1x1343" startOffset="-9%">
            {remix?'ON REPEAT　ON REPEAT　ON REPEAT　ON REPEAT　ON REPEAT　ON REPEAT　ON REPEAT　ON REPEAT':'DA DA DA　DA DA DA　DA DA DA　DA DA DA　DA DA DA　DA DA DA　DA DA DA　DA DA DA'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="11.351s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>111 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(89.4% 0.079 39.0); --paper: oklch(45.4% 0.186 285.8); --ink: oklch(97.0% 0.027 119.3); --spot: oklch(91.5% 0.168 122.5); --shade: oklch(22.9% 0.019 259.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translateY(-61px) scale(1.17);filter:hue-rotate(229deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,7vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    main {grid-template-areas:"groove groove" "head text" "head action";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.622s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translateX(48px)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{text-transform:uppercase}
figure{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border-radius:0 50%}svg{rotate:13deg} h1{font-style:italic}
</style>
