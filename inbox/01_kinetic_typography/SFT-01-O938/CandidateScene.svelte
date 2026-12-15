<script lang="ts">
  import '@fontsource-variable/fraunces';
  const stock = 'Cane paper';
  const color = 'Peach and pine';
</script>

<main>
  <section aria-label="Peach Pit">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Cut fruit, a curved leaf and a half-tone pit fit together like blocks on the sorting bench.">
      {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*296)+')'}><rect x="55" y="12" width="682" height="264" rx="42" fill="var(--paper)" stroke="var(--ink)" stroke-width="5" /></g>
        {/each}<g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*296)+')'}><circle cx="222" cy="143" r="118" fill="var(--spot)" stroke="none" stroke-width="0"/><path d="M216 135Q199 99 298 29Q299 103 216 135Z" fill="var(--shade)" stroke="none" stroke-width="0" /><ellipse cx="220" cy="177" rx="37" ry="53" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g><g class="pulse"><text x="534" y="195" text-anchor="middle" textLength="361" lengthAdjust="spacingAndGlyphs" font-size="171" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 534 195)" >Peach</text></g><text x="533" y="523" text-anchor="middle" textLength="329" lengthAdjust="spacingAndGlyphs" font-size="221" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 533 523)" >Pit</text>{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*44)+' '+(j*0)+')'}><rect x="382" y="661" width="24" height="166" rx="9" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}
    </svg>
  </section>
  <header><b>MF • 13</b> <span>Open press</span></header>
  <div><h1>Peach Pit</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Peach Pit　/　Cane paper</strong>
    <p>Cut fruit, a curved leaf and a half-tone pit fit together like blocks on the sorting bench.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(98.5% 0.020 91.6); --paper: oklch(90.3% 0.053 175.4); --ink: oklch(30.6% 0.041 187.8); --spot: oklch(71.0% 0.144 42.4); --shade: oklch(58.1% 0.093 144.3);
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
    main {grid-template-areas:"folio paper button" "frame frame frame";grid-template-columns:26fr 49fr 25fr;grid-template-rows:auto 1fr;padding:4dvh 3vw}
    h1 {font-size:min(3.5vw,9dvh);letter-spacing:-.036em}
    p {display:none}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.24s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 3.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translateX(25px)}}
    @keyframes drag {to{transform:scaleY(.63)}}
  }
  section{background:var(--ink)} section rect {stroke:var(--ink)}
</style>
