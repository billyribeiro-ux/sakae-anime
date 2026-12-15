<script lang="ts">
  import '@fontsource-variable/archivo';
  const attraction = 'Roller Row';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*17)+')'}><ellipse cx="500" cy="347" rx="275" ry="207" fill="none" stroke="var(--paper)" stroke-width="11"/></g>
        {/each}<g class="swing"><rect x="151" y="163" width="686" height="372" rx="182" fill="var(--spot)" stroke="var(--ink)" stroke-width="15" /><path d="M339 195H670A155 155 0 0 1 670 501H339A155 155 0 0 1 339 195Z" fill="none" stroke="var(--paper)" stroke-width="18" stroke-linecap="round" stroke-dasharray="1 39" class="bulbs"/></g><g class="pulse"><text x="502" y="399" text-anchor="middle" textLength="903" lengthAdjust="spacingAndGlyphs" font-size="201" fill="var(--ink)" stroke="var(--shade)" stroke-width="18" transform="rotate(8 502 399)" >ROLLER</text></g><text x="495" y="594" text-anchor="middle" textLength="482" lengthAdjust="spacingAndGlyphs" font-size="113" fill="var(--paper)" stroke="var(--shade)" stroke-width="19" transform="rotate(8 495 594)" >R O W</text>
    </svg>
  </div>
  <output>19:00 <small>Oval Rink</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Roller Row　/　Oval Rink</strong>
    <p>19:00　·　Skaters draw an illuminated figure eight to a live disco set.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(78.7% 0.080 215.5); --paper: oklch(76.6% 0.149 46.0); --ink: oklch(32.5% 0.047 182.3); --spot: oklch(67.7% 0.214 34.2); --shade: oklch(93.1% 0.070 83.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:repeating-linear-gradient(7deg,transparent 0 4em,var(--light) 4em 6em),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.95s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.37s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(14deg)}}
    @keyframes flash {to {transform:translate(-23px,-29px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  text:last-child { fill:var(--ink);stroke:var(--paper) }
</style>
