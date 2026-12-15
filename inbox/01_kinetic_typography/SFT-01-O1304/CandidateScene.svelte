<script lang="ts">
  import '@fontsource-variable/newsreader';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Gilt Edge</h1>
  <figure>
    <svg role="img" aria-label="Art Folio" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1304" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="-5" text-anchor="middle" textLength="362" lengthAdjust="spacingAndGlyphs" font-size="265" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 -5)" >Art</text><text x="0" y="162" text-anchor="middle" textLength="615" lengthAdjust="spacingAndGlyphs" font-size="178" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 162)" >Folio</text>
        </mask>
      </defs>
      <ellipse cx="0" cy="0" rx="229" ry="262" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="147" cy="147" r="79" fill="var(--spot)" stroke="none" stroke-width="0"/>
      <g mask="url(#C1x1304)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:24},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="-5" text-anchor="middle" textLength="362" lengthAdjust="spacingAndGlyphs" font-size="265" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 -5)" >Art</text><text x="0" y="162" text-anchor="middle" textLength="615" lengthAdjust="spacingAndGlyphs" font-size="178" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 162)" >Folio</text></g>
    </svg>
  </figure>
  <aside>
    <p>A ribbon of gold crosses a proof.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.0% 0.055 117.4); --paper: oklch(26.3% 0.026 77.8); --ink: oklch(97.0% 0.036 97.9); --spot: oklch(82.9% 0.101 86.2); --shade: oklch(61.7% 0.134 57.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1304 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;outline:1px solid;outline-offset:-1rem}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(6px,9px)}
  .print {translate:var(--pressC1x1304) -9px}
  .lift .register {transform:translate(-54px,36px) rotate(8deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"rail type" "rail print" "rail print";grid-template-columns:29fr 71fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(7vw,11dvh)}
    aside {flex-direction:column;align-items:stretch;justify-content:space-around}
    p {font-size:min(2.85vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 4.24s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1304:-174px;transform:scaleX(.73)}}
  }
  
.register text{stroke:var(--paper);stroke-width:8px}.register{transform:translate(2px,6px)}
</style>
