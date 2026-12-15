<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const phases = ['Box','Dividers','Arrangement'];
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
      <small>Lunch composition　·　Studio 12</small>
      <h1>Bento Set</h1>
    </header>
    <div>
      <svg viewBox="-72 -72 744 744" aria-hidden="true">
        <g transform={'rotate('+(19*remaining)+' 300 300)'}>
          <rect x="26" y="76" width="544" height="451" rx="35" fill="var(--ink)"/><rect x="59" y="112" width="205" height="373" rx="23" fill="var(--paper)"/><rect x="302" y="113" width="231" height="176" rx="22" fill="var(--paper)"/><rect x="304" y="311" width="231" height="176" rx="22" fill="var(--paper)"/>
        </g>
        <g transform={'translate('+(-53*remaining)+' '+(99*remaining)+') rotate('+(-57*remaining)+' 300 300)'} opacity={1-.27*remaining}>
          <g class="tool">
            <circle cx="161" cy="288" r="72" fill="var(--spot)"/>{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <rect x="317" y={134+j*34} width="195" height="27" rx="12" fill="var(--shade)"/>
        {/each}<circle cx="361" cy="389" r="41" fill="var(--shade)"/><circle cx="464" cy="419" r="47" fill="var(--spot)"/>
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
  main { --paper: oklch(30.0% 0.051 20.5); --ink: oklch(94.2% 0.028 86.6); --spot: oklch(73.8% 0.137 37.6); --shade: oklch(59.8% 0.033 142.1);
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
  section { box-sizing:border-box; height:100dvh; position:sticky; top:0; overflow:clip; display:grid; gap:4dvh; grid-template-areas:"head" "footer" "stage"; grid-template-rows:auto auto 1fr; padding:5dvh 6vw }
  header { grid-area:head; align-self:center; text-align:center }
  small { font:600 clamp(.86rem,1.3vw,1.5rem) system-ui; text-transform:uppercase; letter-spacing:.11em }
  h1 { font-size:clamp(2.1rem,9vw,5rem); font-weight:inherit; margin:.14em 0 0; line-height:1.04;  }
  div { position:relative; min-height:0; grid-area:stage; border-inline:13px solid var(--shade); background:linear-gradient(90deg,transparent 0 49.8%,var(--shade) 49.8% 50.2%,transparent 50.2%) }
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
    .tool { transform-origin:center; transform-box:fill-box; animation:place 2.2s ease-in-out alternate infinite }
    @keyframes place { from { rotate:9deg } }
    @supports (animation-timeline:view()) {
      svg { animation:frame linear both; animation-timeline:--assembly; animation-range:contain 0% contain 100% }
      @keyframes frame { from {scale:.88} to {scale:1.06} }
    }
  }
</style>
