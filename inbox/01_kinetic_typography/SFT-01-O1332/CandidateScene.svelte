<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Crush It</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1332" d="M-429 76L-45 -101L145 72L431 -57"/></defs>
      <g class="matrix">
        <path d="M0 -242 20 -109 87 -226 58 -94 163 -179 89 -67 217 -108 107 -30 241 -22 111 10 233 66 99 49 193 146 75 82 127 206 40 104 44 238 0 111 -44 238 -40 104 -127 206 -75 82 -193 146 -99 49 -233 66 -111 10 -241 -22 -107 -30 -217 -108 -89 -67 -163 -179 -58 -94 -87 -226 -20 -109Z" fill="var(--shade)" stroke="none" stroke-width="0" />
        <g class="beat"><text x="27" y="132" text-anchor="middle" textLength="341" lengthAdjust="spacingAndGlyphs" font-size="332" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 27 132)" >!!</text></g>
        <use href="#C1x1332" fill="none" stroke="var(--light)" stroke-width="82" stroke-linecap="round"/>
        <text font-size="55" fill="var(--ink)" dy="18.5">
          <textPath href="#C1x1332" startOffset="-9%">
            {remix?'CRUSH IT　CRUSH IT　CRUSH IT　CRUSH IT　CRUSH IT　CRUSH IT　CRUSH IT　CRUSH IT':'BAM • BAM　BAM • BAM　BAM • BAM　BAM • BAM　BAM • BAM　BAM • BAM　BAM • BAM　BAM • BAM'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="8.025s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>157 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(78.9% 0.137 250.0); --paper: oklch(48.2% 0.221 303.2); --ink: oklch(97.0% 0.018 123.8); --spot: oklch(97.0% 0.175 128.1); --shade: oklch(67.6% 0.212 18.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:scaleX(.73) scale(1.17);filter:hue-rotate(174deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:var(--spot);rotate:-6deg}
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
    .beat {animation:pulse 1.146s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:rotate(66deg)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  h1{text-transform:uppercase;rotate:4deg}
figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}
</style>
