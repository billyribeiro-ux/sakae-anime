<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Portal Type</h1>
  <figure>
    <svg role="img" aria-label="IN OUT" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1317" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="-121" y="-32" text-anchor="middle" textLength="356" lengthAdjust="spacingAndGlyphs" font-size="214" fill="white" stroke="none" stroke-width="0" transform="rotate(0 -121 -32)" >IN</text><text x="0" y="219" text-anchor="middle" textLength="601" lengthAdjust="spacingAndGlyphs" font-size="259" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 219)" >OUT</text>
        </mask>
      </defs>
      <rect x="-269" y="-255" width="325" height="509" rx="9" fill="var(--spot)" stroke="none" stroke-width="0" /><rect x="135" y="-258" width="146" height="516" rx="4" fill="var(--light)" stroke="none" stroke-width="0" />
      {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*-24)+')'}><path d="M-309 231H272" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}
      <g mask="url(#C1x1317)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><path d="M-263 317L158 -344H403L118 352Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      </g>
      <g class="register"><text x="-121" y="-32" text-anchor="middle" textLength="356" lengthAdjust="spacingAndGlyphs" font-size="214" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 -121 -32)" >IN</text><text x="0" y="219" text-anchor="middle" textLength="601" lengthAdjust="spacingAndGlyphs" font-size="259" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 219)" >OUT</text></g>
    </svg>
  </figure>
  <aside>
    <p>Sunlight crosses a concrete doorway.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(85.4% 0.181 52.8); --paper: oklch(94.6% 0.045 59.3); --ink: oklch(35.0% 0.025 44.9); --spot: oklch(58.3% 0.117 52.9); --shade: oklch(66.3% 0.045 49.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1317 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:var(--paper);border-bottom:3rem solid var(--shade)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(4px,13px)}
  .print {translate:var(--pressC1x1317) 4px}
  .lift .register {transform:translate(-41px,-16px) rotate(-18deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"print type" "print rail" "print rail";grid-template-columns:59fr 41fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.3vw,11dvh)}
    aside {flex-direction:column;align-items:stretch;justify-content:space-around}
    p {font-size:min(3vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 3.16s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1317:-142px;transform:rotate(66deg)}}
  }
  
figure{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border-radius:50% 50% 0 0}svg{rotate:8deg}
</style>
