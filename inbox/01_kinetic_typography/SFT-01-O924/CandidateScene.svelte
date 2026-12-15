<script lang="ts">
  import '@fontsource-variable/unbounded';
  const attraction = 'Wiggle';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*155)+')'}><path d="M95 158L288 59L499 156L748 63L932 167" fill="none" stroke="var(--shade)" stroke-width="82" /></g>
        {/each}</g><path d="M120 181Q224 31 454 169T901 89M113 615Q241 497 434 601T913 559" fill="none" stroke="var(--ink)" stroke-width="27" stroke-linecap="round" stroke-dasharray="1 54" class="bulbs"/><g class="pulse"><text x="478" y="325" text-anchor="middle" textLength="719" lengthAdjust="spacingAndGlyphs" font-size="290" fill="var(--spot)" stroke="var(--paper)" stroke-width="34" transform="rotate(9 478 325)" >WIG</text></g><text x="561" y="574" text-anchor="middle" textLength="650" lengthAdjust="spacingAndGlyphs" font-size="287" fill="var(--ink)" stroke="var(--paper)" stroke-width="31" transform="rotate(-9 561 574)" >GLE</text>
    </svg>
  </div>
  <output>21:50 <small>Elastic Floor</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Wiggle　/　Elastic Floor</strong>
    <p>21:50　·　An elastic stage bends around the dancers as the bass drops.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(90.7% 0.174 120.4); --paper: oklch(23.2% 0.028 144.6); --ink: oklch(96.7% 0.037 91.7); --spot: oklch(77.4% 0.179 337.9); --shade: oklch(58.6% 0.144 154.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(12deg,var(--shade),transparent 26%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.95s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.77s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:skewY(11deg)}}
    @keyframes flash {to {transform:skewX(-16deg)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  @media(max-width:919px) {
  main {grid-template-areas:"time hall" "art art" "open open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;align-items:center;background:repeating-linear-gradient(-56deg,var(--shade) 0 2em,var(--paper) 2em 2.2em)}
  header,output{background:var(--paper);padding:.75rem 0}
  h1{font-size:1.6rem}
  div{height:82%;background:var(--paper);clip-path:polygon(4% 0,100% 14%,100% 94%,10% 100%,0 53%)}
  svg{scale:.91 1.23}
  main>button{background:var(--spot);color:var(--paper)}
  }
</style>
