<script lang="ts">
  import '@fontsource-variable/unbounded';
  const attraction = 'Big Lift';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*646)+' '+(j*0)+')'}><rect x="102" y="188" width="145" height="346" rx="15" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" /></g>
        {/each}<rect x="59" y="321" width="899" height="89" rx="5" fill="var(--spot)" stroke="var(--ink)" stroke-width="8" /></g><path d="M89 365H917" fill="none" stroke="var(--paper)" stroke-width="17" stroke-linecap="round" stroke-dasharray="1 34" class="bulbs"/><g class="pulse"><text x="499" y="298" text-anchor="middle" textLength="533" lengthAdjust="spacingAndGlyphs" font-size="270" fill="var(--ink)" stroke="var(--paper)" stroke-width="20" transform="rotate(0 499 298)" >BIG</text></g><text x="505" y="622" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="223" fill="var(--spot)" stroke="var(--paper)" stroke-width="21" transform="rotate(0 505 622)" >LIFT</text>
    </svg>
  </div>
  <output>20:30 <small>Foundry Stage</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Big Lift　/　Foundry Stage</strong>
    <p>20:30　·　A carnival strongman balances a piano while the pianist plays.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(59.8% 0.209 29.2); --paper: oklch(24.6% 0.003 17.4); --ink: oklch(96.1% 0.046 101.8); --spot: oklch(73.1% 0.172 53.0); --shade: oklch(37.4% 0.020 48.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:repeating-linear-gradient(113deg,transparent 0 56px,var(--shade) 56px 72px),var(--paper) }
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
    main {grid-template-areas:"hall art" "time art" "open art";grid-template-columns:26fr 74fr;grid-template-rows:1fr auto auto;text-align:left;padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.45s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.77s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translateY(89px)}}
    @keyframes flash {to {transform:translateY(-49px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
