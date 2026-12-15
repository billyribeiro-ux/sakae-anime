<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const stock = 'Linen stock';
  const color = 'Marine and signal';
</script>

<main>
  <section aria-label="Dock 04">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Cranes lift a cargo container from the quay.">
      <g class="swing"><path d="M99 360L391 37L686 360M391 0V87" fill="none" stroke="var(--ink)" stroke-width="13" /><rect x="51" y="353" width="692" height="315" rx="0" fill="var(--shade)" stroke="var(--ink)" stroke-width="12" />{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*55)+' '+(j*0)+')'}><rect x="99" y="377" width="31" height="268" rx="1" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g><g class="pulse"><text x="396" y="314" text-anchor="middle" textLength="650" lengthAdjust="spacingAndGlyphs" font-size="237" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(0 396 314)" >DOCK</text></g><text x="430" y="830" text-anchor="middle" textLength="547" lengthAdjust="spacingAndGlyphs" font-size="479" fill="var(--spot)" stroke="var(--paper)" stroke-width="14" transform="rotate(0 430 830)" >04</text>
    </svg>
  </section>
  <header><b>MF • 14</b> <span>Open press</span></header>
  <div><h1>Dock 04</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Dock 04　/　Linen stock</strong>
    <p>Cranes lift a cargo container from the quay.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(85.3% 0.083 181.4); --paper: oklch(93.4% 0.052 79.4); --ink: oklch(32.1% 0.078 257.2); --spot: oklch(49.9% 0.218 262.5); --shade: oklch(70.5% 0.192 38.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
    main {grid-template-areas:"frame paper" "frame folio" "frame button";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.51s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 3.25s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(8deg) translateY(67px)}}
    @keyframes drag {to{transform:translateX(-67px)}}
  }
  section{background:repeating-linear-gradient(135deg,transparent 0 46px,var(--light) 46px 49px)}
</style>
