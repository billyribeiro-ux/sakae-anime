<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const attraction = 'Red Kite';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <path d="M519 94Q128 98 370 353T12 620" fill="none" stroke="var(--spot)" stroke-width="13" /><g class="swing"><path d="M525 58L830 149L715 608L342 297Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M525 58L715 608M342 297Q471 125 830 149" fill="none" stroke="var(--paper)" stroke-width="6" /></g><path d="M715 608L850 668L952 571" fill="none" stroke="var(--ink)" stroke-width="20" stroke-linecap="round" stroke-dasharray="1 33" class="bulbs"/><g class="pulse"><text x="328" y="373" text-anchor="middle" textLength="465" lengthAdjust="spacingAndGlyphs" font-size="275" fill="var(--ink)" stroke="var(--paper)" stroke-width="14" transform="rotate(-11 328 373)" >Red</text></g><text x="621" y="563" text-anchor="middle" textLength="586" lengthAdjust="spacingAndGlyphs" font-size="303" fill="var(--paper)" stroke="var(--ink)" stroke-width="15" transform="rotate(-11 621 563)" >Kite</text>
    </svg>
  </div>
  <output>18:30 <small>Silk Lawn</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Red Kite　/　Silk Lawn</strong>
    <p>18:30　·　A kite carries silk ribbons through the closing bars.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(54.6% 0.085 49.7); --paper: oklch(92.6% 0.039 89.1); --ink: oklch(26.0% 0.027 203.5); --spot: oklch(59.4% 0.197 30.1); --shade: oklch(75.6% 0.035 143.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(165deg,transparent 76%,var(--shade) 76%),var(--paper) }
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
    main {grid-template-areas:"time art" "hall art" "open art";grid-template-columns:31fr 69fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.70s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.37s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(-13deg)}}
    @keyframes flash {to {transform:translate(-25px,19px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
