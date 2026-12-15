<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const attraction = 'Prism Choir';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*17)+')'}><path d="M142 569L871 569L509 60Z" fill="none" stroke="var(--spot)" stroke-width="6" /></g>
        {/each}</g><path d="M271 522L500 159L735 522Z" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M235 555L500 112L760 555Z" fill="none" stroke="var(--ink)" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 29" class="bulbs"/><g class="pulse"><text x="500" y="457" text-anchor="middle" textLength="873" lengthAdjust="spacingAndGlyphs" font-size="252" fill="var(--ink)" stroke="var(--paper)" stroke-width="24" transform="rotate(0 500 457)" >PRISM</text></g><text x="499" y="608" text-anchor="middle" textLength="462" lengthAdjust="spacingAndGlyphs" font-size="80" fill="var(--light)" stroke="var(--paper)" stroke-width="10" transform="rotate(0 499 608)" >C H O I R</text>
    </svg>
  </div>
  <output>00:10 <small>Aurora Hall</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Prism Choir　/　Aurora Hall</strong>
    <p>00:10　·　Five voices split one white beam into bands of colour.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(96.1% 0.131 105.8); --paper: oklch(19.6% 0.079 287.4); --ink: oklch(98.6% 0.013 208.8); --spot: oklch(88.4% 0.096 193.9); --shade: oklch(63.8% 0.208 5.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:conic-gradient(from 120deg at 60% 50%,var(--shade),transparent 15%,transparent 84%,var(--spot)),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.97s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:scaleY(.84)}}
    @keyframes flash {to {transform:rotateX(38deg)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>
