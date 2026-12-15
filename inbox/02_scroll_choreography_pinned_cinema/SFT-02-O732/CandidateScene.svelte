<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const phases = ['Rice','Nori','Slice'];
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
      <small>Food styling　·　Studio 32</small>
      <h1>Sushi Roll</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(-28*remaining)+' 300 300)'}>
          {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(171+j%2*255)+' '+(172+Math.floor(j/2)*256)+')'}><circle r="118" fill="var(--ink)"/><circle r="98" fill="var(--paper)"/></g>
        {/each}
        </g>
        <g transform={'translate('+(0*remaining)+' '+(37*remaining)+') rotate('+(83*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(173+j%2*255)+' '+(172+Math.floor(j/2)*256)+') rotate('+j*21+')'}><rect width="98" height="62" x="-45" y="-32" fill="var(--spot)"/><circle cx="-32" cy="-24" r="24" fill="var(--shade)"/></g>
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
  main { --paper: oklch(24.6% 0.018 214.9); --ink: oklch(88.8% 0.035 112.5); --spot: oklch(72.0% 0.175 30.9); --shade: oklch(63.9% 0.039 151.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh; view-timeline-name:--assembly }
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"stage" "head" "footer"; grid-template-rows:1fr auto auto; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:right }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04;  }
  div { position:relative; min-height:0; grid-area:stage; background:repeating-conic-gradient(from 15deg,color-mix(in oklch,var(--shade) 23%,transparent) 0 7deg,transparent 7deg 14deg); border-radius:50% 50% 0 0 }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:footer; display:grid; grid-template-columns:1fr auto; align-items:center; gap:1rem; align-self:center }
  output { font:500 clamp(.93rem,1.6vw,1.8rem) system-ui }
  span { height:6px; background:var(--spot); width:100%; transform-origin:left; scale:var(--progress) 1; grid-column:1/-1 }
  @media (min-width:970px) {
    section { grid-template-areas:"stage stage" "head footer"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:6dvh 5vw; column-gap:5vw }
    header {text-align:left}
    h1 { font-size:min(5.00vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .tool { transform-origin:center; transform-box:fill-box; animation:place 2.2s ease-in-out alternate infinite }
    @keyframes place { from { scale:.9 } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
