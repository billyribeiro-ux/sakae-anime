<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const phases = ['Sand','Slump','Ripple'];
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
      <small>Studio glass　·　Studio 35</small>
      <h1>Rain Glass</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(7*remaining)+' 300 300)'}>
          <rect x="83" y="78" width="426" height="448" rx="31" fill="var(--shade)"/>
        </g>
        <g transform={'translate('+(4*remaining)+' '+(-131*remaining)+') rotate('+(-21*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            {#each Array.from({length:23},(_,index)=>index) as j (j)}
          <path d="M0 76Q73 157 0 306T0 526" fill="none" stroke={j%4?'var(--ink)':'var(--spot)'} stroke-width="9" transform={'translate('+(109+j*17)+' 0)'}/>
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
  main { --paper: oklch(91.2% 0.050 300.6); --ink: oklch(23.6% 0.064 299.1); --spot: oklch(55.0% 0.209 326.9); --shade: oklch(52.6% 0.185 275.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh; view-timeline-name:--assembly }
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"stage" "head" "footer"; grid-template-rows:1fr auto auto; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:right }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04; font-style:italic }
  div { position:relative; min-height:0; grid-area:stage; border:.8rem double var(--shade);rotate:-3deg }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"head footer" "stage stage"; grid-template-rows:auto 1fr; grid-template-columns:56fr 44fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(5.00vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 3.4s ease-in-out alternate infinite }
    @keyframes place { from { scale:.87 1 } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
