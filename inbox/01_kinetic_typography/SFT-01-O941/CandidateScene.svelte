<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const stock = 'Velour black';
  const color = 'Gold and mint';
</script>

<main>
  <section aria-label="Night Owl">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A watchful owl opens both eyes as the lights go out.">
      <path d="M72 34L396 198L738 34V606Q405 1031 72 606Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*318)+' '+(j*0)+')'}><circle cx="243" cy="346" r="152" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}<g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*318)+' '+(j*0)+')'}><ellipse cx="241" cy="337" rx="61" ry="95" fill="var(--paper)" stroke="none" stroke-width="0"/><circle cx="224" cy="294" r="26" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g><path d="M312 484L406 589L489 484Z" fill="var(--ink)" stroke="none" stroke-width="0" /><g class="pulse"><text x="355" y="175" text-anchor="middle" textLength="569" lengthAdjust="spacingAndGlyphs" font-size="187" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(0 355 175)" >Night</text></g><text x="399" y="847" text-anchor="middle" textLength="671" lengthAdjust="spacingAndGlyphs" font-size="342" fill="var(--spot)" stroke="var(--paper)" stroke-width="11" transform="rotate(0 399 847)" >Owl</text>
    </svg>
  </section>
  <header><b>MF • 16</b> <span>Open press</span></header>
  <div><h1>Night Owl</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Night Owl　/　Velour black</strong>
    <p>A watchful owl opens both eyes as the lights go out.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(82.2% 0.140 163.8); --paper: oklch(22.8% 0.027 207.7); --ink: oklch(96.4% 0.051 97.7); --spot: oklch(81.0% 0.137 82.7); --shade: oklch(54.1% 0.081 186.2);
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
    main {grid-template-areas:"folio frame" "paper frame" "button frame";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 3.05s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translateX(29px) scaleY(.26)}}
    @keyframes drag {to{transform:translateX(66px)}}
  }
  
</style>
