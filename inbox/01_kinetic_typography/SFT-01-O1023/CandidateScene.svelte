<script lang="ts">
  import '@fontsource-variable/newsreader';
  const modes = ['Wind', 'Unwind'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　23</small><h1>Spool</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Spool in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:21},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*8.571)+' 500 401)'}><ellipse cx="500" cy="401" rx="335" ry="107" fill="none" stroke="var(--spot)" stroke-width="4"/></g>
        {/each}</g></g><circle cx="500" cy="406" r="187" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="body"><g class="swing"><text x="503" y="502" text-anchor="middle" textLength="748" lengthAdjust="spacingAndGlyphs" font-size="299" fill="var(--paper)" stroke="var(--ink)" stroke-width="14" transform="rotate(0 503 502)" >Spool</text></g></g>
    </svg>
  </section>
  <p>A tight coil feeds the next impression.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(83.7% 0.036 70.1); --paper: oklch(90.3% 0.034 73.2); --ink: oklch(28.6% 0.030 61.8); --spot: oklch(49.6% 0.095 64.4); --shade: oklch(68.4% 0.109 65.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:var(--light)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(47deg) scale(.8)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.95s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:rotate(-14deg);font-weight:840;}}
  }
  
</style>
