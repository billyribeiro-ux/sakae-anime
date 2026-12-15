<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { prefersReducedMotion } from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{remix}}>
  
  <h1>Lift Music</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C1x1326" d="M-292 262V-172Q-292 -222 -236 -222H261V238"/></defs>
      <g class="matrix">
        {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*78)+' '+(j*0)+')'}><rect x="-450" y="-340" width="39" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
        <g class="beat"><path d="M-129 61L0 -119L129 61Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        <use href="#C1x1326" fill="none" stroke="var(--ink)" stroke-width="74" stroke-linecap="round"/>
        <text font-size="50" fill="var(--paper)" dy="17.0">
          <textPath href="#C1x1326" startOffset="-9%">
            {remix?'LIFT MUSIC　LIFT MUSIC　LIFT MUSIC　LIFT MUSIC　LIFT MUSIC　LIFT MUSIC　LIFT MUSIC　LIFT MUSIC':'UP • DOWN　UP • DOWN　UP • DOWN　UP • DOWN　UP • DOWN　UP • DOWN　UP • DOWN　UP • DOWN'}
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="14.157s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p>89 bpm</p>
  <footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?'Original mix':'Dub mix'}</button></footer>
  
</main>
<style>
  main { --light:oklch(83.4% 0.181 73.8); --paper: oklch(24.1% 0.005 163.7); --ink: oklch(97.0% 0.021 98.6); --spot: oklch(61.6% 0.178 36.8); --shade: oklch(70.6% 0.028 144.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .remix .matrix {transform:translateX(48px) scale(1.17);filter:hue-rotate(144deg)}
  .remix button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "groove" "text" "action";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;border-block:1px solid}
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
    .beat {animation:pulse 2.022s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:translate(33px,-28px)}}
    .matrix {transition:transform .87s,filter .55s}
  }
  
</style>
