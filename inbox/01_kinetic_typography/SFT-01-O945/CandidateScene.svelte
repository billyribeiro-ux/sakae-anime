<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const stock = 'Translucent';
  const color = 'Steel and lilac';
</script>

<main>
  <section aria-label="Soap Film">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Curved bands slide across a taut soap film.">
      <circle cx="400" cy="427" r="351" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*20)+' 404 432)'}><ellipse cx="404" cy="432" rx="327" ry="42" fill="none" stroke="var(--light)" stroke-width="9"/></g>
        {/each}</g><g class="pulse"><text x="392" y="333" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="214" fill="var(--paper)" stroke="var(--ink)" stroke-width="17" transform="rotate(15 392 333)" >SOAP</text></g><text x="439" y="716" text-anchor="middle" textLength="630" lengthAdjust="spacingAndGlyphs" font-size="219" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(-15 439 716)" >FILM</text>
    </svg>
  </section>
  <header><b>MF • 20</b> <span>Open press</span></header>
  <div><h1>Soap Film</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Soap Film　/　Translucent</strong>
    <p>Curved bands slide across a taut soap film.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.2% 0.040 185.0); --paper: oklch(90.1% 0.028 276.8); --ink: oklch(25.1% 0.039 285.4); --spot: oklch(72.0% 0.092 190.8); --shade: oklch(66.9% 0.143 281.4);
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
    .swing {transform-box:fill-box;transform-origin:center;animation:print 3.05s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 3.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(54deg) scaleX(.72)}}
    @keyframes drag {to{transform:rotate(-26deg)}}
  }
  
</style>
