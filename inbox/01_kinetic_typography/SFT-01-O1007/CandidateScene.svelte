<script lang="ts">
  import '@fontsource-variable/newsreader';
  const modes = ['Gust', 'Still'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　07</small><h1>Reed</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Reed in motion" role="img">
      <g class="body"><g class="swing">{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*48)+' '+(j*0)+')'}><path d="M33 765Q112 351 51 118" fill="none" stroke="var(--shade)" stroke-width="9" /></g>
        {/each}</g></g><circle cx="739" cy="179" r="155" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="body"><g class="swing"><text x="500" y="583" text-anchor="middle" textLength="870" lengthAdjust="spacingAndGlyphs" font-size="526" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(0 500 583)" >Reed</text></g></g>
    </svg>
  </section>
  <p>Ink strokes lean like reeds in a crosswind.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(82.3% 0.032 86.5); --paper: oklch(93.3% 0.024 85.8); --ink: oklch(27.8% 0.028 214.6); --spot: oklch(55.6% 0.155 30.4); --shade: oklch(65.4% 0.033 134.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:600 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head control" "plate plate" "sub sub";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(0deg,var(--light) 18%,transparent 18%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;font-style:italic}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:skewX(-17deg) translateY(88px)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 1.91s ease-in-out alternate infinite}
    @keyframes bend {from{font-weight:320;}to{transform:skewX(13deg);font-weight:840;}}
  }
  
  section{border-radius:18% 0 18% 0;background:repeating-linear-gradient(145deg,transparent 0 53px,var(--shade) 53px 55px)} svg{scale:.9;rotate:-11deg} @media(min-width:950px){main{grid-template-areas:"plate head" "plate control" "plate sub";grid-template-rows:auto auto 1fr;grid-template-columns:72fr 28fr}}
</style>
