<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const phases = ['Master','Grooves','Label'];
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
      <small>Record making　·　Studio 34</small>
      <h1>Vinyl Cut</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(-14*remaining)+' 300 300)'}>
          <circle cx="300" cy="300" r="282" fill="var(--ink)"/>{#each Array.from({length:26},(_,index)=>index) as j (j)}
          <circle cx="300" cy="300" r={103+6*j} stroke="var(--shade)" stroke-width="3" fill="none"/>
        {/each}
        </g>
        <g transform={'translate('+(-114*remaining)+' '+(0*remaining)+') rotate('+(42*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            <circle cx="300" cy="300" r="98" fill="var(--spot)"/><circle cx="300" cy="300" r="19" fill="var(--paper)"/><path d="M573 99L472 324L391 408" fill="none" stroke="var(--shade)" stroke-width="18" />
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
  main { --paper: oklch(94.4% 0.039 83.8); --ink: oklch(25.4% 0.075 260.2); --spot: oklch(47.2% 0.206 261.1); --shade: oklch(69.3% 0.205 41.1);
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
  div { position:relative; min-height:0; grid-area:stage; background:linear-gradient(46deg,transparent 50%,color-mix(in oklch,var(--shade) 34%,transparent) 50%);border-radius:50% 5% 50% 5% }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"stage head" "stage footer"; grid-template-rows:1fr auto; grid-template-columns:58fr 42fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(8.20vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 3.0s ease-in-out alternate infinite }
    @keyframes place { from { rotate:-9deg } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
