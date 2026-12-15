<script lang="ts">
  import '@fontsource-variable/fraunces';

  const sites = ['Wind lift', 'Wingtip', 'Glide'];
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
      <small>Expedition 23</small>
      <h1>Sky Route</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.66)+') translate('+(-650+-157*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="681" cy="309" r="207" fill="var(--spot)"/>
          </g>
          <path d="M-200 810V293L437 546L696 436L870 551L1400 375V810Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <path d="M-102 -51Q-42 -38 0 0Q15 -27 103 -51Q50 -47 1 -35Q-68 -86 -102 -51" fill="var(--ink)" transform={'translate('+(156+j*132)+' '+(233+118*Math.cos(j*7))+') scale('+(.72+Math.sin(j*.42)*.78)+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*-157)+' '+(t*73)+')'}>
            <path d="M-200 810V575L473 686L973 524L1400 607V810Z" fill="var(--ink)"/>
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
  main { --paper: oklch(19.8% 0.055 295.8); --ink: oklch(92.5% 0.020 40.5); --spot: oklch(74.8% 0.120 359.4); --shade: oklch(67.0% 0.119 285.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
    background:linear-gradient(183deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"art heading" "art control"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(7.4vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 4.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { rotate:5deg } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
  div {clip-path:polygon(0 0,100% 15%,92% 90%,0 100%)}
  h1 {color:var(--spot); text-transform:uppercase; text-shadow:3px 5px var(--shade)}
  section {background:repeating-linear-gradient(-13deg, transparent 0 1.6dvh,oklch(90% .04 203/.09) 1.6dvh 1.7dvh)}
</style>
