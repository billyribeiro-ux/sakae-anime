<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const attraction = 'First Light';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:25},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*14.4)+' 500 360)'}><path d="M499 32L522 156L500 266Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="500" cy="360" r="207" fill="var(--ink)" stroke="none" stroke-width="0"/><path d="M235 355A265 265 0 1 1 765 355A265 265 0 1 1 235 355" fill="none" stroke="var(--light)" stroke-width="19" stroke-linecap="round" stroke-dasharray="1 39" class="bulbs"/><g class="pulse"><text x="501" y="344" text-anchor="middle" textLength="753" lengthAdjust="spacingAndGlyphs" font-size="194" fill="var(--paper)" stroke="var(--shade)" stroke-width="23" transform="rotate(0 501 344)" >FIRST</text></g><text x="514" y="503" text-anchor="middle" textLength="744" lengthAdjust="spacingAndGlyphs" font-size="209" fill="var(--shade)" stroke="var(--paper)" stroke-width="17" transform="rotate(0 514 503)" >LIGHT</text>
    </svg>
  </div>
  <output>05:30 <small>Eastern Gate</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>First Light　/　Eastern Gate</strong>
    <p>05:30　·　The glass gates throw the first sunbeam onto a choir of bells.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(46.0% 0.061 220.7); --paper: oklch(93.1% 0.042 56.8); --ink: oklch(72.2% 0.184 45.6); --spot: oklch(76.7% 0.147 61.0); --shade: oklch(26.9% 0.093 284.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(to top,var(--spot),transparent 49%),var(--paper) }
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
    main {grid-template-areas:"hall time" "art art" "open open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;header{text-align:left} output{text-align:right;font-size:2rem} button{justify-self:center;min-width:25vw};padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.20s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.97s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(41deg)}}
    @keyframes flash {to {transform:translateY(-38px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  header,output,main>button {color:var(--shade)}
  aside{background:var(--shade);color:var(--paper)}aside button{color:var(--shade)}div{scale:1.25}
</style>
