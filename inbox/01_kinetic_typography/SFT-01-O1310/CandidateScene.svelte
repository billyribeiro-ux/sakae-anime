<script lang="ts">
  import '@fontsource-variable/fraunces';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Stem Press</h1>
  <figure>
    <svg role="img" aria-label="Rose hip" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1310" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="11" text-anchor="middle" textLength="682" lengthAdjust="spacingAndGlyphs" font-size="236" fill="white" stroke="none" stroke-width="0" transform="rotate(-6 0 11)" >Rose</text><text x="42" y="176" text-anchor="middle" textLength="427" lengthAdjust="spacingAndGlyphs" font-size="201" fill="white" stroke="none" stroke-width="0" transform="rotate(9 42 176)" >hip</text>
        </mask>
      </defs>
      <circle cx="221" cy="71" r="139" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-171" cy="-102" r="157" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g mask="url(#C1x1310)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><ellipse cx="0" cy="-177" rx="34" ry="180" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="11" text-anchor="middle" textLength="682" lengthAdjust="spacingAndGlyphs" font-size="236" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-6 0 11)" >Rose</text><text x="42" y="176" text-anchor="middle" textLength="427" lengthAdjust="spacingAndGlyphs" font-size="201" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(9 42 176)" >hip</text></g>
    </svg>
  </figure>
  <aside>
    <p>A berry leaves its shape behind.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(76.0% 0.121 345.6); --paper: oklch(23.0% 0.060 137.9); --ink: oklch(90.7% 0.122 98.3); --spot: oklch(79.5% 0.161 66.3); --shade: oklch(53.9% 0.105 142.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1310 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;border-radius:0 50%;background:linear-gradient(19deg,var(--shade),transparent 47%)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(7px,6px)}
  .print {translate:var(--pressC1x1310) -3px}
  .lift .register {transform:translate(-48px,12px) rotate(-4deg)}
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
    .print {animation:slide 3.52s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1310:134px;transform:translate(-15px,47px) scale(.81)}}
  }
  
</style>
