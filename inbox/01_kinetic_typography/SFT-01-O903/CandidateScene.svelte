<script lang="ts">
  import '@fontsource-variable/newsreader';
  const attraction = 'Pearl Waltz';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*13.091-65)+' 500 585)'}><ellipse cx="500" cy="392" rx="80" ry="300" fill="var(--light)" stroke="var(--shade)" stroke-width="6"/></g>
        {/each}</g><circle cx="500" cy="462" r="173" fill="var(--spot)" stroke="var(--ink)" stroke-width="9"/><path d="M140 549Q500 833 860 549" fill="none" stroke="var(--ink)" stroke-width="32" stroke-linecap="round" stroke-dasharray="1 46" class="bulbs"/><g class="pulse"><text x="500" y="410" text-anchor="middle" textLength="740" lengthAdjust="spacingAndGlyphs" font-size="245" fill="var(--ink)" stroke="var(--light)" stroke-width="20" transform="rotate(0 500 410)" >Pearl</text></g><text x="500" y="546" text-anchor="middle" textLength="379" lengthAdjust="spacingAndGlyphs" font-size="72" fill="var(--light)" stroke="var(--spot)" stroke-width="4" transform="rotate(0 500 546)" >W A L T Z</text>
    </svg>
  </div>
  <output>20:00 <small>Lake Salon</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Pearl Waltz　/　Lake Salon</strong>
    <p>20:00　·　The strings play in pairs as the shell opens over the water.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.8% 0.035 94.5); --paper: oklch(92.4% 0.032 78.2); --ink: oklch(28.5% 0.034 330.7); --spot: oklch(48.6% 0.130 11.5); --shade: oklch(68.4% 0.079 72.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:repeating-linear-gradient(90deg,transparent 0 12%,color-mix(in oklch,var(--shade) 18%,transparent) 12% 12.2%),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.57s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:scaleX(.8) translateY(-25px)}}
    @keyframes flash {to {transform:translateY(26px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
