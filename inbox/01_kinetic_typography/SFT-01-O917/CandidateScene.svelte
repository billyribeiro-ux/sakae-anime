<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const attraction = 'Ink Fish';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <ellipse cx="459" cy="359" rx="323" ry="313" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><path d="M44 356Q245 42 757 347L938 177Q864 309 938 516L757 362Q218 644 44 356Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" /><circle cx="181" cy="335" r="33" fill="var(--ink)" stroke="none" stroke-width="0"/><path d="M264 234Q357 332 274 471" fill="none" stroke="var(--ink)" stroke-width="7" /></g><path d="M108 509Q225 622 482 527T920 529" fill="none" stroke="var(--shade)" stroke-width="22" stroke-linecap="round" stroke-dasharray="1 41" class="bulbs"/><g class="pulse"><text x="539" y="302" text-anchor="middle" textLength="294" lengthAdjust="spacingAndGlyphs" font-size="231" fill="var(--ink)" stroke="var(--paper)" stroke-width="10" transform="rotate(-10 539 302)" >Ink</text></g><text x="533" y="442" text-anchor="middle" textLength="411" lengthAdjust="spacingAndGlyphs" font-size="189" fill="var(--ink)" stroke="var(--paper)" stroke-width="14" transform="rotate(-10 533 442)" >Fish</text>
    </svg>
  </div>
  <output>19:10 <small>South Pond</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Ink Fish　/　South Pond</strong>
    <p>19:10　·　Follow a giant carp lantern above the black water.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(87.1% 0.074 44.8); --paper: oklch(94.8% 0.012 96.4); --ink: oklch(27.5% 0.027 183.8); --spot: oklch(65.4% 0.165 35.4); --shade: oklch(54.1% 0.041 178.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(172deg,transparent 83%,var(--light) 83%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.20s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.37s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translateX(-50px) rotate(8deg)}}
    @keyframes flash {to {transform:translate(24px,41px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
