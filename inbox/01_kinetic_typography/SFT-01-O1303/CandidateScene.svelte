<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Reel Burn</h1>
  <figure>
    <svg role="img" aria-label="End" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1303" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="-9" y="148" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(8 -9 148)" >End</text>
        </mask>
      </defs>
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*113)+')'}><rect x="-328" y="-247" width="670" height="65" rx="4" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g mask="url(#C1x1303)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:346},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--paper)"/>
        {/each}<circle cx="17" cy="63" r="171" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      </g>
      <g class="register"><text x="-9" y="148" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(8 -9 148)" >End</text></g>
    </svg>
  </figure>
  <aside>
    <p>Heat opens the last frame.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(90.6% 0.109 99.7); --paper: oklch(18.6% 0.040 25.9); --ink: oklch(89.6% 0.091 90.8); --spot: oklch(62.8% 0.192 49.2); --shade: oklch(42.8% 0.087 68.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1303 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;border-radius:2rem;background:radial-gradient(var(--spot),transparent 70%)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(5px,8px)}
  .print {translate:var(--pressC1x1303) -10px}
  .lift .register {transform:translate(-55px,40px) rotate(10deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"print rail" "print type" "print type";grid-template-columns:64fr 36fr;grid-template-rows:1fr auto 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.8vw,11dvh)}
    aside {flex-direction:column;align-items:stretch;justify-content:space-around}
    p {font-size:min(2.9vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 3.88s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1303:99px;transform:rotate(31deg) skewX(7deg)}}
  }
  svg{font-style:italic}
</style>
