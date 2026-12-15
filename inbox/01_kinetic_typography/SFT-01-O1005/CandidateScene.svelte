<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const modes = ['Inflate', 'Deflate'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　05</small><h1>Bulge</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Bulge in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*191)+' '+(j*0)+')'}><ellipse cx="116" cy="398" rx="89" ry="297" fill="var(--spot)" stroke="var(--ink)" stroke-width="4"/></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="119" y="593" text-anchor="middle" textLength="180" lengthAdjust="spacingAndGlyphs" font-size="341" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" transform="rotate(0 119 593)" style="animation-delay:-0.00s">B</text></g></g><g class="body"><g class="swing"><text x="310" y="593" text-anchor="middle" textLength="180" lengthAdjust="spacingAndGlyphs" font-size="454" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" transform="rotate(0 310 593)" style="animation-delay:-0.36s">U</text></g></g><g class="body"><g class="swing"><text x="501" y="593" text-anchor="middle" textLength="180" lengthAdjust="spacingAndGlyphs" font-size="567" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" transform="rotate(0 501 593)" style="animation-delay:-0.72s">L</text></g></g><g class="body"><g class="swing"><text x="692" y="593" text-anchor="middle" textLength="180" lengthAdjust="spacingAndGlyphs" font-size="454" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" transform="rotate(0 692 593)" style="animation-delay:-1.08s">G</text></g></g><g class="body"><g class="swing"><text x="883" y="593" text-anchor="middle" textLength="180" lengthAdjust="spacingAndGlyphs" font-size="341" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" transform="rotate(0 883 593)" style="animation-delay:-1.44s">E</text></g></g>
    </svg>
  </section>
  <p>Glass lenses make type swell from the centre.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(78.6% 0.138 335.0); --paper: oklch(23.0% 0.058 272.5); --ink: oklch(96.3% 0.019 240.7); --spot: oklch(79.1% 0.108 252.9); --shade: oklch(58.1% 0.153 289.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:radial-gradient(ellipse,var(--shade),transparent 76%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:scaleY(1.21) scaleX(.84)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"head sub control" "plate plate plate";grid-template-columns:22fr 50fr 18fr;grid-template-rows:auto 1fr;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.95s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:scaleY(.65) translateY(-52px);font-weight:840;}}
  }
  
</style>
