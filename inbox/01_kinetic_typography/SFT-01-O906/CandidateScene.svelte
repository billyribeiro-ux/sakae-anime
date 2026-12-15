<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const attraction = 'High Brass';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*112)+')'}><path d="M117 162H771Q859 162 859 61V257Q853 207 771 207H117Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="7" /></g>
        {/each}<g class="swing"><path d="M857 42 872 113 933 73 893 134 964 149 893 164 933 225 872 185 857 256 842 185 781 225 821 164 750 149 821 134 781 73 842 113Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g><path d="M87 81V649" fill="none" stroke="var(--spot)" stroke-width="29" stroke-linecap="round" stroke-dasharray="1 48" class="bulbs"/><g class="pulse"><text x="430" y="357" text-anchor="middle" textLength="664" lengthAdjust="spacingAndGlyphs" font-size="261" fill="var(--ink)" stroke="var(--paper)" stroke-width="22" transform="rotate(0 430 357)" >HIGH</text></g><text x="525" y="554" text-anchor="middle" textLength="763" lengthAdjust="spacingAndGlyphs" font-size="228" fill="var(--paper)" stroke="var(--ink)" stroke-width="23" transform="rotate(0 525 554)" >BRASS</text>
    </svg>
  </div>
  <output>21:00 <small>Balcony B</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>High Brass　/　Balcony B</strong>
    <p>21:00　·　The brass band plays across the balcony rail.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(89.0% 0.154 99.2); --paper: oklch(26.2% 0.011 107.1); --ink: oklch(93.2% 0.069 89.1); --spot: oklch(64.0% 0.192 34.8); --shade: oklch(64.3% 0.101 73.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(ellipse at 50% 44%,var(--shade),transparent 68%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.45s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.17s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(-45deg) scale(.8)}}
    @keyframes flash {to {transform:translateX(56px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  main {background:linear-gradient(120deg,var(--paper) 36%,var(--spot) 36% 44%,var(--shade) 44% 60%,var(--paper) 60%)}
  div {rotate:6deg}
  @media(max-width:919px) {
    main{background:linear-gradient(to bottom,var(--paper) 0 17%,var(--spot) 17% 69%,var(--paper) 69%)}
    svg{scale:1 1.35}
    header{background:var(--paper)}
  }
</style>
