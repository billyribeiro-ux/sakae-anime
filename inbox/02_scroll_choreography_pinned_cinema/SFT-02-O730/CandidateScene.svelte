<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const phases = ['Ribs','Fabric','Glow'];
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
      <small>Lantern making　·　Studio 30</small>
      <h1>Silk Lamp</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(0*remaining)+' 300 300)'}>
          <rect x="195" y="36" width="211" height="522" rx="36" fill="var(--ink)"/><ellipse cx="301" cy="291" rx="207" ry="207" fill="var(--shade)"/>
        </g>
        <g transform={'translate('+(63*remaining)+' '+(-89*remaining)+') rotate('+(0*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <ellipse cx="300" cy={116+j*36} rx={127+92*Math.sin(.316*j)} ry="29" fill="none" stroke="var(--spot)" stroke-width="10"/>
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
  main { --paper: oklch(92.3% 0.027 281.3); --ink: oklch(20.2% 0.045 283.5); --spot: oklch(55.5% 0.184 263.7); --shade: oklch(79.0% 0.054 301.2);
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
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"head" "footer" "stage"; grid-template-rows:auto auto 1fr; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:center }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04; font-style:italic }
  div { position:relative; min-height:0; grid-area:stage; border-block:2px solid; background:radial-gradient(ellipse at 50% 50%,color-mix(in oklch,var(--spot) 23%,transparent),transparent 75%) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"stage head" "stage footer"; grid-template-rows:1fr auto; grid-template-columns:58fr 42fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(10.00vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 3.4s ease-in-out alternate infinite }
    @keyframes place { from { translate:30px 0 } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
