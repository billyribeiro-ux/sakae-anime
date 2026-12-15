<script lang="ts">
  import '@fontsource-variable/fraunces';
  const stock = 'Flax pulp';
  const color = 'Plum and rose';
</script>

<main>
  <section aria-label="Fig Leaf">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A split fig and two curling leaves carry the name of the orchard stand.">
      <g class="swing"><path d="M399 529Q340 49 14 22Q5 445 399 529M395 488Q396 97 762 108Q799 502 395 488" fill="var(--shade)" stroke="none" stroke-width="0" /></g><path d="M363 205C373 408 72 450 119 684S761 963 716 629Q676 485 363 205" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*24.0)+' 423 636)'}><ellipse cx="427" cy="522" rx="13" ry="72" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}<g class="pulse"><text x="301" y="421" text-anchor="middle" textLength="492" lengthAdjust="spacingAndGlyphs" font-size="364" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 301 421)" >Fig</text></g><text x="451" y="822" text-anchor="middle" textLength="637" lengthAdjust="spacingAndGlyphs" font-size="339" fill="var(--ink)" stroke="var(--spot)" stroke-width="12" transform="rotate(0 451 822)" >Leaf</text>
    </svg>
  </section>
  <header><b>MF • 03</b> <span>Open press</span></header>
  <div><h1>Fig Leaf</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Fig Leaf　/　Flax pulp</strong>
    <p>A split fig and two curling leaves carry the name of the orchard stand.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(94.2% 0.106 104.2); --paper: oklch(91.5% 0.034 65.9); --ink: oklch(26.2% 0.068 351.7); --spot: oklch(71.1% 0.137 13.2); --shade: oklch(64.0% 0.113 119.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.78s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.25s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:rotate(-12deg)}}
    @keyframes drag {to{transform:translateX(94px)}}
  }
  
</style>
