<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const stock = 'Silver laminate';
  const color = 'Cobalt and frost';
</script>

<main>
  <section aria-label="Tin Foil">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A folded sheet casts a second blue shadow.">
      <path d="M80 108L483 22L632 381L738 857L177 816Z" fill="var(--shade)" stroke="none" stroke-width="0" /><g class="swing"><path d="M80 108L632 381L177 816Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M80 108L487 17L632 381Z" fill="var(--light)" stroke="none" stroke-width="0" /></g><g class="pulse"><text x="316" y="422" text-anchor="middle" textLength="516" lengthAdjust="spacingAndGlyphs" font-size="418" fill="var(--ink)" stroke="var(--paper)" stroke-width="15" transform="rotate(-8 316 422)" >Tin</text></g><text x="471" y="836" text-anchor="middle" textLength="552" lengthAdjust="spacingAndGlyphs" font-size="368" fill="var(--paper)" stroke="var(--ink)" stroke-width="15" transform="rotate(5 471 836)" >Foil</text>
    </svg>
  </section>
  <header><b>MF • 10</b> <span>Open press</span></header>
  <div><h1>Tin Foil</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Tin Foil　/　Silver laminate</strong>
    <p>A folded sheet casts a second blue shadow.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(99.9% 0.007 106.5); --paper: oklch(93.8% 0.027 234.0); --ink: oklch(29.3% 0.057 276.7); --spot: oklch(48.5% 0.230 268.0); --shade: oklch(51.3% 0.119 287.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
    main {grid-template-areas:"paper frame" "folio frame" "button frame";grid-template-columns:27fr 73fr;grid-template-rows:1fr auto auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.51s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.25s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:skewY(22deg)}}
    @keyframes drag {to{transform:scaleX(.73) translateX(-42px)}}
  }
  section{background:linear-gradient(36deg,var(--light),transparent 48%,var(--light))}
</style>
