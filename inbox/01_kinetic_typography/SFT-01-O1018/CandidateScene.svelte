<script lang="ts">
  import '@fontsource-variable/fraunces';
  const modes = ['Submerge', 'Rise'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　18</small><h1>Kelp</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Kelp in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*151)+' '+(j*-22)+')'}><path d="M66 830Q35 550 143 165Q172 622 66 830Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="154" y="521" text-anchor="middle" textLength="201" lengthAdjust="spacingAndGlyphs" font-size="420" fill="var(--ink)" stroke="var(--paper)" stroke-width="10" transform="rotate(0 154 521)" style="animation-delay:-0.00s">K</text></g></g><g class="body"><g class="swing"><text x="374" y="601" text-anchor="middle" textLength="201" lengthAdjust="spacingAndGlyphs" font-size="420" fill="var(--ink)" stroke="var(--paper)" stroke-width="10" transform="rotate(0 374 601)" style="animation-delay:-0.36s">e</text></g></g><g class="body"><g class="swing"><text x="594" y="521" text-anchor="middle" textLength="201" lengthAdjust="spacingAndGlyphs" font-size="420" fill="var(--ink)" stroke="var(--paper)" stroke-width="10" transform="rotate(0 594 521)" style="animation-delay:-0.72s">l</text></g></g><g class="body"><g class="swing"><text x="814" y="601" text-anchor="middle" textLength="201" lengthAdjust="spacingAndGlyphs" font-size="420" fill="var(--ink)" stroke="var(--paper)" stroke-width="10" transform="rotate(0 814 601)" style="animation-delay:-1.08s">p</text></g></g>
    </svg>
  </section>
  <p>Blades grow among letters at different rates.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(72.6% 0.187 50.4); --paper: oklch(27.4% 0.042 187.4); --ink: oklch(91.3% 0.070 132.4); --spot: oklch(73.8% 0.163 132.6); --shade: oklch(45.0% 0.087 164.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head head" "plate plate" "sub control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(to bottom,transparent 30%,var(--shade))}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:translateY(117px) skewX(12deg)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"sub plate" "head plate" "control plate";grid-template-columns:26fr 74fr;grid-template-rows:1fr auto auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 3.21s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:skewX(-9deg) translateY(-83px);font-weight:840;}}
  }
  
</style>
