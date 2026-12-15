<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const phases = ['Aerials','Oscillator','Field tuning'];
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
      <small>Electronic sound　·　Studio 04</small>
      <h1>Theremin</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(-6*remaining)+' 300 300)'}>
          <rect x="121" y="314" width="389" height="166" rx="17" fill="var(--ink)"/><path d="M460 355V57M163 344C-89 145 52 483 168 365" fill="none" stroke="var(--spot)" stroke-width="21" />
        </g>
        <g transform={'translate('+(0*remaining)+' '+(107*remaining)+') rotate('+(17*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            <circle cx="213" cy="392" r="43" fill="var(--paper)"/><circle cx="369" cy="392" r="43" fill="var(--paper)"/><path d="M206 355L219 398M369 392L400 368" fill="none" stroke="var(--shade)" stroke-width="9" /><path d="M92 211Q129 57 211 179T412 128" fill="none" stroke="var(--spot)" stroke-width="11" />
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
  main { --paper: oklch(20.2% 0.026 204.0); --ink: oklch(92.4% 0.063 168.1); --spot: oklch(88.2% 0.225 130.6); --shade: oklch(56.1% 0.065 203.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh; view-timeline-name:--assembly }
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"head" "stage" "footer"; grid-template-rows:auto 1fr auto; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:left }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04;  }
  div { position:relative; min-height:0; grid-area:stage; background:repeating-radial-gradient(circle,transparent 0 11px,color-mix(in oklch,var(--spot) 24%,transparent) 11px 13px);border-radius:50% }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"stage stage" "head footer"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(6.25vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 3.0s ease-in-out alternate infinite }
    @keyframes place { from { scale:1 .85 } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
