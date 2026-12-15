<script lang="ts">
  import '@fontsource-variable/unbounded';

  const sites = ['Summit', 'Flow', 'Ash'];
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
      <small>Expedition 29</small>
      <h1>Lava Tongue</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.37)+') translate('+(-650+235*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            {#each Array.from({length:44},(_,index)=>index) as j (j)}
          <circle cx={j*337%1322} cy={j*459%235} r={2+j%5} fill="var(--spot)"/>
        {/each}
          </g>
          <path d="M-200 810V649L423 417L572 197L727 197L957 455L1400 545V810Z" fill="var(--ink)"/><path d="M571 197L722 197L833 381L694 261L646 344L545 273L443 408Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <path d="M0 0Q0 -207 180 -181" fill="none" stroke="var(--spot)" stroke-width="11" transform={'translate(647 212) rotate('+(j*6-73)+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*235)+' '+(t*73)+')'}>
            <path d="M-200 810V571L652 646L1400 391V810Z" fill="var(--shade)"/>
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
  main { --paper: oklch(44.2% 0.246 286.2); --ink: oklch(99.6% 0.020 106.8); --spot: oklch(96.6% 0.194 111.1); --shade: oklch(63.6% 0.236 1.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh }
  section { display:grid; grid-template-rows:auto 1fr auto; grid-template-areas:"heading" "art" "control"; gap:3dvh; padding:5dvh 5vw; height:100dvh; box-sizing:border-box; position:sticky; top:0; overflow:clip }
  header { grid-area:heading; text-align:end; align-self:center }
  small,output { font:500 clamp(.85rem,1.4vw,1.5rem)/1.34 system-ui }
  small { text-transform:uppercase; letter-spacing:.13em }
  h1 { font-weight:inherit; margin:.15em 0 0; font-size:clamp(2rem,8.5vw,5.8rem); line-height:1; text-transform:uppercase }
  div { grid-area:art; position:relative; overflow:hidden; clip-path:polygon(0 9%,100% 0,100% 91%,0 100%);
    background:linear-gradient(117deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"heading heading" "art art" "control control"; grid-template-rows:auto 1fr auto; grid-template-columns:57fr 43fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(6vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { rotate:5deg } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
