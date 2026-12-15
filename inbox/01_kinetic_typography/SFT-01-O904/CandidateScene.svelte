<script lang="ts">
  import '@fontsource-variable/unbounded';
  const attraction = 'Bam Bam';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing"><path d="M500 11 538 134 613 30 609 159 714 85 668 205 792 169 710 268 838 274 728 341 848 389 722 416 820 500 692 485 757 596 641 541 666 667 574 577 557 704 500 589 443 704 426 577 334 667 359 541 243 596 308 485 180 500 278 416 152 389 272 341 162 274 290 268 208 169 332 205 286 85 391 159 387 30 462 134Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="10" /></g><path d="M63 236L941 73M58 641L946 518" fill="none" stroke="var(--ink)" stroke-width="27" stroke-linecap="round" stroke-dasharray="1 43" class="bulbs"/><g class="pulse"><text x="502" y="329" text-anchor="middle" textLength="859" lengthAdjust="spacingAndGlyphs" font-size="252" fill="var(--spot)" stroke="var(--paper)" stroke-width="34" transform="rotate(-7 502 329)" >BAM</text></g><text x="516" y="555" text-anchor="middle" textLength="829" lengthAdjust="spacingAndGlyphs" font-size="222" fill="var(--ink)" stroke="var(--paper)" stroke-width="28" transform="rotate(-7 516 555)" >BAM</text>
    </svg>
  </div>
  <output>21:15 <small>Drum Yard</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Bam Bam　/　Drum Yard</strong>
    <p>21:15　·　Two percussion crews trade improvised breaks.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(92.4% 0.036 299.7); --paper: oklch(39.7% 0.243 270.9); --ink: oklch(96.6% 0.029 87.5); --spot: oklch(95.9% 0.206 112.4); --shade: oklch(64.0% 0.233 5.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/16px 16px,var(--paper) }
  header {grid-area:hall}
  h1 {font-size:clamp(2rem,9vw,4.8rem);line-height:1;margin:.22em 0}
  div {grid-area:art;min-height:0;position:relative}
  svg {width:100%;height:100%;position:absolute;inset:0;overflow:visible}
  text {paint-order:stroke fill;stroke-linejoin:round}
  output {grid-area:time;font-size:clamp(2.2rem,8vw,6rem);font-variant-numeric:tabular-nums}
  small {display:block;text-transform:uppercase;font:600 clamp(.78rem,1.3vw,1.4rem)/1.55 system-ui;letter-spacing:.15em}
  main > button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.6vw,1.5rem)}

  aside {background:var(--ink);color:var(--paper);width:min(70vw,26rem);padding:2rem;font:500 clamp(1rem,1.6vw,1.35rem)/1.5 system-ui;border:0}
  aside button {color:var(--ink)}
  aside::backdrop {background:oklch(12% .04 260/.68)}
  @media (min-width:920px) {
    main {grid-template-areas:"art hall" "art time" "art open";grid-template-columns:74fr 26fr;grid-template-rows:auto 1fr auto;text-align:right;padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.95s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.77s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(-19deg)}}
    @keyframes flash {to {transform:scaleX(.83) scaleY(1.2)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
