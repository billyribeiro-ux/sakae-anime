<script lang="ts">
  import '@fontsource-variable/fraunces';
  const modes = ['Slack', 'Pull'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　11</small><h1>Tether</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Tether in motion" role="img">
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*156)+' '+(j*0)+')'}><path d="M111 2V239" fill="none" stroke="var(--light)" stroke-width="5" /><circle cx="111" cy="258" r="36" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}<g class="body"><g class="swing"><text x="111" y="472" text-anchor="middle" textLength="131" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 111 472)" style="animation-delay:-0.00s">T</text></g></g><g class="body"><g class="swing"><text x="267" y="515" text-anchor="middle" textLength="131" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 267 515)" style="animation-delay:-0.36s">E</text></g></g><g class="body"><g class="swing"><text x="423" y="519" text-anchor="middle" textLength="131" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 423 519)" style="animation-delay:-0.72s">T</text></g></g><g class="body"><g class="swing"><text x="579" y="479" text-anchor="middle" textLength="131" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 579 479)" style="animation-delay:-1.08s">H</text></g></g><g class="body"><g class="swing"><text x="735" y="433" text-anchor="middle" textLength="131" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 735 433)" style="animation-delay:-1.44s">E</text></g></g><g class="body"><g class="swing"><text x="891" y="423" text-anchor="middle" textLength="131" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 891 423)" style="animation-delay:-1.80s">R</text></g></g><path d="M50 517Q449 949 955 562" fill="none" stroke="var(--light)" stroke-width="6" />
    </svg>
  </section>
  <p>Five letters swing from uneven strings.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(80.2% 0.071 86.9); --paper: oklch(20.5% 0.022 280.2); --ink: oklch(90.3% 0.061 79.1); --spot: oklch(74.7% 0.159 41.0); --shade: oklch(28.1% 0.093 325.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:600 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:radial-gradient(ellipse at 47% 24%,var(--shade),transparent 72%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:translateY(-77px) scaleX(.73)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.95s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translateY(99px) rotate(14deg);font-weight:840;}}
  }
  
</style>
