<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const attraction = 'Last Train';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <path d="M57 649L443 67H606L923 650Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*79)+')'}><path d="M186 290H825" fill="none" stroke="var(--paper)" stroke-width="16" /></g>
        {/each}<g class="swing"><rect x="192" y="167" width="612" height="354" rx="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*455)+' '+(j*0)+')'}><circle cx="268" cy="435" r="50" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}<circle cx="506" cy="156" r="64" fill="var(--light)" stroke="var(--paper)" stroke-width="9"/></g><path d="M87 632L418 144M939 632L629 144" fill="none" stroke="var(--spot)" stroke-width="18" stroke-linecap="round" stroke-dasharray="1 38" class="bulbs"/><g class="pulse"><text x="493" y="356" text-anchor="middle" textLength="513" lengthAdjust="spacingAndGlyphs" font-size="191" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 493 356)" >LAST</text></g><text x="497" y="585" text-anchor="middle" textLength="548" lengthAdjust="spacingAndGlyphs" font-size="222" fill="var(--spot)" stroke="var(--paper)" stroke-width="18" transform="rotate(-8 497 585)" >Train</text>
    </svg>
  </div>
  <output>03:40 <small>Rail Shed</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Last Train　/　Rail Shed</strong>
    <p>03:40　·　A shadow orchestra rides the last train through the pavilion.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(85.2% 0.155 83.3); --paper: oklch(19.0% 0.028 296.7); --ink: oklch(93.3% 0.036 74.1); --spot: oklch(66.3% 0.182 38.1); --shade: oklch(37.0% 0.085 13.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(ellipse at 30% 100%,var(--shade),transparent 50%),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.17s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:translateY(-31px) scale(.85)}}
    @keyframes flash {to {transform:translateX(30px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  @media(max-width:919px) {
    main{grid-template-areas:"hall hall" "art art" "time open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;align-items:center}
    div{height:100%;background:repeating-linear-gradient(90deg,transparent 0 24px,var(--shade) 24px 25px);border-block:3px solid var(--spot)}
    svg{scale:1 1.37}
    main>button{color:var(--light)}
  }
  div{pointer-events:none} main>button {position:relative;z-index:1}
</style>
