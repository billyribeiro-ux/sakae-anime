<script lang="ts">
  import '@fontsource-variable/fraunces';
  const modes = ['Press', 'Loosen'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　21</small><h1>Felt</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Felt in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*72)+' '+(j*0)+')'}><ellipse cx="110" cy="373" rx="86" ry="262" fill="var(--spot)" stroke="var(--shade)" stroke-width="8"/></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="492" y="560" text-anchor="middle" textLength="747" lengthAdjust="spacingAndGlyphs" font-size="471" fill="var(--ink)" stroke="var(--paper)" stroke-width="11" transform="rotate(-7 492 560)" >Felt</text></g></g>
    </svg>
  </section>
  <p>Soft fibres compress into heavy serifs.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(93.9% 0.063 84.0); --paper: oklch(20.1% 0.047 353.2); --ink: oklch(92.2% 0.036 71.4); --spot: oklch(52.1% 0.170 10.3); --shade: oklch(30.7% 0.085 13.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:600 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head head" "plate plate" "sub control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:repeating-linear-gradient(45deg,var(--paper) 0 18px,var(--shade) 18px 20px)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:scaleY(.6) rotate(8deg)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.43s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:scaleX(.68);font-weight:840;}}
  }
  
  @media(max-width:949px){main{background:var(--ink);color:var(--paper);grid-template-areas:"sub sub" "plate plate" "head control"}section{background:radial-gradient(circle at 53% 44%,var(--paper) 52%,transparent 53%),repeating-linear-gradient(65deg,var(--shade) 0 2em,var(--spot) 2em 3em);border-radius:40% 0} svg{scale:.83 .53;rotate:-23deg} button{color:var(--ink)}}
</style>
