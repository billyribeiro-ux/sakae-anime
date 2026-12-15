<script lang="ts">
  import '@fontsource-variable/archivo';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Overprint</h1>
  <figure>
    <svg role="img" aria-label="CM YK" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1323" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="-17" text-anchor="middle" textLength="614" lengthAdjust="spacingAndGlyphs" font-size="247" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 -17)" >CM</text><text x="0" y="199" text-anchor="middle" textLength="621" lengthAdjust="spacingAndGlyphs" font-size="247" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 199)" >YK</text>
        </mask>
      </defs>
      <path d="M-340 0L0 -276L330 0L0 278Z" fill="var(--light)" stroke="none" stroke-width="0" />
      <g mask="url(#C1x1323)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><circle cx="137" cy="0" r="179" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-137" cy="0" r="146" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
      </g>
      <g class="register"><text x="0" y="-17" text-anchor="middle" textLength="614" lengthAdjust="spacingAndGlyphs" font-size="247" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 -17)" >CM</text><text x="0" y="199" text-anchor="middle" textLength="621" lengthAdjust="spacingAndGlyphs" font-size="247" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 199)" >YK</text></g>
    </svg>
  </figure>
  <aside>
    <p>Colour plates lose their registration.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(82.4% 0.086 47.0); --paper: oklch(91.0% 0.044 140.7); --ink: oklch(17.9% 0.009 127.4); --spot: oklch(47.5% 0.125 189.8); --shade: oklch(74.7% 0.159 83.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1323 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:linear-gradient(to right,var(--spot) 24%,var(--paper) 24%,var(--paper) 78%,var(--shade) 78%)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(5px,10px)}
  .print {translate:var(--pressC1x1323) 10px}
  .lift .register {transform:translate(-35px,-40px) rotate(-30deg)}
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
    .print {animation:slide 5.32s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1323:99px;transform:rotate(31deg) skewX(7deg)}}
  }
  
</style>
