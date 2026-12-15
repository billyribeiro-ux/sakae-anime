<script lang="ts">
  import '@fontsource-variable/fraunces';
  const stock = 'Hemp stock';
  const color = 'Emerald and red';
</script>

<main>
  <section aria-label="Bell Pepper">
    <svg viewBox="0 0 800 900" preserveAspectRatio="none" role="img" aria-label="Three lobes of a fresh pepper fill the market poster.">
      <g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*173)+' '+(j*0)+')'}><ellipse cx="236" cy="481" rx="186" ry="320" fill="var(--spot)" stroke="var(--paper)" stroke-width="5"/></g>
        {/each}<path d="M400 279Q271 162 328 8" fill="none" stroke="var(--shade)" stroke-width="69" /></g><g class="pulse"><text x="400" y="433" text-anchor="middle" textLength="473" lengthAdjust="spacingAndGlyphs" font-size="320" fill="var(--paper)" stroke="var(--ink)" stroke-width="10" transform="rotate(0 400 433)" >Bell</text></g><text x="403" y="708" text-anchor="middle" textLength="766" lengthAdjust="spacingAndGlyphs" font-size="225" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 403 708)" >Pepper</text>
    </svg>
  </section>
  <header><b>MF • 23</b> <span>Open press</span></header>
  <div><h1>Bell Pepper</h1><p>{stock}<br/>{color}</p></div>
  <button popovertarget="notes">Print notes　↗</button>
  <aside popover="auto" id="notes">
    <strong>Bell Pepper　/　Hemp stock</strong>
    <p>Three lobes of a fresh pepper fill the market poster.</p>
    <button popovertarget="notes" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(93.4% 0.049 83.3); --paper: oklch(84.6% 0.096 62.4); --ink: oklch(27.8% 0.039 139.2); --spot: oklch(57.7% 0.200 28.9); --shade: oklch(48.8% 0.116 147.5);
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
    main {grid-template-areas:"paper frame" "folio frame" "button frame";grid-template-columns:27fr 73fr;grid-template-rows:1fr auto auto;padding:4dvh 3vw}
    h1 {font-size:min(4.4vw,9dvh);letter-spacing:-.036em}
    header {border-block:2px solid;padding:1em 0}
  }
  @media(prefers-reduced-motion:no-preference){
    .swing {transform-box:fill-box;transform-origin:center;animation:print 2.78s alternate infinite ease-in-out}
    .pulse {transform-box:fill-box;transform-origin:center;animation:drag 2.00s alternate infinite cubic-bezier(.22,.06,.55,1)}
    @keyframes print {to{transform:translate(-42px,48px) scaleY(1.17)}}
    @keyframes drag {to{transform:rotate(-17deg)}}
  }
  section{background:var(--light);border-radius:26% 4% 26% 4%}
  main {background:var(--shade);color:var(--light)}
  main>button{color:var(--shade)}
  section{background:repeating-linear-gradient(90deg,var(--shade) 0 7%,var(--ink) 7% 14%);border-radius:0}
  section text{fill:var(--light);stroke:var(--ink)}
  svg{rotate:7deg;scale:.86}
  @media(max-width:939px){main{grid-template-areas:"button folio" "frame frame" "paper paper";grid-template-columns:1fr 1fr}p{display:none}h1{text-align:center;font-size:12vw}header{align-items:center;display:grid;justify-content:end}}
</style>
