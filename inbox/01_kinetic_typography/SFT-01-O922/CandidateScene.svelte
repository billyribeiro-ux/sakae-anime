<script lang="ts">
  import '@fontsource-variable/archivo';
  const attraction = 'Yo Yo';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <path d="M714 10L266 467M799 16L684 207" fill="none" stroke="var(--ink)" stroke-width="10" /><g class="swing"><circle cx="306" cy="430" r="238" fill="var(--spot)" stroke="var(--ink)" stroke-width="8"/><path d="M99 430A207 207 0 1 1 513 430A207 207 0 1 1 99 430" fill="none" stroke="var(--paper)" stroke-width="25" stroke-linecap="round" stroke-dasharray="1 42" class="bulbs"/></g><circle cx="702" cy="249" r="207" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="pulse"><text x="309" y="487" text-anchor="middle" textLength="369" lengthAdjust="spacingAndGlyphs" font-size="187" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" transform="rotate(-14 309 487)" >YO</text></g><text x="703" y="312" text-anchor="middle" textLength="369" lengthAdjust="spacingAndGlyphs" font-size="194" fill="var(--shade)" stroke="var(--ink)" stroke-width="11" transform="rotate(11 703 312)" >YO</text>
    </svg>
  </div>
  <output>17:15 <small>Toy Palace</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Yo Yo　/　Toy Palace</strong>
    <p>17:15　·　Twin yo-yos trace glowing circles to a skipping beat.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(88.0% 0.167 92.0); --paper: oklch(93.2% 0.060 83.5); --ink: oklch(20.6% 0.041 269.9); --spot: oklch(58.9% 0.214 27.7); --shade: oklch(79.7% 0.103 217.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(147deg,var(--light) 28%,transparent 28%),var(--paper) }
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
    main {grid-template-areas:"art time" "art hall" "art open";grid-template-columns:70fr 30fr;grid-template-rows:1fr auto auto;padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.45s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.37s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(27deg)}}
    @keyframes flash {to {transform:rotate(-21deg)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
