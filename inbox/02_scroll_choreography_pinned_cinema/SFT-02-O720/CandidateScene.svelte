<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const phases = ['Block','Chisel','Facet'];
  let top = $state(0);
  let height = $state(1);
  const progress = $derived(Math.min(1,Math.max(0,top/Math.max(1,height*2))));
  const step = $derived(Math.round(progress*2));
  const remaining = $derived(1-progress*progress*(3-2*progress));

  function advance() {
    const destination = step===2 ? 0 : (step+1)*height;
    window.scrollTo({ top:destination, behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth' });
  }
</script>

<svelte:window bind:scrollY={top} bind:innerHeight={height}/>
<main>
  <section>
    <header>
      <small>Ice sculpture　·　Studio 20</small>
      <h1>Ice Carve</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(10*remaining)+' 300 300)'}>
          <path d="M98 167L295 75L514 154L525 453L285 567L78 431Z" fill="var(--shade)"/><path d="M92 165L295 75L514 154L302 253Z" fill="var(--spot)"/>
        </g>
        <g transform={'translate('+(96*remaining)+' '+(0*remaining)+') rotate('+(-31*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            <path d="M302 254L514 154L525 453L285 567Z" fill="var(--ink)"/><path d="M93 166L289 563L79 432Z" fill="var(--paper)"/>
          </g>
        </g>
      </svg>
    </div>
    <footer>
      <output>0{step+1} / 03　{phases[step]}</output>
      <button onclick={advance}>{step===2?'Restart ↑':'Next ↓'}</button>
      <span style:--progress={progress}></span>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(25.7% 0.036 265.6); --ink: oklch(98.3% 0.010 228.9); --spot: oklch(79.3% 0.106 256.6); --shade: oklch(68.2% 0.126 312.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh; view-timeline-name:--assembly }
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"stage" "head" "footer"; grid-template-rows:1fr auto auto; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:right }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04;  }
  div { position:relative; min-height:0; grid-area:stage; border-radius:12px; background:repeating-linear-gradient(0deg,transparent 0 21px,color-mix(in oklch,var(--ink) 20%,transparent) 21px 22px) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"stage stage" "head footer"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(5.56vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 3.4s ease-in-out alternate infinite }
    @keyframes place { from { translate:0 -27px } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
