<script lang="ts">
  import '@fontsource-variable/archivo';
  const attraction = 'Zip Line';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*10)+' '+(j*51)+')'}><path d="M48 488L924 105" fill="none" stroke="var(--ink)" stroke-width="12" /></g>
        {/each}<g class="swing"><path d="M28 321L962 37L648 319L982 266L210 682L383 439Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="13" /></g><path d="M64 335L865 89L552 379L840 323L302 604" fill="none" stroke="var(--paper)" stroke-width="16" stroke-linecap="round" stroke-dasharray="1 34" class="bulbs"/><g class="pulse"><text x="445" y="405" text-anchor="middle" textLength="526" lengthAdjust="spacingAndGlyphs" font-size="300" fill="var(--paper)" stroke="var(--ink)" stroke-width="29" transform="rotate(-16 445 405)" >ZIP</text></g><text x="707" y="535" text-anchor="middle" textLength="405" lengthAdjust="spacingAndGlyphs" font-size="164" fill="var(--ink)" stroke="var(--paper)" stroke-width="20" transform="rotate(-16 707 535)" >LINE</text>
    </svg>
  </div>
  <output>18:45 <small>Wire Court</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Zip Line　/　Wire Court</strong>
    <p>18:45　·　The acrobat streaks across the court on a cable.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(96.8% 0.048 100.9); --paper: oklch(88.6% 0.171 97.3); --ink: oklch(23.0% 0.020 173.3); --spot: oklch(90.6% 0.050 235.4); --shade: oklch(65.2% 0.223 32.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(14deg,var(--spot) 26%,transparent 26%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.45s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.37s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translate(10px,-24px)}}
    @keyframes flash {to {transform:translateX(47px) skewX(-4deg)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
