<script lang="ts">
  import '@fontsource-variable/unbounded';
  const modes = ['Crush', 'Lift'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　04</small><h1>Thud</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Thud in motion" role="img">
      {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*229)+' '+(j*0)+')'}><rect x="49" y="100" width="207" height="594" rx="5" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="body"><g class="swing"><text x="151" y="539" text-anchor="middle" textLength="190" lengthAdjust="spacingAndGlyphs" font-size="347" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 151 539)" style="animation-delay:-0.00s">T</text></g></g><g class="body"><g class="swing"><text x="380" y="539" text-anchor="middle" textLength="190" lengthAdjust="spacingAndGlyphs" font-size="347" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 380 539)" style="animation-delay:-0.36s">H</text></g></g><g class="body"><g class="swing"><text x="609" y="539" text-anchor="middle" textLength="190" lengthAdjust="spacingAndGlyphs" font-size="347" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 609 539)" style="animation-delay:-0.72s">U</text></g></g><g class="body"><g class="swing"><text x="838" y="539" text-anchor="middle" textLength="190" lengthAdjust="spacingAndGlyphs" font-size="347" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 838 539)" style="animation-delay:-1.08s">D</text></g></g>{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><rect x="33" y="588" width="927" height="18" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
    </svg>
  </section>
  <p>Concrete letters strike a shock absorber.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(57.9% 0.178 2.4); --paper: oklch(63.8% 0.200 36.5); --ink: oklch(18.2% 0.021 279.7); --spot: oklch(92.7% 0.186 112.8); --shade: oklch(94.7% 0.031 67.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  section {grid-area:plate;overflow:hidden;position:relative;background:var(--spot)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:scaleX(.7) scaleY(1.58) translateY(-42px)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.69s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translateY(93px) scaleY(.61);font-weight:840;}}
  }
  
</style>
