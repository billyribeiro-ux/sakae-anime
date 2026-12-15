<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const stock = 'Heavy pulp';
  const color = 'Amber and graphite';
</script>

<main>
  <section aria-label="Yard Light">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A cable lamp throws a triangular beam on warm stone.">
      <path d="M397 0V317" fill="none" stroke="var(--ink)" stroke-width="14" /><g class="swing"><path d="M352 302L42 849H788L450 302Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M168 304Q397 34 641 304Z" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="402" cy="315" r="57" fill="var(--ink)" stroke="none" stroke-width="0"/></g><g class="pulse"><text x="362" y="527" text-anchor="middle" textLength="655" lengthAdjust="spacingAndGlyphs" font-size="198" fill="var(--ink)" stroke="var(--paper)" stroke-width="15" transform="rotate(0 362 527)" >YARD</text></g><text x="407" y="811" text-anchor="middle" textLength="726" lengthAdjust="spacingAndGlyphs" font-size="230" fill="var(--paper)" stroke="var(--ink)" stroke-width="12" transform="rotate(0 407 811)" >LIGHT</text>
    </svg>
  </section>
  <header><b>MF • 21</b> <span>Open press</span></header>
  <div><h1>Yard Light</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Yard Light　/　Heavy pulp</strong>
    <p>A cable lamp throws a triangular beam on warm stone.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(78.2% 0.132 160.8); --paper: oklch(26.5% 0.016 269.1); --ink: oklch(92.8% 0.025 71.5); --spot: oklch(80.0% 0.153 75.6); --shade: oklch(52.1% 0.097 43.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  text {paint-order:stroke;stroke-linejoin:round;}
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
    main {grid-template-areas:"frame folio" "frame paper" "frame button";grid-template-columns:70fr 30fr;grid-template-rows:auto 1fr auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.24s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 3.25s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(-5deg) skewX(12deg)}}
    @keyframes drag {to{transform:translateX(81px)}}
  }
  section{border:1px solid var(--shade)}
</style>
