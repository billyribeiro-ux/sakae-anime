<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const modes = ['Spike', 'Ease'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　19</small><h1>Pulse</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Pulse in motion" role="img">
      <g class="body"><g class="swing"><path d="M11 381H154L191 211L228 388H327L411 42L486 738L544 203L605 384H943" fill="none" stroke="var(--spot)" stroke-width="14" /></g></g><g class="body"><g class="swing"><text x="510" y="511" text-anchor="middle" textLength="826" lengthAdjust="spacingAndGlyphs" font-size="253" fill="var(--ink)" stroke="var(--paper)" stroke-width="17" transform="rotate(0 510 511)" >PULSE</text></g></g>{#each Array.from({length:27},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*35)+' '+(j*0)+')'}><rect x="41" y="733" width="4" height="29" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
    </svg>
  </section>
  <p>A line of type traces an irregular heartbeat.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(94.1% 0.165 117.9); --paper: oklch(20.4% 0.053 267.2); --ink: oklch(95.5% 0.022 280.3); --spot: oklch(85.5% 0.148 161.2); --shade: oklch(32.9% 0.062 264.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:repeating-linear-gradient(0deg,transparent 0 35px,var(--shade) 35px 36px)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:scaleY(1.33) skewX(-21deg)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 1.91s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:scaleY(.52);font-weight:840;}}
  }
  
  @media(max-width:949px){section{background:radial-gradient(circle,var(--paper) 33%,var(--shade) 34% 38%,var(--spot) 39%);border-radius:45% 0 45% 0} svg{rotate:12deg;scale:.84 .66}}
</style>
