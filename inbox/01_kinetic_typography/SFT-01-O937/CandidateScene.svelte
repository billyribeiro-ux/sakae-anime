<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const stock = 'Rice paper';
  const color = 'Indigo dip';
</script>

<main>
  <section aria-label="Water Bowl">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A shallow bowl holds one floating reflection.">
      <g class="swing">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*-18)+')'}><ellipse cx="394" cy="527" rx="216" ry="67" fill="none" stroke="var(--spot)" stroke-width="4"/></g>
        {/each}</g><path d="M67 468H751C725 858 107 882 67 468" fill="var(--ink)" stroke="none" stroke-width="0" /><g class="pulse"><text x="374" y="260" text-anchor="middle" textLength="601" lengthAdjust="spacingAndGlyphs" font-size="222" fill="var(--ink)" stroke="var(--paper)" stroke-width="11" transform="rotate(0 374 260)" >Water</text></g><text x="395" y="689" text-anchor="middle" textLength="427" lengthAdjust="spacingAndGlyphs" font-size="173" fill="var(--paper)" stroke="none" stroke-width="0" transform="rotate(0 395 689)" >Bowl</text>
    </svg>
  </section>
  <header><b>MF • 12</b> <span>Open press</span></header>
  <div><h1>Water Bowl</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Water Bowl　/　Rice paper</strong>
    <p>A shallow bowl holds one floating reflection.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(38.5% 0.073 357.2); --paper: oklch(92.0% 0.019 100.1); --ink: oklch(31.8% 0.068 263.8); --spot: oklch(52.8% 0.163 264.1); --shade: oklch(72.3% 0.119 34.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:print 3.05s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.75s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:scaleX(1.65)}}
    @keyframes drag {to{transform:translateX(95px) rotate(13deg)}}
  }
  section{border-radius:47%;background:radial-gradient(ellipse,var(--paper) 51%,var(--shade) 51% 59%,transparent 59%)}
</style>
