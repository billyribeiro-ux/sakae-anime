<script lang="ts">
  import '@fontsource-variable/newsreader';
  const attraction = 'Tea Theatre';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <path d="M770 373Q989 267 930 454Q883 574 749 531" fill="none" stroke="var(--ink)" stroke-width="39" /><path d="M136 323H842Q795 644 516 644T136 323Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="9" /><ellipse cx="486" cy="323" rx="350" ry="53" fill="var(--spot)" stroke="var(--ink)" stroke-width="9"/><ellipse cx="488" cy="657" rx="410" ry="27" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*138)+' '+(j*0)+')'}><path d="M339 244Q230 189 318 144T339 58" fill="none" stroke="var(--spot)" stroke-width="14" /></g>
        {/each}</g><path d="M172 411Q491 485 805 401" fill="none" stroke="var(--light)" stroke-width="19" stroke-linecap="round" stroke-dasharray="1 37" class="bulbs"/><g class="pulse"><text x="486" y="321" text-anchor="middle" textLength="453" lengthAdjust="spacingAndGlyphs" font-size="225" fill="var(--light)" stroke="var(--ink)" stroke-width="13" transform="rotate(0 486 321)" >Tea</text></g><text x="481" y="556" text-anchor="middle" textLength="451" lengthAdjust="spacingAndGlyphs" font-size="127" fill="var(--ink)" stroke="var(--shade)" stroke-width="17" transform="rotate(0 481 556)" >Theatre</text>
    </svg>
  </div>
  <output>17:30 <small>Porcelain Hall</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Tea Theatre　/　Porcelain Hall</strong>
    <p>17:30　·　Tiny dancers perform around a single pot of oolong.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(99.4% 0.020 103.7); --paper: oklch(95.8% 0.050 88.1); --ink: oklch(33.2% 0.032 198.9); --spot: oklch(56.8% 0.127 40.1); --shade: oklch(83.3% 0.040 138.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(to top,var(--shade) 8%,transparent 8%),var(--paper) }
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
    main {grid-template-areas:"art hall" "art time" "art open";grid-template-columns:74fr 26fr;grid-template-rows:auto 1fr auto;text-align:right;padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.20s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.57s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translateY(-48px) skewX(11deg)}}
    @keyframes flash {to {transform:scaleX(1.16)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
