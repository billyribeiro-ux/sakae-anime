<script lang="ts">
  import '@fontsource-variable/space-grotesk';

  const sites = ['Deep salt', 'Polygon', 'Mirage'];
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
      <small>Expedition 10</small>
      <h1>Salt Glass</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.9)+') translate('+(-650+185*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="650" cy="258" r="88" fill="var(--spot)"/>
          </g>
          <path d="M-200 810V351L1400 351V810Z" fill="var(--shade)"/><path d="M601 351L686 351L811 740H440Z" fill="var(--spot)"/>
          <g class="wind">
            {#each Array.from({length:27},(_,index)=>index) as j (j)}
          <path d="M-74 0Q0 -10 83 0Q0 6 -74 0" fill="var(--ink)" transform={'translate('+(j*227%1390)+' '+(351+j*17%137)+') scale('+(1+.52*Math.cos(j*3))+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*185)+' '+(t*73)+')'}>
            {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <path d="M-117 -34L0 -66L117 -34L117 34L0 66L-117 34Z" stroke="var(--paper)" fill="none" stroke-width="6" transform={'translate('+(j%5*270+78)+' '+(499+Math.floor(j/5)*108)+')'}/>
        {/each}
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
  main { height:300dvh }
  section { display:grid; grid-template-rows:auto 1fr auto; grid-template-areas:"heading" "art" "control"; gap:3dvh; padding:5dvh 5vw; height:100dvh; box-sizing:border-box; position:sticky; top:0; overflow:clip }
  header { grid-area:heading; text-align:start; align-self:center }
  small,output { font:500 clamp(.85rem,1.4vw,1.5rem)/1.34 system-ui }
  small { text-transform:uppercase; letter-spacing:.13em }
  h1 { font-weight:inherit; margin:.15em 0 0; font-size:clamp(2rem,11vw,5.8rem); line-height:1;  }
  div { grid-area:art; position:relative; overflow:hidden; clip-path:inset(0 round 0 27dvh 0 27dvh);
    background:linear-gradient(150deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"art heading" "art control"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(7.4vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.8s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { scale:1.11 .93 } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
