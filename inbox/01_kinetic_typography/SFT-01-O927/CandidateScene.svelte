<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const stock = 'Kozo fibre';
  const color = 'Sumi and rust';
</script>

<main>
  <section aria-label="Stone Rain">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A fine curtain of rain splits around one suspended river stone.">
      <g class="swing">{#each Array.from({length:21},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*51)+' '+(j*0)+')'}><path d="M-222 40L51 882" fill="none" stroke="var(--ink)" stroke-width="3" /></g>
        {/each}</g><ellipse cx="405" cy="591" rx="320" ry="204" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="512" cy="221" r="140" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="pulse"><text x="365" y="393" text-anchor="middle" textLength="580" lengthAdjust="spacingAndGlyphs" font-size="258" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" transform="rotate(-18 365 393)" >Stone</text></g><text x="479" y="703" text-anchor="middle" textLength="462" lengthAdjust="spacingAndGlyphs" font-size="229" fill="var(--paper)" stroke="none" stroke-width="0" transform="rotate(0 479 703)" >Rain</text>
    </svg>
  </section>
  <header><b>MF • 02</b> <span>Open press</span></header>
  <div><h1>Stone Rain</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Stone Rain　/　Kozo fibre</strong>
    <p>A fine curtain of rain splits around one suspended river stone.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(71.6% 0.138 69.5); --paper: oklch(94.6% 0.016 106.7); --ink: oklch(28.2% 0.018 207.9); --spot: oklch(59.1% 0.176 33.8); --shade: oklch(67.8% 0.047 117.4);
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
    main {grid-template-areas:"paper frame" "folio frame" "button frame";grid-template-columns:27fr 73fr;grid-template-rows:1fr auto auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.51s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translate(-39px,-110px)}}
    @keyframes drag {to{transform:translateY(74px)}}
  }
  section{border-radius:48% 48% 0 0}
</style>
