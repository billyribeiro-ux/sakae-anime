<script lang="ts">
  import '@fontsource-variable/newsreader';
  const stock = 'Mulberry sheet';
  const color = 'Coral and walnut';
</script>

<main>
  <section aria-label="Fan Club">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A pleated paper fan spreads across a collector edition.">
      <g class="swing">{#each Array.from({length:20},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*7.25-65)+' 400 786)'}><path d="M400 786L327 196L400 58Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}</g><circle cx="400" cy="784" r="42" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="pulse"><text x="313" y="310" text-anchor="middle" textLength="481" lengthAdjust="spacingAndGlyphs" font-size="285" fill="var(--paper)" stroke="var(--ink)" stroke-width="6" transform="rotate(0 313 310)" >Fan</text></g><text x="446" y="676" text-anchor="middle" textLength="630" lengthAdjust="spacingAndGlyphs" font-size="310" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(-9 446 676)" >Club</text>
    </svg>
  </section>
  <header><b>MF • 08</b> <span>Open press</span></header>
  <div><h1>Fan Club</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Fan Club　/　Mulberry sheet</strong>
    <p>A pleated paper fan spreads across a collector edition.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(67.5% 0.054 144.1); --paper: oklch(93.5% 0.024 77.5); --ink: oklch(30.4% 0.051 43.9); --spot: oklch(69.4% 0.163 34.6); --shade: oklch(77.2% 0.089 75.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
    main {grid-template-areas:"folio frame" "paper frame" "button frame";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 3.05s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 1.75s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:scaleY(.81) rotate(-13deg)}}
    @keyframes drag {to{transform:translateX(114px)}}
  }
  section{border-bottom:11px double var(--ink)}
</style>
