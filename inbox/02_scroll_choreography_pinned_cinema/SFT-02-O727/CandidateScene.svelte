<script lang="ts">
  import '@fontsource-variable/archivo';
  const phases = ['Warp','Weft','Trim'];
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
      <small>Weaving　·　Studio 27</small>
      <h1>Ribbon Loom</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(10*remaining)+' 300 300)'}>
          {#each Array.from({length:20},(_,index)=>index) as j (j)}
          <path d="M0 66V539" stroke="var(--ink)" stroke-width="13" transform={'translate('+(51+j*26)+' 0)'}/>
        {/each}
        </g>
        <g transform={'translate('+(96*remaining)+' '+(0*remaining)+') rotate('+(-31*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <path d="M31 0H567" stroke={j%3?'var(--spot)':'var(--shade)'} stroke-width="26" stroke-dasharray="39 13" transform={'translate('+(j%2?19:0)+' '+(143+32*j)+')'}/>
        {/each}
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
  main { --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh; view-timeline-name:--assembly }
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"head" "footer" "stage"; grid-template-rows:auto auto 1fr; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:center }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04;  }
  div { position:relative; min-height:0; grid-area:stage; border-radius:12px; background:repeating-linear-gradient(0deg,transparent 0 21px,color-mix(in oklch,var(--ink) 20%,transparent) 21px 22px) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"head footer" "stage stage"; grid-template-rows:auto 1fr; grid-template-columns:56fr 44fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(4.55vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 2.2s ease-in-out alternate infinite }
    @keyframes place { from { translate:0 -27px } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
