<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const stock = 'Satin sheet';
  const color = 'Lemon and magenta';
</script>

<main>
  <section aria-label="Candy Peel">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Long strips of spun sugar loop and cross on the page.">
      <g class="swing">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*115)+')'}><path d="M-104 60C18 299 286 -102 404 88S708 246 859 38" fill="none" stroke="var(--light)" stroke-width="44" /></g>
        {/each}</g><text x="386" y="301" text-anchor="middle" textLength="691" lengthAdjust="spacingAndGlyphs" font-size="208" fill="var(--spot)" stroke="var(--paper)" stroke-width="24" transform="rotate(8 386 301)" >CANDY</text><g class="pulse"><text x="394" y="709" text-anchor="middle" textLength="699" lengthAdjust="spacingAndGlyphs" font-size="360" fill="var(--paper)" stroke="var(--spot)" stroke-width="25" transform="rotate(-9 394 709)" >PEEL</text></g>
    </svg>
  </section>
  <header><b>MF • 05</b> <span>Open press</span></header>
  <div><h1>Candy Peel</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Candy Peel　/　Satin sheet</strong>
    <p>Long strips of spun sugar loop and cross on the page.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(95.2% 0.192 107.3); --paper: oklch(77.8% 0.170 338.6); --ink: oklch(23.1% 0.084 299.8); --spot: oklch(45.0% 0.183 358.4); --shade: oklch(46.0% 0.225 292.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
    main {grid-template-areas:"folio frame" "paper frame" "button frame";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.24s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.75s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translateY(-87px)}}
    @keyframes drag {to{transform:rotate(16deg)}}
  }
  
</style>
