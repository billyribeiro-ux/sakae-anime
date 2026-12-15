<script lang="ts">
  import '@fontsource-variable/newsreader';
  const attraction = 'Ivory Keys';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g transform="rotate(9 500 360)">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*70)+' '+(j*0)+')'}><rect x="122" y="160" width="65" height="387" rx="8" fill="var(--light)" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}<g class="swing">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*140)+' '+(j*0)+')'}><rect x="162" y="162" width="51" height="215" rx="4" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><path d="M146 67L942 200M62 532L843 667" fill="none" stroke="var(--shade)" stroke-width="19" stroke-linecap="round" stroke-dasharray="1 31" class="bulbs"/><g class="pulse"><text x="446" y="411" text-anchor="middle" textLength="683" lengthAdjust="spacingAndGlyphs" font-size="225" fill="var(--spot)" stroke="var(--light)" stroke-width="14" transform="rotate(-9 446 411)" >Ivory</text></g><text x="620" y="600" text-anchor="middle" textLength="465" lengthAdjust="spacingAndGlyphs" font-size="218" fill="var(--ink)" stroke="var(--light)" stroke-width="17" transform="rotate(-9 620 600)" >Keys</text>
    </svg>
  </div>
  <output>20:10 <small>Parlour Six</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Ivory Keys　/　Parlour Six</strong>
    <p>20:10　·　Pianists perform a four-hand suite on a miniature grand.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.5% 0.036 93.3); --paper: oklch(84.0% 0.051 57.2); --ink: oklch(28.8% 0.038 65.4); --spot: oklch(47.4% 0.138 10.7); --shade: oklch(53.6% 0.093 61.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(ellipse at 50% 95%,var(--light),transparent 70%),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.57s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translate(11px,44px)}}
    @keyframes flash {to {transform:scaleX(.91)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
