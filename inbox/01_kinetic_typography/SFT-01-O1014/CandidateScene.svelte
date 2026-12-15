<script lang="ts">
  import '@fontsource-variable/unbounded';
  const modes = ['Stretch', 'Snap'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　14</small><h1>Yank</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Yank in motion" role="img">
      {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*849)+' '+(j*0)+')'}><rect x="2" y="144" width="139" height="519" rx="3" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="75" cy="398" r="41" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}<g class="body"><g class="swing"><path d="M118 143L412 283L873 144V664L602 502L118 664Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g></g><g class="body"><g class="swing"><text x="500" y="493" text-anchor="middle" textLength="740" lengthAdjust="spacingAndGlyphs" font-size="260" fill="var(--ink)" stroke="var(--paper)" stroke-width="19" transform="rotate(0 500 493)" >YANK</text></g></g>
    </svg>
  </section>
  <p>The middle of the rubber sheet never stops moving.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(22.3% 0.018 18.6); --paper: oklch(22.2% 0.024 326.4); --ink: oklch(95.9% 0.047 115.0); --spot: oklch(64.9% 0.211 11.2); --shade: oklch(49.4% 0.217 309.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  section {grid-area:plate;overflow:hidden;position:relative;background:var(--spot)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:scaleX(1.18) skewY(-7deg)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.17s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:scaleX(.53) scaleY(1.4);font-weight:840;}}
  }
  
</style>
