<script lang="ts">
  import '@fontsource-variable/archivo';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Exit Sign</h1>
  <figure>
    <svg role="img" aria-label="AUS" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1312" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 93)" >AUS</text>
        </mask>
      </defs>
      <rect x="-305" y="-218" width="597" height="438" rx="14" fill="var(--shade)" stroke="none" stroke-width="0" />
      <path d="M-336 -141L144 -138L141 -237L338 0L126 201V116H-336Z" fill="var(--light)" stroke="none" stroke-width="0" />
      <g mask="url(#C1x1312)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><path d="M-357 -38H98V-117L307 0L98 123V41H-357Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 93)" >AUS</text></g>
    </svg>
  </figure>
  <aside>
    <p>An arrow slices through the station sign.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(82.4% 0.101 26.0); --paper: oklch(58.9% 0.272 43.9); --ink: oklch(17.2% 0.008 296.9); --spot: oklch(91.7% 0.033 101.1); --shade: oklch(31.0% 0.183 297.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1312 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:var(--spot);border-left:5rem solid var(--ink)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(4px,8px)}
  .print {translate:var(--pressC1x1312) -1px}
  .lift .register {transform:translate(-46px,4px) rotate(-8deg)}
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
    .print {animation:slide 4.24s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1312:-174px;transform:scale(1.3)}}
  }
  h1{text-transform:uppercase}
figure{border:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;border-radius:0 8rem}svg{rotate:-16deg}h1{border-block:.19em solid;padding-block:.13em}
</style>
