<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Wind Bell</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1327" d="M-411 78Q-193 -142 0 33T400 -54"/></defs>
      <g class="matrix">
        <circle cx="143" cy="-89" r="122" fill="var(--spot)" stroke="none" stroke-width="0"/>
        <g class="beat">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*111)+' '+(j*0)+')'}><ellipse cx="-112" cy="69" rx="52" ry="186" fill="none" stroke="var(--shade)" stroke-width="7"/></g>
        {/each}</g>
        <use href="#C1x1327" fill="none" stroke="var(--light)" stroke-width="82" stroke-linecap="round"/>
        <text font-size="55" fill="var(--ink)" dy="18.5">
          <textPath href="#C1x1327" startOffset="-9%">
            {remix?'WIND BELL　WIND BELL　WIND BELL　WIND BELL　WIND BELL　WIND BELL　WIND BELL　WIND BELL':'listen again　listen again　listen again　listen again　listen again　listen again　listen again　listen again'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="20.323s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>62 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(87.9% 0.086 87.2); --paper: oklch(29.6% 0.016 242.9); --ink: oklch(93.8% 0.032 140.5); --spot: oklch(77.0% 0.158 58.9); --shade: oklch(68.9% 0.035 179.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:rotate(-19deg) scale(1.17);filter:hue-rotate(149deg)}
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
    main {grid-template-areas:"groove groove" "head text" "head action";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(4.25vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 2.903s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:scale(1.3)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{font-style:italic}
text{fill:var(--paper)}
</style>
