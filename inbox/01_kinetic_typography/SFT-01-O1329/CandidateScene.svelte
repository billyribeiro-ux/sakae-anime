<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Petal Tone</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1329" d="M-391 -106C-222 -143 -190 104 -58 163Q197 288 357 -123"/></defs>
      <g class="matrix">
        <g transform="translate(-81 -31)">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--shade)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g>
        <g class="beat"><circle cx="0" cy="0" r="113" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        <use href="#C1x1329" fill="none" stroke="var(--light)" stroke-width="98" stroke-linecap="round"/>
        <text font-size="65" fill="var(--ink)" dy="21.5">
          <textPath href="#C1x1329" startOffset="-9%">
            {remix?'PETAL TONE　PETAL TONE　PETAL TONE　PETAL TONE　PETAL TONE　PETAL TONE　PETAL TONE　PETAL TONE':'la la lilac　la la lilac　la la lilac　la la lilac　la la lilac　la la lilac　la la lilac　la la lilac'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="14.483s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>87 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(78.0% 0.111 0.6); --paper: oklch(88.7% 0.016 41.1); --ink: oklch(26.3% 0.050 349.6); --spot: oklch(43.4% 0.162 16.1); --shade: oklch(67.1% 0.095 43.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translate(33px,-28px) scale(1.17);filter:hue-rotate(159deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-radius:50% 0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%)}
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
    .beat {animation:pulse 2.069s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:scaleX(.73)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
