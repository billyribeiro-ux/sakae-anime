<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const stock = 'Raw cotton';
  const color = 'Wine and stone';
</script>

<main>
  <section aria-label="Paper Moon">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A torn night sky slips behind a folded moon.">
      <circle cx="406" cy="409" r="320" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing"><path d="M-22 297L269 216L459 320L721 210L838 227V742L565 672L244 772L-32 738Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="404" cy="427" r="211" fill="var(--paper)" stroke="none" stroke-width="0"/></g><g class="pulse"><text x="384" y="299" text-anchor="middle" textLength="654" lengthAdjust="spacingAndGlyphs" font-size="249" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" transform="rotate(-8 384 299)" >Paper</text></g><text x="397" y="685" text-anchor="middle" textLength="611" lengthAdjust="spacingAndGlyphs" font-size="233" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" transform="rotate(8 397 685)" >Moon</text>
    </svg>
  </section>
  <header><b>MF • 22</b> <span>Open press</span></header>
  <div><h1>Paper Moon</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Paper Moon　/　Raw cotton</strong>
    <p>A torn night sky slips behind a folded moon.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(64.5% 0.140 51.2); --paper: oklch(92.3% 0.035 88.8); --ink: oklch(30.2% 0.012 9.3); --spot: oklch(52.0% 0.133 24.5); --shade: oklch(72.4% 0.031 102.9);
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
    main {grid-template-areas:"frame paper" "frame folio" "frame button";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.51s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 1.75s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translateY(-115px)}}
    @keyframes drag {to{transform:translate(-24px,68px)}}
  }
  
  main {background:linear-gradient(150deg,var(--ink) 56%,var(--spot) 56%);color:var(--paper)}
  main>button{color:var(--ink)}
  section{border:2px solid var(--paper);background:var(--ink)}
  section text{paint-order:stroke;stroke:var(--spot);stroke-width:14px;fill:var(--paper)}
  svg{scale:.9}
  @media(max-width:939px){section{border-radius:50%;background:var(--shade)}}
  @media(min-width:940px){main{grid-template-areas:"folio frame" "paper frame" "button frame";grid-template-columns:30fr 70fr}}
</style>
