<script lang="ts">
  import '@fontsource-variable/newsreader';
  const stock = 'Laid sheet';
  const color = 'Olive and pearl';
</script>

<main>
  <section aria-label="Garden Gate">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Forged curls cast shadows over the iron gates.">
      <g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*94)+' '+(j*0)+')'}><path d="M109 845V294C110 92 252 197 181 263C110 338 59 292 122 218" fill="none" stroke="var(--shade)" stroke-width="13" /></g>
        {/each}</g><ellipse cx="409" cy="408" rx="345" ry="196" fill="var(--spot)" stroke="var(--ink)" stroke-width="4"/><g class="pulse"><text x="393" y="388" text-anchor="middle" textLength="680" lengthAdjust="spacingAndGlyphs" font-size="203" fill="var(--paper)" stroke="none" stroke-width="0" transform="rotate(0 393 388)" >Garden</text></g><text x="417" y="563" text-anchor="middle" textLength="463" lengthAdjust="spacingAndGlyphs" font-size="179" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 417 563)" >Gate</text>
    </svg>
  </section>
  <header><b>MF • 18</b> <span>Open press</span></header>
  <div><h1>Garden Gate</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Garden Gate　/　Laid sheet</strong>
    <p>Forged curls cast shadows over the iron gates.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(87.4% 0.098 70.9); --paper: oklch(93.1% 0.033 105.2); --ink: oklch(27.9% 0.035 129.1); --spot: oklch(64.0% 0.091 121.8); --shade: oklch(64.3% 0.053 75.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.51s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.50s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translate(-41px,-138px) skewY(12deg)}}
    @keyframes drag {to{transform:translateY(39px)}}
  }
  section{border:8px double var(--ink);border-radius:48% 48% 0 0}
</style>
