<script lang="ts">
  import '@fontsource-variable/archivo';
  const modes = ['Fold', 'Unfold'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　02</small><h1>Hinge</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Hinge in motion" role="img">
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*185)+' '+(j*0)+')'}><path d="M54 76L194 152V721L54 649Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="body"><g class="swing"><text x="124" y="570" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs" font-size="410" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 124 570)" style="animation-delay:-0.00s">H</text></g></g><g class="body"><g class="swing"><text x="309" y="570" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs" font-size="410" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 309 570)" style="animation-delay:-0.36s">I</text></g></g><g class="body"><g class="swing"><text x="494" y="570" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs" font-size="410" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 494 570)" style="animation-delay:-0.72s">N</text></g></g><g class="body"><g class="swing"><text x="679" y="570" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs" font-size="410" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 679 570)" style="animation-delay:-1.08s">G</text></g></g><g class="body"><g class="swing"><text x="864" y="570" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs" font-size="410" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 864 570)" style="animation-delay:-1.44s">E</text></g></g>{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*185)+' '+(j*0)+')'}><circle cx="63" cy="390" r="16" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}
    </svg>
  </section>
  <p>A word folds up like five hinged doors.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(83.9% 0.068 97.4); --paper: oklch(95.0% 0.040 96.2); --ink: oklch(25.5% 0.020 185.0); --spot: oklch(53.2% 0.195 265.1); --shade: oklch(62.7% 0.197 34.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:repeating-linear-gradient(90deg,transparent 0 6%,var(--light) 6% 6.2%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:skewY(-24deg) translateX(29px)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"head control" "plate plate" "sub sub";grid-template-columns:1fr 24vw;grid-template-rows:auto 1fr auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.17s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:perspective(440px) rotateY(51deg);font-weight:840;}}
  }
  
  @media(max-width:949px){section{background:var(--shade);clip-path:polygon(0 12%,100% 0,100% 88%,0 100%)} svg{scale:.95 .82;rotate:9deg}}
  @media(max-width:949px){main{background:var(--ink);color:var(--paper);grid-template-areas:"head control" "plate plate" "sub sub"} button{color:var(--ink)}section{background:repeating-linear-gradient(0deg,var(--paper) 0 5rem,var(--light) 5rem 5.7rem);clip-path:none;border-radius:8rem}svg{rotate:90deg;scale:1.43 .53} }
</style>
