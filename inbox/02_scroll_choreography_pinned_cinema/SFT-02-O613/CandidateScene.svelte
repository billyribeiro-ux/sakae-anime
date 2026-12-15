<script lang="ts">
  import '@fontsource-variable/fraunces';

  const sites = ['Trunk', 'Scar', 'Crown'];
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
      <small>Expedition 13</small>
      <h1>Birch Line</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.51)+') translate('+(-650+-214*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <path d="M-200 810V510L1400 544V810Z" fill="var(--shade)"/>
          </g>
          {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*122)+' 0) rotate('+(j%2?6:-9)+')'}><path d="M-33 -100H33L61 823H-49Z" fill="var(--ink)"/><path d="M-38 67L21 74L-37 82ZM47 346L-17 358L48 370ZM-39 539L19 553L-39 577Z" fill="var(--shade)"/></g>
        {/each}
          <g class="wind">
            {#each Array.from({length:29},(_,index)=>index) as j (j)}
          <ellipse cx={201*j%1250} cy={63*j%525} rx="53" ry="21" fill="var(--spot)"/>
        {/each}
          </g>
          <g transform={'translate('+(-t*-214)+' '+(t*73)+')'}>
            <path d="M-200 810V600Q538 511 1400 681V810Z" fill="var(--ink)"/>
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
  main { --paper: oklch(88.0% 0.054 117.8); --ink: oklch(32.3% 0.055 144.2); --spot: oklch(53.5% 0.157 34.7); --shade: oklch(60.9% 0.113 132.1);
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
    background:linear-gradient(117deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"art heading" "art control"; grid-template-rows:1fr auto; grid-template-columns:53fr 47fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(7.4vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 3.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:4% -2% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
