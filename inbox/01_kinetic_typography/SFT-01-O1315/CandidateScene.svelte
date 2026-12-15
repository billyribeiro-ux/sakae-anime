<script lang="ts">
  import '@fontsource-variable/newsreader';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Type Rule</h1>
  <figure>
    <svg role="img" aria-label="serif" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1315" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="78" text-anchor="middle" textLength="571" lengthAdjust="spacingAndGlyphs" font-size="275" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 78)" >serif</text>
        </mask>
      </defs>
      {#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*57)+' '+(j*0)+')'}><path d="M-324 188V241" fill="none" stroke="var(--spot)" stroke-width="5" /></g>
        {/each}<circle cx="117" cy="-114" r="116" fill="var(--light)" stroke="none" stroke-width="0"/>
      <g mask="url(#C1x1315)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:33},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*31)+' '+(j*0)+')'}><rect x="-486" y="-302" width="13" height="582" rx="1" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="78" text-anchor="middle" textLength="571" lengthAdjust="spacingAndGlyphs" font-size="275" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 78)" >serif</text></g>
    </svg>
  </figure>
  <aside>
    <p>A measure of the small details.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.0% 0.071 138.4); --paper: oklch(89.0% 0.023 110.5); --ink: oklch(31.9% 0.032 37.7); --spot: oklch(46.3% 0.117 72.4); --shade: oklch(54.6% 0.048 106.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1315 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;outline:5px double var(--shade);outline-offset:-6px}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(7px,11px)}
  .print {translate:var(--pressC1x1315) 2px}
  .lift .register {transform:translate(-43px,-8px) rotate(-14deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"print print" "type rail" "type rail";grid-template-columns:48fr 52fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.5vw,11dvh)}
    aside {align-self:center}
    p {font-size:min(1.84vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 5.32s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1315:99px;transform:translateY(-61px)}}
  }
  
</style>
