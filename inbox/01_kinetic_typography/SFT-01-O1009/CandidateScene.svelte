<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const modes = ['Engage', 'Release'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　09</small><h1>Servo</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Servo in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:39},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*9.231)+' 500 400)'}><rect x="493" y="79" width="12" height="84" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><rect x="62" y="249" width="873" height="278" rx="5" fill="var(--shade)" stroke="none" stroke-width="0" /><g class="body"><g class="swing"><text x="500" y="482" text-anchor="middle" textLength="814" lengthAdjust="spacingAndGlyphs" font-size="218" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 500 482)" >SERVO</text></g></g><circle cx="500" cy="618" r="26" fill="var(--light)" stroke="none" stroke-width="0"/>
    </svg>
  </section>
  <p>A servo motor advances a digital dial.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(70.0% 0.195 37.0); --paper: oklch(21.6% 0.028 215.6); --ink: oklch(96.9% 0.044 175.3); --spot: oklch(90.2% 0.236 130.8); --shade: oklch(37.0% 0.034 207.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head head" "plate plate" "sub control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:repeating-linear-gradient(90deg,transparent 0 29px,var(--shade) 29px 30px)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(-14deg) scaleX(.78)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.43s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:rotate(6deg);font-weight:840;}}
  }
  
  section {background:linear-gradient(45deg,var(--spot) 21%,var(--shade) 21% 36%,var(--paper) 36%);border-radius:10% 50%} svg{scale:.86;rotate:-21deg} @media(min-width:950px){main{grid-template-areas:"head sub control" "plate plate plate";grid-template-columns:20fr 54fr 24fr;grid-template-rows:auto 1fr}}
</style>
