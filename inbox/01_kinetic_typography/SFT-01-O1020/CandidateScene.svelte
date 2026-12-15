<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const modes = ['Refract', 'Focus'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　20</small><h1>Lumen</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Lumen in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*14)+')'}><path d="M498 32L971 763H40Z" fill="none" stroke="var(--shade)" stroke-width="13" /></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="491" y="527" text-anchor="middle" textLength="846" lengthAdjust="spacingAndGlyphs" font-size="301" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(0 491 527)" >Lumen</text></g></g>
    </svg>
  </section>
  <p>An optical prism sweeps its spectrum across the type.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(55.5% 0.242 288.5); --paper: oklch(24.7% 0.123 291.1); --ink: oklch(97.1% 0.026 80.3); --spot: oklch(67.8% 0.249 350.7); --shade: oklch(87.2% 0.106 193.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:conic-gradient(from 210deg at 64% 41%,var(--spot),var(--paper) 26%,var(--paper) 82%,var(--light))}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:skewX(-19deg) translateY(110px)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"head plate" "sub plate" "control plate";grid-template-columns:21fr 79fr;grid-template-rows:auto 1fr auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.17s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translateY(-63px) scale(.8);font-weight:840;}}
  }
  
</style>
