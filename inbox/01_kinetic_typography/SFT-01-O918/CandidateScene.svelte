<script lang="ts">
  import '@fontsource-variable/fraunces';
  const attraction = 'Honey Hop';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing"><ellipse cx="362" cy="236" rx="167" ry="145" fill="var(--ink)" stroke="var(--paper)" stroke-width="8"/><ellipse cx="615" cy="236" rx="142" ry="142" fill="var(--ink)" stroke="var(--paper)" stroke-width="8"/><ellipse cx="489" cy="409" rx="271" ry="188" fill="var(--spot)" stroke="var(--paper)" stroke-width="9"/>{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*151)+' '+(j*0)+')'}><path d="M352 258Q287 398 352 568" fill="none" stroke="var(--paper)" stroke-width="32" /></g>
        {/each}</g><path d="M115 177Q30 535 527 639Q879 702 943 304" fill="none" stroke="var(--spot)" stroke-width="20" stroke-linecap="round" stroke-dasharray="1 43" class="bulbs"/><g class="pulse"><text x="501" y="402" text-anchor="middle" textLength="786" lengthAdjust="spacingAndGlyphs" font-size="203" fill="var(--light)" stroke="var(--paper)" stroke-width="26" transform="rotate(0 501 402)" >Honey</text></g><text x="500" y="548" text-anchor="middle" textLength="447" lengthAdjust="spacingAndGlyphs" font-size="157" fill="var(--ink)" stroke="var(--paper)" stroke-width="25" transform="rotate(0 500 548)" >Hop</text>
    </svg>
  </div>
  <output>18:10 <small>Clover Field</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Honey Hop　/　Clover Field</strong>
    <p>18:10　·　A spring floor bounces to the rhythm of a swing quartet.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(83.0% 0.107 355.5); --paper: oklch(30.4% 0.061 162.0); --ink: oklch(97.9% 0.051 125.3); --spot: oklch(82.4% 0.160 81.5); --shade: oklch(50.5% 0.103 156.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(34deg,var(--shade),transparent 44%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.45s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.57s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(-11deg) translateY(-60px)}}
    @keyframes flash {to {transform:skewX(12deg)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
