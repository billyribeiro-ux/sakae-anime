<script lang="ts">
  import '@fontsource-variable/fraunces';

  const sites = ['Shade', 'Understory', 'Canopy'];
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
      <small>Expedition 03</small>
      <h1>Cloud Forest</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.9)+') translate('+(-650+185*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="468" cy="229" r="200" fill="var(--spot)"/>
          </g>
          {#each Array.from({length:28},(_,index)=>index) as j (j)}
          <path d="M0 -215L-58 -71H-35L-86 0H86L35 -71H58Z" fill="var(--shade)" transform={'translate('+(-100+j*54)+' '+(458+31*Math.sin(j))+') scale('+(.48+1.25*Math.abs(Math.cos(j*7)))+')'}/>
        {/each}<path d="M-200 810V412L1400 413V810Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <path d="M-226 0H214V22H-226Z" fill="var(--paper)" opacity=".68" transform={'translate('+(j*241%1241)+' '+(247+j*48)+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*185)+' '+(t*73)+')'}>
            {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <path d="M0 -215L-58 -71H-35L-86 0H86L35 -71H58Z" fill="var(--ink)" transform={'translate('+(-100+j*94)+' '+(660+31*Math.sin(j))+') scale('+(.48+1.5*Math.abs(Math.cos(j*7)))+')'}/>
        {/each}<path d="M-200 810V605L1400 590V810Z" fill="var(--ink)"/>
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
  main { --paper: oklch(27.0% 0.051 144.9); --ink: oklch(94.7% 0.104 105.3); --spot: oklch(83.5% 0.138 73.3); --shade: oklch(57.9% 0.090 149.7);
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
    h1 { font-size:min(6.2vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 4.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:1% 4% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
