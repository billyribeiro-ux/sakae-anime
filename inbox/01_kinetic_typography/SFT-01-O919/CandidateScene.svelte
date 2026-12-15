<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const attraction = 'Relay 9';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*36)+' '+(j*0)+')'}><path d="M231 591L813 87" fill="none" stroke="var(--shade)" stroke-width="23" /></g>
        {/each}<g class="swing">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 500 360)'}><path d="M500 87V162" fill="none" stroke="var(--spot)" stroke-width="20" /></g>
        {/each}</g><rect x="67" y="238" width="849" height="247" rx="22" fill="var(--paper)" stroke="var(--ink)" stroke-width="7" /><path d="M85 267H892M85 452H892" fill="none" stroke="var(--ink)" stroke-width="11" stroke-linecap="round" stroke-dasharray="1 26" class="bulbs"/><g class="pulse"><text x="396" y="416" text-anchor="middle" textLength="591" lengthAdjust="spacingAndGlyphs" font-size="152" fill="var(--spot)" stroke="none" stroke-width="0" transform="rotate(0 396 416)" >RELAY</text></g><text x="805" y="502" text-anchor="middle" textLength="224" lengthAdjust="spacingAndGlyphs" font-size="398" fill="var(--ink)" stroke="var(--paper)" stroke-width="23" transform="rotate(0 805 502)" >9</text>
    </svg>
  </div>
  <output>02:15 <small>Radio Pier</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Relay 9　/　Radio Pier</strong>
    <p>02:15　·　The fairground radio team broadcasts a midnight mix from the pier.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(53.8% 0.172 271.7); --paper: oklch(18.1% 0.048 290.4); --ink: oklch(94.5% 0.011 234.8); --spot: oklch(91.0% 0.098 174.6); --shade: oklch(41.5% 0.180 292.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(ellipse at 60% 46%,var(--light),transparent 68%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.70s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.77s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(90deg)}}
    @keyframes flash {to {transform:scaleX(.81)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
