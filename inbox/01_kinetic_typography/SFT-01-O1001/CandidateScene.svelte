<script lang="ts">
  import '@fontsource-variable/fraunces';
  const modes = ['Melt', 'Cast'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　01</small><h1>Wax</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Wax in motion" role="img">
      {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*76)+' '+(j*0)+')'}><rect x="108" y="176" width="40" height="439" rx="20" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="body"><g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*143)+' '+(j*0)+')'}><rect x="112" y="358" width="67" height="371" rx="33" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="500" y="540" text-anchor="middle" textLength="876" lengthAdjust="spacingAndGlyphs" font-size="593" fill="var(--ink)" stroke="var(--paper)" stroke-width="24" transform="rotate(0 500 540)" >Wax</text></g></g>
    </svg>
  </section>
  <p>Heat pulls the inscription into long amber threads.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(91.5% 0.088 102.4); --paper: oklch(20.4% 0.045 338.4); --ink: oklch(99.0% 0.038 105.5); --spot: oklch(64.9% 0.167 40.7); --shade: oklch(41.8% 0.127 26.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:600 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(to bottom,transparent 62%,var(--shade) 62%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;font-style:italic}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:translateY(96px) skewX(-12deg) scaleY(.6)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 1.91s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translateY(51px) scaleY(1.14);font-weight:840;}}
  }
  
  main{background:var(--shade)} section{background:linear-gradient(17deg,var(--paper) 45%,var(--spot) 45% 58%,var(--paper) 58%);border-radius:44% 44% 0 0} svg{scale:.87;rotate:-11deg} @media(min-width:950px){main{grid-template-areas:"plate plate" "head control" "sub sub";grid-template-rows:1fr auto auto;grid-template-columns:1fr 27vw}}
</style>
