<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const modes = ['Release', 'Bind'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　16</small><h1>Keystone</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Keystone in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*16.364-82)+' 500 665)'}><path d="M480 671L425 79L567 83Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="8" /></g>
        {/each}</g></g><circle cx="500" cy="670" r="231" fill="var(--paper)" stroke="none" stroke-width="0"/><g class="body"><g class="swing"><text x="478" y="451" text-anchor="middle" textLength="610" lengthAdjust="spacingAndGlyphs" font-size="302" fill="var(--ink)" stroke="var(--paper)" stroke-width="20" transform="rotate(0 478 451)" >KEY</text></g></g><text x="503" y="693" text-anchor="middle" textLength="820" lengthAdjust="spacingAndGlyphs" font-size="202" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 503 693)" >STONE</text>
    </svg>
  </section>
  <p>The central block keeps the arch standing.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(57.7% 0.065 70.9); --paper: oklch(85.4% 0.022 92.5); --ink: oklch(26.7% 0.016 79.5); --spot: oklch(51.9% 0.134 44.7); --shade: oklch(62.8% 0.053 83.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(to top,var(--shade) 9%,transparent 9%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:translateY(132px) scale(.8)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.69s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:rotate(8deg);font-weight:840;}}
  }
  
  @media(max-width:949px){main{background:linear-gradient(28deg,var(--paper) 45%,var(--shade) 45%)}section{border-radius:45% 45% 0 0;background:var(--paper)}svg{scale:.89 .84;rotate:-7deg}}
</style>
