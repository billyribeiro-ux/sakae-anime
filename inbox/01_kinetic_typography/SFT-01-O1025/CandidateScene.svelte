<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const modes = ['Polarize', 'Restore'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　25</small><h1>Flux</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Flux in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:39},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*9.231)+' 500 400)'}><rect x="486" y="24" width="24" height="206" rx="12" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="202" y="538" text-anchor="middle" textLength="191" lengthAdjust="spacingAndGlyphs" font-size="401" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(0 202 538)" style="animation-delay:-0.00s">F</text></g></g><g class="body"><g class="swing"><text x="404" y="538" text-anchor="middle" textLength="191" lengthAdjust="spacingAndGlyphs" font-size="401" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(0 404 538)" style="animation-delay:-0.36s">L</text></g></g><g class="body"><g class="swing"><text x="606" y="538" text-anchor="middle" textLength="191" lengthAdjust="spacingAndGlyphs" font-size="401" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(0 606 538)" style="animation-delay:-0.72s">U</text></g></g><g class="body"><g class="swing"><text x="808" y="538" text-anchor="middle" textLength="191" lengthAdjust="spacingAndGlyphs" font-size="401" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(0 808 538)" style="animation-delay:-1.08s">X</text></g></g>
    </svg>
  </section>
  <p>Magnetic filings gather between the letterforms.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(71.0% 0.090 276.0); --paper: oklch(93.5% 0.022 250.2); --ink: oklch(27.9% 0.053 269.3); --spot: oklch(56.2% 0.121 269.5); --shade: oklch(54.8% 0.126 278.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:radial-gradient(ellipse,var(--light),transparent 72%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(-19deg) translateY(-112px)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"head control" "plate plate" "sub sub";grid-template-columns:1fr 24vw;grid-template-rows:auto 1fr auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 1.91s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:rotate(29deg);font-weight:840;}}
  }
  
</style>
