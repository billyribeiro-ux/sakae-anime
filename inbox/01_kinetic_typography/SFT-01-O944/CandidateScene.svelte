<script lang="ts">
  import '@fontsource-variable/unbounded';
  const stock = 'Newsprint';
  const color = 'Pink and black';
</script>

<main>
  <section aria-label="Bass Drop">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A heavy speaker cone presses a wave into pink ink.">
      <g class="swing">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 400 433)'}><path d="M395 -49L426 291L513 469Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="400" cy="439" r="208" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="400" cy="439" r="93" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="pulse"><text x="394" y="265" text-anchor="middle" textLength="761" lengthAdjust="spacingAndGlyphs" font-size="326" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 394 265)" >BASS</text></g><text x="392" y="870" text-anchor="middle" textLength="756" lengthAdjust="spacingAndGlyphs" font-size="301" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 392 870)" >DROP</text>
    </svg>
  </section>
  <header><b>MF • 19</b> <span>Open press</span></header>
  <div><h1>Bass Drop</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Bass Drop　/　Newsprint</strong>
    <p>A heavy speaker cone presses a wave into pink ink.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(54.3% 0.281 293.0); --paper: oklch(81.1% 0.136 340.6); --ink: oklch(15.9% 0.048 301.5); --spot: oklch(63.1% 0.223 10.0); --shade: oklch(92.7% 0.206 117.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {overflow:clip;box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"folio folio" "frame frame" "paper button";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1.3fr 1fr;gap:2dvh 3vw;padding:3dvh 4vw}
  section {position:relative;grid-area:frame;overflow:hidden;}
  svg {position:absolute;inset:0;width:100%;height:100%}
  text {paint-order:stroke;stroke-linejoin:round;font-style:italic}
  section::after {content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(var(--ink) .7px,transparent 1px) 0 0 / 4px 4px;opacity:.15}
  header {grid-area:folio;display:flex;align-items:center;justify-content:space-between;text-transform:uppercase;font:600 clamp(.84rem,1.3vw,2rem)/1.2 system-ui;letter-spacing:.05em}
  div {grid-area:paper;align-self:center}
  p {font:500 clamp(.86rem,1.5vw,1.6rem)/1.28 system-ui;margin:.6em 0 0}
  h1 {font-size:clamp(1.65rem,6vw,3.5rem);line-height:1.04;margin:0}
  main>button {grid-area:button;align-self:end;min-height:8dvh;font-size:clamp(.91rem,1.55vw,1.5rem);padding:.35em}

  aside {background:var(--ink);color:var(--paper);width:min(70vw,26rem);padding:2rem;font:500 clamp(1rem,1.6vw,1.35rem)/1.5 system-ui;border:0}
  aside button {color:var(--ink)}
  aside::backdrop {background:oklch(12% .04 260/.68)}
  @media (min-width:940px) {
    main {grid-template-areas:"frame paper" "frame folio" "frame button";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.78s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.75s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(-82deg)}}
    @keyframes drag {to{transform:translateY(77px) scaleY(.65)}}
  }
  
  main{background:repeating-linear-gradient(170deg,var(--paper) 0 6%,var(--spot) 6% 6.6%)}
  section{border-radius:6rem;background:var(--shade)}
  section circle{fill:var(--ink)}
  @media(max-width:939px){main{grid-template-areas:"button paper" "frame frame" "folio folio";grid-template-columns:1fr 1.35fr}div{text-align:right}section{border-radius:12rem}}
  section circle{fill:var(--spot);stroke:var(--ink);stroke-width:6px} section circle:last-of-type{fill:var(--ink)}
</style>
