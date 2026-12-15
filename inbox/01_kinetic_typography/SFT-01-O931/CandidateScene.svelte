<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const stock = 'Flecked paper';
  const color = 'Midnight and cream';
</script>

<main>
  <section aria-label="Nocturne">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A crescent moon projects a thin ladder into the night.">
      <circle cx="488" cy="282" r="254" fill="var(--light)" stroke="none" stroke-width="0"/><g class="swing"><circle cx="409" cy="191" r="201" fill="var(--paper)" stroke="none" stroke-width="0"/><path d="M468 81 486 188 593 206 486 224 468 331 450 224 343 206 450 188Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g><g transform="rotate(17 300 500)">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*42)+')'}><rect x="245" y="307" width="174" height="9" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M246 299V998M422 299V998" fill="none" stroke="var(--ink)" stroke-width="9" /></g><g class="pulse"><text x="366" y="738" text-anchor="middle" textLength="575" lengthAdjust="spacingAndGlyphs" font-size="208" fill="var(--ink)" stroke="var(--paper)" stroke-width="16" transform="rotate(-8 366 738)" >Nocturne</text></g>
    </svg>
  </section>
  <header><b>MF • 06</b> <span>Open press</span></header>
  <div><h1>Nocturne</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Nocturne　/　Flecked paper</strong>
    <p>A crescent moon projects a thin ladder into the night.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(86.6% 0.115 84.5); --paper: oklch(21.1% 0.037 282.7); --ink: oklch(93.3% 0.012 281.1); --spot: oklch(75.9% 0.138 42.0); --shade: oklch(35.1% 0.066 281.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 3.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translate(-47px,91px)}}
    @keyframes drag {to{transform:translate(77px,-52px)}}
  }
  section{border:1px solid var(--ink);border-radius:50% 50% 10% 10%}
  text{text-decoration:none}
</style>
