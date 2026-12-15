<script lang="ts">
  import '@fontsource-variable/fraunces';
  const modes = ['Scatter', 'Collect'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　08</small><h1>Pollen</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Pollen in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:21},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*17.143)+' 500 400)'}><ellipse cx="500" cy="206" rx="56" ry="164" fill="var(--light)" stroke="var(--paper)" stroke-width="8"/></g>
        {/each}</g></g><circle cx="500" cy="400" r="174" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="body"><g class="swing"><text x="130" y="520" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs" font-size="318" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(-14 130 520)" style="animation-delay:-0.00s">P</text></g></g><g class="body"><g class="swing"><text x="278" y="592" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs" font-size="318" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(-10 278 592)" style="animation-delay:-0.36s">o</text></g></g><g class="body"><g class="swing"><text x="426" y="597" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs" font-size="318" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(-6 426 597)" style="animation-delay:-0.72s">l</text></g></g><g class="body"><g class="swing"><text x="574" y="532" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs" font-size="318" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(-2 574 532)" style="animation-delay:-1.08s">l</text></g></g><g class="body"><g class="swing"><text x="722" y="456" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs" font-size="318" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(2 722 456)" style="animation-delay:-1.44s">e</text></g></g><g class="body"><g class="swing"><text x="870" y="438" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs" font-size="318" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(6 870 438)" style="animation-delay:-1.80s">n</text></g></g>
    </svg>
  </section>
  <p>Soft letterforms cling to a thistle before taking flight.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(84.8% 0.119 86.6); --paper: oklch(28.8% 0.037 169.8); --ink: oklch(95.9% 0.053 95.6); --spot: oklch(64.2% 0.085 136.9); --shade: oklch(60.7% 0.183 36.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"sub sub" "plate plate" "head control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:radial-gradient(ellipse,var(--spot),transparent 70%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(-29deg) scale(.61)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.17s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:translateY(-83px) rotate(17deg);font-weight:840;}}
  }
  
</style>
