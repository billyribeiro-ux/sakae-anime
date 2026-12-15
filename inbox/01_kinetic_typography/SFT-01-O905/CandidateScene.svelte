<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const attraction = 'Mirror Mile';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*70)+' '+(j*0)+')'}><rect x="113" y="90" width="434" height="554" rx="217" fill="var(--paper)" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}</g><path d="M330 600A168 210 0 0 1 330 135M672 600A168 210 0 0 0 672 135" fill="none" stroke="var(--ink)" stroke-width="15" stroke-linecap="round" stroke-dasharray="1 27" class="bulbs"/><g class="pulse"><text x="500" y="355" text-anchor="middle" textLength="899" lengthAdjust="spacingAndGlyphs" font-size="173" fill="var(--ink)" stroke="var(--paper)" stroke-width="18" transform="rotate(0 500 355)" >MIRROR</text></g><text x="499" y="511" text-anchor="middle" textLength="519" lengthAdjust="spacingAndGlyphs" font-size="199" fill="var(--spot)" stroke="var(--paper)" stroke-width="25" transform="rotate(0 499 511)" >mile</text>
    </svg>
  </div>
  <output>20:40 <small>Glass Walk</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Mirror Mile　/　Glass Walk</strong>
    <p>20:40　·　A row of mirrored arches turns each step into a chorus.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(76.9% 0.144 304.9); --paper: oklch(23.8% 0.075 268.3); --ink: oklch(94.8% 0.031 231.3); --spot: oklch(87.9% 0.103 198.5); --shade: oklch(42.6% 0.147 279.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(48deg,var(--shade) 15%,transparent 35% 65%,var(--shade) 85%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.20s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.97s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:skewX(9deg)}}
    @keyframes flash {to {transform:scaleY(1.3)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
