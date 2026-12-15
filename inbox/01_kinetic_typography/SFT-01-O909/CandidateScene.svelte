<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const attraction = 'Moon Taxi';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <circle cx="527" cy="359" r="328" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="423" cy="278" r="236" fill="var(--paper)" stroke="none" stroke-width="0"/><g class="swing"><g transform="rotate(-9 500 360)"><rect x="143" y="284" width="721" height="190" rx="79" fill="var(--spot)" stroke="var(--ink)" stroke-width="10" /><circle cx="297" cy="459" r="65" fill="var(--paper)" stroke="var(--ink)" stroke-width="21"/><circle cx="710" cy="459" r="65" fill="var(--paper)" stroke="var(--ink)" stroke-width="21"/><text x="500" y="423" text-anchor="middle" textLength="419" lengthAdjust="spacingAndGlyphs" font-size="135" fill="var(--paper)" stroke="none" stroke-width="0" transform="rotate(0 500 423)" >TAXI</text></g></g><path d="M91 568H567M94 618H383" fill="none" stroke="var(--ink)" stroke-width="16" stroke-linecap="round" stroke-dasharray="1 31" class="bulbs"/><g class="pulse"><text x="507" y="256" text-anchor="middle" textLength="609" lengthAdjust="spacingAndGlyphs" font-size="144" fill="var(--ink)" stroke="var(--paper)" stroke-width="15" transform="rotate(-9 507 256)" >MOON</text></g>
    </svg>
  </div>
  <output>23:50 <small>Roof Deck</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Moon Taxi　/　Roof Deck</strong>
    <p>23:50　·　Follow a yellow cab on its final route across the stars.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(70.9% 0.194 5.0); --paper: oklch(22.4% 0.049 274.9); --ink: oklch(97.1% 0.011 256.7); --spot: oklch(88.3% 0.161 91.7); --shade: oklch(55.3% 0.185 273.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(var(--shade) 1.5px,transparent 2px) 0 0/43px 43px,var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.20s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.77s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translate(53px,-18px)}}
    @keyframes flash {to {transform:translateX(-45px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
