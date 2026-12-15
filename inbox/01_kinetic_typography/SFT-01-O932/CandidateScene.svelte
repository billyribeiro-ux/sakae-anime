<script lang="ts">
  import '@fontsource-variable/archivo';
  const stock = 'Gloss stock';
  const color = 'Blue and scarlet';
</script>

<main>
  <section aria-label="Pick Up">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Two record sleeves fan out around a bouncing circular label.">
      <g transform="rotate(-9 390 460)"><rect x="98" y="210" width="693" height="621" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g><circle cx="406" cy="501" r="311" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*60)+' '+(j*0)+')'}><rect x="330" y="344" width="34" height="298" rx="14" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="401" cy="494" r="63" fill="var(--paper)" stroke="none" stroke-width="0"/></g><g class="pulse"><text x="337" y="261" text-anchor="middle" textLength="639" lengthAdjust="spacingAndGlyphs" font-size="309" fill="var(--paper)" stroke="var(--ink)" stroke-width="23" transform="rotate(0 337 261)" >PICK</text></g><text x="504" y="874" text-anchor="middle" textLength="558" lengthAdjust="spacingAndGlyphs" font-size="301" fill="var(--shade)" stroke="var(--paper)" stroke-width="16" transform="rotate(0 504 874)" >UP</text>
    </svg>
  </section>
  <header><b>MF • 07</b> <span>Open press</span></header>
  <div><h1>Pick Up</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Pick Up　/　Gloss stock</strong>
    <p>Two record sleeves fan out around a bouncing circular label.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(92.2% 0.113 118.1); --paper: oklch(97.1% 0.024 77.5); --ink: oklch(26.5% 0.060 257.8); --spot: oklch(46.3% 0.206 262.1); --shade: oklch(62.0% 0.212 31.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.78s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 3.25s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(180deg)}}
    @keyframes drag {to{transform:translateX(93px)}}
  }
  
</style>
