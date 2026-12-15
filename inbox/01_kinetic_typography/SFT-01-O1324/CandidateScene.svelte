<script lang="ts">
  import '@fontsource-variable/unbounded';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Deep Cut</h1>
  <figure>
    <svg role="img" aria-label="RIP" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1324" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(-10 0 93)" >RIP</text>
        </mask>
      </defs>
      {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g mask="url(#C1x1324)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><path d="M-401 31L-117 -24L-188 64L288 -67L195 4L397 -29L413 145H-407Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-10 0 93)" >RIP</text></g>
    </svg>
  </figure>
  <aside>
    <p>A torn edge interrupts a headline.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(77.9% 0.137 196.0); --paper: oklch(47.2% 0.221 249.2); --ink: oklch(97.0% 0.018 69.8); --spot: oklch(97.0% 0.175 74.1); --shade: oklch(66.6% 0.212 324.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1324 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:var(--paper);outline:1rem solid var(--shade);outline-offset:-1rem}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(6px,11px)}
  .print {translate:var(--pressC1x1324) 11px}
  .lift .register {transform:translate(-34px,-44px) rotate(-32deg)}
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
    .print {animation:slide 5.68s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1324:-174px;transform:scaleX(.73)}}
  }
  h1{text-transform:uppercase}
</style>
