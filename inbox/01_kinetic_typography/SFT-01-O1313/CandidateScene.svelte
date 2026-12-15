<script lang="ts">
  import '@fontsource-variable/unbounded';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Crash Test</h1>
  <figure>
    <svg role="img" aria-label="NO GO" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1313" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="-17" text-anchor="middle" textLength="614" lengthAdjust="spacingAndGlyphs" font-size="315" fill="white" stroke="none" stroke-width="0" transform="rotate(-9 0 -17)" >NO</text><text x="0" y="199" text-anchor="middle" textLength="621" lengthAdjust="spacingAndGlyphs" font-size="315" fill="white" stroke="none" stroke-width="0" transform="rotate(8 0 199)" >GO</text>
        </mask>
      </defs>
      <path d="M-310 -229L303 219M316 -211L-289 244" fill="none" stroke="var(--shade)" stroke-width="69" />
      <g mask="url(#C1x1313)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><g transform="rotate(31)">{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*42)+' '+(j*0)+')'}><rect x="-450" y="-340" width="21" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g>
      </g>
      <g class="register"><text x="0" y="-17" text-anchor="middle" textLength="614" lengthAdjust="spacingAndGlyphs" font-size="315" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-9 0 -17)" >NO</text><text x="0" y="199" text-anchor="middle" textLength="621" lengthAdjust="spacingAndGlyphs" font-size="315" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(8 0 199)" >GO</text></g>
    </svg>
  </figure>
  <aside>
    <p>Hazard stripes split at the fold.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(77.9% 0.164 253.0); --paper: oklch(17.9% 0.035 301.8); --ink: oklch(97.0% 0.031 129.0); --spot: oklch(73.1% 0.279 340.0); --shade: oklch(93.5% 0.269 151.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1313 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:var(--paper)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(5px,9px)}
  .print {translate:var(--pressC1x1313) 0px}
  .lift .register {transform:translate(-45px,0px) rotate(-10deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"type rail" "print print" "print print";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    aside {align-self:center}
    p {font-size:min(1.9vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 4.60s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1313:-142px;transform:rotate(31deg) skewX(7deg)}}
  }
  svg{font-style:italic}
svg{rotate:7deg}
</style>
