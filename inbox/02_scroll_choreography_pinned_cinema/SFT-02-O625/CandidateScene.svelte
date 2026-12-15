<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';

  const sites = ['Silt', 'Coil', 'Inner whorl'];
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
      <small>Expedition 25</small>
      <h1>Tide Pool</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.45)+') translate('+(-650+-143*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <path d="M-200 810V98L1400 92V810Z" fill="var(--shade)"/>{#each Array.from({length:91},(_,index)=>index) as j (j)}
          <circle cx={j*337%1322} cy={j*459%650} r={2+j%5} fill="var(--ink)"/>
        {/each}
          </g>
          <g transform="translate(352 48)"><circle cx="300" cy="300" r="251" fill="var(--ink)"/><path d="M160 510C6 306 168 75 381 156C592 232 372 548 244 402Q130 231 383 258Q412 362 307 331" fill="none" stroke="var(--spot)" stroke-width="33" /><path d="M140 331L55 342M215 178L152 99M389 159L442 102M457 246L517 206" fill="none" stroke="var(--spot)" stroke-width="11" /></g>
          <g class="wind">
            {#each Array.from({length:29},(_,index)=>index) as j (j)}
          <path d="M-74 0Q0 -10 83 0Q0 6 -74 0" fill="var(--paper)" transform={'translate('+(j*227%1390)+' '+(102+j*17%137)+') scale('+(1+.52*Math.cos(j*3))+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*-143)+' '+(t*73)+')'}>
            <path d="M-200 810V501Q480 661 1400 491V810Z" fill="var(--spot)"/>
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
  main { --paper: oklch(18.7% 0.072 289.8); --ink: oklch(93.2% 0.033 256.8); --spot: oklch(91.6% 0.108 183.1); --shade: oklch(70.8% 0.185 18.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
    background:linear-gradient(117deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"art heading" "art control"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(8vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:4% -2% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
