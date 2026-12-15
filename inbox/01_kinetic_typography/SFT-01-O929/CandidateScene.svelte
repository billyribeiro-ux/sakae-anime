<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const stock = 'Electric blue';
  const color = 'Acid chartreuse';
</script>

<main>
  <section aria-label="Kilo Hertz">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A tuning fork and its afterimage create a graph of sound.">
      <g class="swing">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*47)+' '+(j*11)+')'}><path d="M37 196L37 420Q37 611 297 606L297 193" fill="none" stroke="var(--spot)" stroke-width="10" /></g>
        {/each}</g><path d="M9 442H783" fill="none" stroke="var(--ink)" stroke-width="9" /><g class="pulse"><text x="327" y="177" text-anchor="middle" textLength="612" lengthAdjust="spacingAndGlyphs" font-size="211" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 327 177)" >KILO</text></g><text x="452" y="860" text-anchor="middle" textLength="645" lengthAdjust="spacingAndGlyphs" font-size="180" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 452 860)" >HERTZ</text>
    </svg>
  </section>
  <header><b>MF • 04</b> <span>Open press</span></header>
  <div><h1>Kilo Hertz</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Kilo Hertz　/　Electric blue</strong>
    <p>A tuning fork and its afterimage create a graph of sound.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(61.9% 0.228 32.2); --paper: oklch(38.4% 0.199 266.1); --ink: oklch(98.6% 0.011 321.3); --spot: oklch(93.9% 0.224 120.3); --shade: oklch(34.3% 0.113 300.5);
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
    main {grid-template-areas:"folio paper button" "frame frame frame";grid-template-columns:26fr 49fr 25fr;grid-template-rows:auto 1fr;padding:4dvh 3vw}
    h1 {font-size:min(3.5vw,9dvh);letter-spacing:-.036em}
    p {display:none}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 3.05s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.50s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:skewX(-19deg) scaleX(.85)}}
    @keyframes drag {to{transform:translateX(140px)}}
  }
  section {background:repeating-linear-gradient(90deg,transparent 0 6%,var(--shade) 6% 6.2%)}
</style>
