<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const modes = ['Split', 'Merge'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　10</small><h1>Shift</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Shift in motion" role="img">
      <g class="body"><g class="swing"><text x="493" y="574" text-anchor="middle" textLength="864" lengthAdjust="spacingAndGlyphs" font-size="438" fill="var(--spot)" stroke="none" stroke-width="0" transform="rotate(-9 493 574)" >SHIFT</text></g></g><g class="body"><g class="swing"><text x="511" y="542" text-anchor="middle" textLength="864" lengthAdjust="spacingAndGlyphs" font-size="438" fill="var(--shade)" stroke="none" stroke-width="0" transform="rotate(9 511 542)" >SHIFT</text></g></g><text x="500" y="552" text-anchor="middle" textLength="866" lengthAdjust="spacingAndGlyphs" font-size="437" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 500 552)" >SHIFT</text>
    </svg>
  </section>
  <p>Separate the three colour channels of a title.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(37.2% 0.145 289.4); --paper: oklch(22.4% 0.082 290.6); --ink: oklch(97.3% 0.021 178.4); --spot: oklch(63.8% 0.254 358.3); --shade: oklch(90.2% 0.147 183.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(150deg,transparent 32%,var(--light) 32% 60%,transparent 60%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:scale(.78) translateY(-165px)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"head sub control" "plate plate plate";grid-template-columns:22fr 50fr 18fr;grid-template-rows:auto 1fr;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.69s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translateX(62px) skewY(7deg);font-weight:840;}}
  }
  
  section{background:repeating-conic-gradient(var(--paper) 0deg 9deg,var(--light) 9deg 18deg)} svg{scale:.92;rotate:12deg} @media(min-width:950px){main{grid-template-areas:"plate head" "plate sub" "plate control";grid-template-columns:74fr 26fr;grid-template-rows:auto 1fr auto}}
</style>
