<script lang="ts">
  import '@fontsource-variable/unbounded';
  const stock = 'Safety yellow';
  const color = 'Black enamel';
</script>

<main>
  <section aria-label="Knock Out">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A spring mallet snaps down on the carnival bell.">
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*44)+')'}><rect x="0" y="0" width="800" height="15" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="swing"><g transform="rotate(-29 428 533)"><rect x="380" y="358" width="77" height="394" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="128" y="244" width="598" height="237" rx="64" fill="var(--spot)" stroke="var(--ink)" stroke-width="20" /></g></g><g class="pulse"><text x="389" y="341" text-anchor="middle" textLength="739" lengthAdjust="spacingAndGlyphs" font-size="210" fill="var(--paper)" stroke="var(--ink)" stroke-width="19" transform="rotate(0 389 341)" >KNOCK</text></g><text x="410" y="855" text-anchor="middle" textLength="773" lengthAdjust="spacingAndGlyphs" font-size="330" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 410 855)" >OUT</text>
    </svg>
  </section>
  <header><b>MF • 09</b> <span>Open press</span></header>
  <div><h1>Knock Out</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Knock Out　/　Safety yellow</strong>
    <p>A spring mallet snaps down on the carnival bell.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(95.2% 0.004 91.4); --paper: oklch(92.9% 0.195 107.1); --ink: oklch(17.3% 0.058 308.0); --spot: oklch(62.0% 0.201 34.3); --shade: oklch(66.7% 0.181 37.7);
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
    main {grid-template-areas:"folio paper button" "frame frame frame";grid-template-columns:26fr 49fr 25fr;grid-template-rows:auto 1fr;padding:4dvh 3vw}
    h1 {font-size:min(3.5vw,9dvh);letter-spacing:-.036em}
    p {display:none}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.24s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(45deg)}}
    @keyframes drag {to{transform:translateY(-118px)}}
  }
  
</style>
