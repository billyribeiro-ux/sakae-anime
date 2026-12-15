<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Flux Line</h1>
  <figure>
    <svg role="img" aria-label="MELT" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1325" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(1 0 93)" >MELT</text>
        </mask>
      </defs>
      <path d="M-402 209Q-147 -312 21 -71T436 -199V308H-412Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g mask="url(#C1x1325)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*51)+' '+(j*0)+')'}><ellipse cx="-388" cy="-11" rx="14" ry="204" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(1 0 93)" >MELT</text></g>
    </svg>
  </figure>
  <aside>
    <p>Slender reflections run like mercury.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(95.6% 0.062 72.4); --paper: oklch(17.9% 0.050 236.6); --ink: oklch(93.3% 0.026 232.7); --spot: oklch(86.8% 0.175 146.8); --shade: oklch(50.3% 0.164 247.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1325 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:linear-gradient(var(--paper),var(--spot));border-radius:16rem 16rem 0 0}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(7px,12px)}
  .print {translate:var(--pressC1x1325) 12px}
  .lift .register {transform:translate(-33px,-48px) rotate(-34deg)}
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
    .print {animation:slide 3.16s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1325:-142px;transform:translateY(-61px)}}
  }
  
</style>
