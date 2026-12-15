<script lang="ts">
  import '@fontsource-variable/archivo';

  const sites = ['Pines', 'Silhouette', 'Dusk'];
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
      <small>Expedition 07</small>
      <h1>North Loop</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.33)+') translate('+(-650+98*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="571" cy="318" r="247" fill="var(--spot)"/>
          </g>
          {#each Array.from({length:21},(_,index)=>index) as j (j)}
          <path d="M0 -215L-58 -71H-35L-86 0H86L35 -71H58Z" fill="var(--shade)" transform={'translate('+(-100+j*71)+' '+(576+31*Math.sin(j))+') scale('+(.48+1.16*Math.abs(Math.cos(j*7)))+')'}/>
        {/each}<path d="M-200 810V555L1400 535V810Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <path d="M-27 -7Q-14 -13 0 0Q11 -14 27 -7" fill="none" stroke="var(--ink)" stroke-width="4" transform={'translate('+(778+83*j)+' '+(89+55*Math.cos(3*j))+')'}/>
        {/each}
          </g>
          <g transform={'translate('+(-t*98)+' '+(t*73)+')'}>
            <path d="M508 610L487 423L459 345L499 352L586 369L642 447L817 454L870 508L828 646H811V547H658L631 632H604L609 532Z" fill="var(--ink)"/><path d="M522 377L455 257V149M465 271L374 227V92M521 339L586 263V92M580 272L676 194V99" fill="none" stroke="var(--ink)" stroke-width="15" /><path d="M-200 810V600L1400 571V810Z" fill="var(--ink)"/>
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
  main { --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh }
  section { display:grid; grid-template-rows:auto 1fr auto; grid-template-areas:"heading" "art" "control"; gap:3dvh; padding:5dvh 5vw; height:100dvh; box-sizing:border-box; position:sticky; top:0; overflow:clip }
  header { grid-area:heading; text-align:center; align-self:center }
  small,output { font:500 clamp(.85rem,1.4vw,1.5rem)/1.34 system-ui }
  small { text-transform:uppercase; letter-spacing:.13em }
  h1 { font-weight:inherit; margin:.15em 0 0; font-size:clamp(2rem,11vw,5.8rem); line-height:1;  }
  div { grid-area:art; position:relative; overflow:hidden; clip-path:inset(0 round 23dvh 23dvh 0 0);
    background:linear-gradient(183deg,var(--paper), color-mix(in oklch,var(--shade) 38%, var(--paper))) }
  svg { position:absolute; inset:0; width:100%; height:100% }
  footer { grid-area:control; display:flex; align-items:center; justify-content:space-between; gap:.5em }
  @media (min-width:960px) {
    section { grid-template-areas:"heading heading" "art art" "control control"; grid-template-rows:auto 1fr auto; grid-template-columns:47fr 53fr; padding:5dvh 4vw; column-gap:3vw }
    h1 { font-size:min(6vw,16dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .wind { transform-origin:650px 350px; animation:current 4.3s ease-in-out infinite alternate }
    svg { animation:pan 9s ease-in-out infinite alternate }
    @keyframes current { from { translate:-2% 1% } to { translate:4% -2% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
