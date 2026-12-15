<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const attraction = 'Starlit Revue';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing"><path d="M500 7 548 151 662 50 631 199 780 168 679 282 823 330 679 378 780 491 631 461 662 610 548 509 500 653 452 509 339 610 369 461 220 492 321 378 177 330 321 282 220 168 369 199 338 50 452 151Z" fill="var(--shade)" stroke="var(--spot)" stroke-width="15" /><path d="M500 35 538 190 648 75 603 227 755 182 640 292 795 330 640 368 755 477 603 433 648 585 538 470 500 625 462 470 353 585 397 433 245 478 360 368 205 330 360 292 245 182 397 227 352 75 462 190Z" fill="var(--paper)" stroke="var(--light)" stroke-width="5" /></g><rect x="49" y="249" width="901" height="257" rx="98" fill="var(--spot)" stroke="var(--paper)" stroke-width="24" /><path d="M139 275H861A90 90 0 0 1 861 480H139A90 90 0 0 1 139 275Z" fill="none" stroke="var(--light)" stroke-width="17" stroke-linecap="round" stroke-dasharray="1 35" class="bulbs"/><g class="pulse"><text x="500" y="436" text-anchor="middle" textLength="695" lengthAdjust="spacingAndGlyphs" font-size="195" fill="var(--ink)" stroke="var(--paper)" stroke-width="14" transform="rotate(0 500 436)" >STARLIT</text></g><text x="500" y="606" text-anchor="middle" textLength="340" lengthAdjust="spacingAndGlyphs" font-size="128" fill="var(--light)" stroke="var(--paper)" stroke-width="15" transform="rotate(-9 500 606)" >Revue</text>
    </svg>
  </div>
  <output>19:30 <small>Stage Royal</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Starlit Revue　/　Stage Royal</strong>
    <p>19:30　·　Seven tap dancers open under a single silver star.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(91.7% 0.120 93.0); --paper: oklch(19.9% 0.053 292.9); --ink: oklch(98.8% 0.018 92.7); --spot: oklch(55.2% 0.188 12.9); --shade: oklch(35.8% 0.094 352.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(ellipse at 50% 44%,var(--shade),transparent 68%),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.17s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(30deg)}}
    @keyframes flash {to {transform:scale(.94)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  @media(max-width:919px) {
    main{background:repeating-conic-gradient(from 0deg,var(--paper) 0deg 9deg,var(--shade) 9deg 18deg)}
    div{scale:1 1.27}
    header,output{background:var(--paper);border-block:1px solid var(--light);padding:1dvh}
  }
  @media(min-width:920px){div{scale:1.23}}
</style>
