<script lang="ts">
  import '@fontsource-variable/archivo';
  const modes = ['Sprint', 'Rest'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　22</small><h1>Dash</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Dash in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*31)+' '+(j*82)+')'}><rect x="0" y="54" width="614" height="49" rx="8" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="483" y="539" text-anchor="middle" textLength="818" lengthAdjust="spacingAndGlyphs" font-size="382" fill="var(--ink)" stroke="var(--paper)" stroke-width="24" transform="rotate(0 483 539)" >DASH</text></g></g>
    </svg>
  </section>
  <p>Speed lines shear against the left margin.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(93.1% 0.080 93.6); --paper: oklch(94.7% 0.027 87.9); --ink: oklch(26.5% 0.034 204.8); --spot: oklch(58.3% 0.208 32.3); --shade: oklch(52.8% 0.177 258.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(to right,var(--spot) 46%,transparent 46%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;font-style:italic}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:translateX(64px) scaleX(.72)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"sub plate" "head plate" "control plate";grid-template-columns:26fr 74fr;grid-template-rows:1fr auto auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.69s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translate(63px,-46px) skewX(-14deg);font-weight:840;}}
  }
  
</style>
