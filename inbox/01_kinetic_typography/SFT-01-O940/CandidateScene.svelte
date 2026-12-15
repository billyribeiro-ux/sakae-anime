<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const stock = 'Pearlescent';
  const color = 'Violet and cyan';
</script>

<main>
  <section aria-label="Flash Fold">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="A folded lightning bolt moves across fluorescent stock.">
      <g class="swing">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*38)+' '+(j*0)+')'}><path d="M0 19L619 33L155 559L578 388L21 872L144 532L30 659Z" fill="var(--shade)" stroke="var(--paper)" stroke-width="6" /></g>
        {/each}</g><g class="pulse"><text x="400" y="368" text-anchor="middle" textLength="672" lengthAdjust="spacingAndGlyphs" font-size="316" fill="var(--ink)" stroke="var(--paper)" stroke-width="15" transform="rotate(0 400 368)" >Flash</text></g><text x="408" y="748" text-anchor="middle" textLength="608" lengthAdjust="spacingAndGlyphs" font-size="315" fill="var(--spot)" stroke="var(--paper)" stroke-width="13" transform="rotate(-9 408 748)" >Fold</text>
    </svg>
  </section>
  <header><b>MF • 15</b> <span>Open press</span></header>
  <div><h1>Flash Fold</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Flash Fold　/　Pearlescent</strong>
    <p>A folded lightning bolt moves across fluorescent stock.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(89.3% 0.032 338.6); --paper: oklch(37.2% 0.203 280.0); --ink: oklch(98.0% 0.059 107.4); --spot: oklch(89.0% 0.137 199.0); --shade: oklch(68.0% 0.216 306.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.78s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 1.75s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translate(109px,-132px)}}
    @keyframes drag {to{transform:skewX(-20deg)}}
  }
  
  main{background:linear-gradient(16deg,var(--paper) 0 70%,var(--shade) 70%)}
  section{border-radius:15rem 0 15rem 0;background:var(--paper)}
  svg{scale:.82}
  @media(max-width:939px){main{grid-template-areas:"paper paper" "frame frame" "button button"}header{display:none}p{text-align:right}div{display:flex;justify-content:space-between;align-items:center}section{border-radius:1em;background:radial-gradient(circle,var(--spot) 27%,var(--paper) 27%)}}
</style>
