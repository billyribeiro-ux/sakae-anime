<script lang="ts">
  import '@fontsource-variable/archivo';
  const stock = 'Parcel stock';
  const color = 'Signal red';
</script>

<main>
  <section aria-label="Fold Out">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A concertina programme springs open across the print bed.">
      <g class="swing">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*193)+' '+(j*0)+')'}><path d="M0 174L93 85L188 166L188 776L95 704L0 810Z" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M93 85L188 166L188 776L95 704Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><text x="396" y="423" text-anchor="middle" textLength="738" lengthAdjust="spacingAndGlyphs" font-size="363" fill="var(--paper)" stroke="var(--ink)" stroke-width="19" transform="rotate(0 396 423)" >FOLD</text><g class="pulse"><text x="399" y="709" text-anchor="middle" textLength="675" lengthAdjust="spacingAndGlyphs" font-size="301" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 399 709)" >OUT</text></g>
    </svg>
  </section>
  <header><b>MF • 17</b> <span>Open press</span></header>
  <div><h1>Fold Out</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Fold Out　/　Parcel stock</strong>
    <p>A concertina programme springs open across the print bed.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(55.8% 0.184 269.0); --paper: oklch(92.4% 0.020 70.0); --ink: oklch(21.3% 0.007 34.3); --spot: oklch(65.3% 0.227 32.1); --shade: oklch(79.3% 0.118 30.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.25s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:scaleX(.75) translate(-72px,49px)}}
    @keyframes drag {to{transform:scaleX(.59)}}
  }
  
  main{background:linear-gradient(to right,var(--ink) 50%,var(--spot) 50%);color:var(--paper)}
  section{background:repeating-linear-gradient(45deg,var(--paper) 0 11px,var(--shade) 11px 13px);border:8px solid var(--ink)}
  main>button{color:var(--ink)}
  @media(max-width:939px){main{grid-template-areas:"paper button" "frame frame" "folio folio"}header{background:var(--ink);padding:1rem} p{display:none}section{border-radius:50%}}
</style>
