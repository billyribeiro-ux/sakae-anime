<script lang="ts">
  import '@fontsource-variable/archivo';

  const sites = ['Camp', 'Embers', 'Smoke'];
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
      <small>Expedition 27</small>
      <h1>Pine Fire</h1>
    </header>
    <div>
      <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform={'translate(650 350) scale('+(1+t*0.51)+') translate('+(-650+-214*t)+' -350)'}>
          <g class="sky" transform={'translate(0 '+(-t*94)+')'}>
            <circle cx="861" cy="137" r="100" fill="var(--spot)"/>
          </g>
          {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <path d="M0 -215L-58 -71H-35L-86 0H86L35 -71H58Z" fill="var(--shade)" transform={'translate('+(-100+j*88)+' '+(573+31*Math.sin(j))+') scale('+(.48+1.88*Math.abs(Math.cos(j*7)))+')'}/>
        {/each}<path d="M-200 810V501L1400 546V810Z" fill="var(--shade)"/>
          <g class="wind">
            {#each Array.from({length:36},(_,index)=>index) as j (j)}
          <circle cx={498+37*j%261} cy={97+83*j%397} r={2+j%6} fill="var(--spot)"/>
        {/each}
          </g>
          <g transform={'translate('+(-t*-214)+' '+(t*73)+')'}>
            <path d="M496 590Q481 477 573 371Q556 475 613 445L690 232Q864 526 698 601Z" fill="var(--paper)"/><path d="M565 576L655 396L718 577Z" fill="var(--spot)"/><path d="M434 612L811 564M511 583L751 628" fill="none" stroke="var(--ink)" stroke-width="42" />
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
  main { --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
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
    @keyframes current { from { translate:-2% 1% } to { translate:1% 4% } }
    @keyframes pan { from { transform:scale(1.12) translateX(-3%) } to { transform:scale(1.22) translateX(3%) } }
  }
</style>
