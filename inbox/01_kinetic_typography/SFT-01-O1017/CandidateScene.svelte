<script lang="ts">
  import '@fontsource-variable/newsreader';
  const modes = ['Drift', 'Dock'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　17</small><h1>Slip</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Slip in motion" role="img">
      <path d="M15 76L377 321L232 775M377 321L914 55M377 321L960 632" fill="none" stroke="var(--shade)" stroke-width="6" /><g class="body"><g class="swing"><ellipse cx="506" cy="451" rx="388" ry="146" fill="var(--spot)" stroke="none" stroke-width="0"/></g></g><g class="body"><g class="swing"><text x="504" y="609" text-anchor="middle" textLength="717" lengthAdjust="spacingAndGlyphs" font-size="534" fill="var(--paper)" stroke="var(--ink)" stroke-width="12" transform="rotate(9 504 609)" >Slip</text></g></g>
    </svg>
  </section>
  <p>Fine ice fractures under the ink.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(85.9% 0.019 232.5); --paper: oklch(92.7% 0.009 171.8); --ink: oklch(30.2% 0.034 210.9); --spot: oklch(54.5% 0.093 199.6); --shade: oklch(63.3% 0.048 204.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:600 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(67deg,transparent 39%,var(--light) 39%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;font-style:italic}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(-24deg) scaleY(.64)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"plate head" "plate sub" "plate control";grid-template-columns:76fr 24fr;grid-template-rows:auto 1fr auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.95s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translate(74px,-45px);font-weight:840;}}
  }
  
</style>
