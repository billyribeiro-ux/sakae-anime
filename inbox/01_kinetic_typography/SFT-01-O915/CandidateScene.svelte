<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const attraction = 'Pool Party';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*58)+')'}><path d="M30 400Q137 315 253 400T488 400T722 400T958 400" fill="none" stroke="var(--ink)" stroke-width="14" /></g>
        {/each}<g class="swing"><circle cx="530" cy="275" r="204" fill="var(--light)" stroke="var(--ink)" stroke-width="8"/><circle cx="530" cy="275" r="110" fill="var(--shade)" stroke="var(--ink)" stroke-width="10"/><path d="M369 275A161 161 0 1 0 691 275A161 161 0 1 0 369 275" fill="none" stroke="var(--spot)" stroke-width="47" stroke-linecap="round" stroke-dasharray="1 81" class="bulbs"/></g><g class="pulse"><text x="491" y="384" text-anchor="middle" textLength="795" lengthAdjust="spacingAndGlyphs" font-size="218" fill="var(--paper)" stroke="var(--ink)" stroke-width="23" transform="rotate(-5 491 384)" >POOL</text></g><text x="441" y="554" text-anchor="middle" textLength="611" lengthAdjust="spacingAndGlyphs" font-size="158" fill="var(--ink)" stroke="var(--paper)" stroke-width="19" transform="rotate(-5 441 554)" >PARTY</text>
    </svg>
  </div>
  <output>01:20 <small>Fountain Club</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Pool Party　/　Fountain Club</strong>
    <p>01:20　·　Underwater lights ripple across the pool for the last swim.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.3% 0.041 98.1); --paper: oklch(93.8% 0.032 211.1); --ink: oklch(31.3% 0.066 243.9); --spot: oklch(72.5% 0.176 40.0); --shade: oklch(74.6% 0.100 232.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(174deg,transparent 58%,var(--shade) 58%),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.97s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(-39deg)}}
    @keyframes flash {to {transform:translate(19px,-26px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
