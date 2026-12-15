<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';

  const sites = ['Dry river', 'Butte', 'Sun pillar'];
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
      <small>Expedition 01</small>
      <h1>Red Mesa</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.37)+') translate('+(-650+235*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="813" cy="217" r="171" fill="var(--spot)"/>
          </g>
          <path d="M-200 810V459L423 410L465 158H575L593 241H682L739 447L1116 453V231H1400V810Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <path d="M-27 -7Q-14 -13 0 0Q11 -14 27 -7" fill="none" stroke="var(--ink)" stroke-width="4" transform={'translate('+(633+83*j)+' '+(145+55*Math.cos(3*j))+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*235)+' '+(t*73)+')'}>
            <path d="M-200 810V468L503 637L968 482L1412 436V810Z" fill="var(--ink)"/><path d="M-200 810V658Q600 499 1400 684V810Z" fill="var(--spot)"/>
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
  main { --paper: oklch(21.1% 0.004 164.7); --ink: oklch(94.4% 0.017 99.6); --spot: oklch(58.6% 0.141 37.8); --shade: oklch(67.6% 0.022 145.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh }
  section { display:grid; grid-template-rows:auto 1fr auto; grid-template-areas:"heading" "art" "control"; gap:3dvh; padding:5dvh 5vw; height:100dvh; box-sizing:border-box; position:sticky; top:0; overflow:clip }
  header { grid-area:heading; text-align:start; align-self:center }
  small,output { font:500 clamp(.85rem,1.4vw,1.5rem)/1.34 system-ui }
  small { text-transform:uppercase; letter-spacing:.13em }
  h1 { font-weight:inherit; margin:.15em 0 0; font-size:clamp(2rem,11vw,5.8rem); line-height:1; text-transform:uppercase }
  div { grid-area:art; position:relative; overflow:hidden; clip-path:inset(0 round 0);
    background:linear-gradient(117deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"heading art" "control art"; grid-template-rows:1fr auto; grid-template-columns:51fr 49fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(9.2vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:4% -2% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
