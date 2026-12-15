<script lang="ts">
  import '@fontsource-variable/newsreader';

  const sites = ['Crevice', 'Cave mouth', 'Sun shaft'];
  let y = $state(0);
  let height = $state(1);
  const t = $derived(Math.max(0,Math.min(1,y / Math.max(1,height*2))));
  const step = $derived(Math.round(t*2));
  function follow() {
    window.scrollTo({top:height*((step+1)%3),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main>
  <section>
    <header>
      <small>Expedition 18</small>
      <h1>Fern Grotto</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.45)+') translate('+(-650+-143*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="672" cy="352" r="238" fill="var(--spot)"/>
          </g>
          <path d="M-70 -46H1352V840H795Q1085 196 589 57Q233 206 389 695H-70Z" fill="var(--ink)"/>
          <g class="wind">
            {#each Array.from({length:55},(_,index)=>index) as j (j)}
          <circle cx={j*337%1322} cy={j*459%650} r={2+j%5} fill="var(--shade)"/>
        {/each}
          </g>
          <g transform={'translate('+(-t*-143)+' '+(t*73)+')'}>
            <path d="M-200 810V378L541 562L927 439L1400 510V810Z" fill="var(--shade)"/><path d="M529 548L661 349L774 548Z" fill="var(--shade)"/>
          </g>
        </g>
      </svg>
    </div>
    <footer>
      <output>0{step+1} / 03　{sites[step]}</output>
      <button onclick={follow}>{step===2 ? 'Return ↑' : 'Advance ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(90.7% 0.016 73.7); --ink: oklch(25.4% 0.015 302.4); --spot: oklch(46.6% 0.127 24.6); --shade: oklch(44.1% 0.069 251.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh }
  section { display:grid; grid-template-rows:auto 1fr auto; grid-template-areas:"heading" "art" "control"; gap:3dvh; padding:5dvh 5vw; height:100dvh; box-sizing:border-box; position:sticky; top:0; overflow:clip }
  header { grid-area:heading; text-align:end; align-self:center }
  small,output { font:500 clamp(.85rem,1.4vw,1.5rem)/1.34 system-ui }
  small { text-transform:uppercase; letter-spacing:.13em }
  h1 { font-weight:inherit; margin:.15em 0 0; font-size:clamp(2rem,11vw,5.8rem); line-height:1; font-style:italic }
  div { grid-area:art; position:relative; overflow:hidden; clip-path:ellipse(49% 49% at 50% 50%);
    background:linear-gradient(150deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"art heading" "art control"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(6.2vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.8s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:2% -4% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
