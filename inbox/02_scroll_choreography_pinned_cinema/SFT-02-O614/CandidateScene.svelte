<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';

  const sites = ['Pitch', 'Northern lights', 'Last glow'];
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
      <small>Expedition 14</small>
      <h1>Polar Camp</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.33)+') translate('+(-650+98*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            {#each Array.from({length:53},(_,index)=>index) as j (j)}
          <circle cx={j*337%1322} cy={j*459%470} r={2+j%5} fill="var(--ink)"/>
        {/each}
          </g>
          <path d="M-200 810V385L230 341L371 215L594 392L860 316L1045 155L1400 425V810Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:52},(_,index)=>index) as j (j)}
          <path d="M0 -130V251" stroke={'oklch(77% .17 '+(168+j*2)+')'} stroke-width="18" opacity=".62" transform={'translate('+(91+j*23)+' '+(41+121*Math.sin(j*.18))+') skewX(-13)'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*98)+' '+(t*73)+')'}>
            <path d="M-200 810V596Q644 347 1400 562V810Z" fill="var(--ink)"/><path d="M508 532L632 345L810 529Z" fill="var(--spot)"/><path d="M631 345L689 529H549Z" fill="var(--paper)"/>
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
  main { height:300dvh }
  section { display:grid; grid-template-rows:auto 1fr auto; grid-template-areas:"heading" "art" "control"; gap:3dvh; padding:5dvh 5vw; height:100dvh; box-sizing:border-box; position:sticky; top:0; overflow:clip }
  header { grid-area:heading; text-align:end; align-self:center }
  small,output { font:500 clamp(.85rem,1.4vw,1.5rem)/1.34 system-ui }
  small { text-transform:uppercase; letter-spacing:.13em }
  h1 { font-weight:inherit; margin:.15em 0 0; font-size:clamp(2rem,11vw,5.8rem); line-height:1; text-transform:uppercase }
  div { grid-area:art; position:relative; overflow:hidden; clip-path:polygon(0 9%,100% 0,100% 91%,0 100%);
    background:linear-gradient(150deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"heading heading" "art art" "control control"; grid-template-rows:auto 1fr auto; grid-template-columns:57fr 43fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(6vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.8s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:-4% 0 } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
