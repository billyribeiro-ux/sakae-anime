<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Plate } from './types.ts';
  const plates: Plate[] = [{ id: 0, title: 'Original' }, { id: 1, title: 'Reverse' }];
  let active = $state<number>(0);
  const options = plates.filter(p => p.title.length > 0);
  function choose(plate: Plate) { active = plate.id; }
  const noise = (i: number) => Math.abs(Math.sin(i * 94.31) * 31712.9) % 1;
</script>

<main>
  <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class={{ alternate:active === 1 }}>
    <defs>
      <radialGradient id="sky" cx=".5" cy=".46" r=".63">
        <stop stop-color="var(--c)"/><stop offset=".29" stop-color="var(--a)"/>
        <stop offset=".6" stop-color="var(--b)"/><stop offset="1" stop-color="var(--bg)"/>
      </radialGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#sky)"/>
    {#each Array(131) as _, i (i)}
      <circle cx={noise(i)*1440} cy={noise(i+500)*540} r={noise(i+88)*1.6} fill="var(--ink)"/>
    {/each}
    <circle cx="711" cy="390" r="124" fill="var(--c)"/>
    <g class="parallax">
      {#each Array(48) as _, k (k)}
        {const top = 290 + 230*noise(k) + Math.cos(k*.81)*75}
        <g transform="translate({k*33-64} {top})">
          <path d="M0 0L22 -12 36 4V640H0Z" fill="var(--bg)"/>
          <path d="M0 0L22 -12V620H0Z" fill="var(--b)" opacity={.18+.7*noise(k+77)}/>
          {#each Array(18) as __, row (row)}
            <rect x="6" y={12+row*12} width="10" height="3" fill="var(--c)" opacity={noise(20*k+row)**3}/>
          {/each}
        </g>
      {/each}
    </g>
  </svg>
  <header><strong>Knuckle Index</strong><span>Sound poster</span></header>
  <section>
    <div>
      <small>City lights　 /　 04</small>
      <h1>Voltage</h1>
    </div>
    <aside>{#each options as plate (plate.id)}
      <button type="button" aria-pressed={active === plate.id} onclick={() => choose(plate)}>{plate.title}</button>
    {/each}</aside>
  </section>
</main>

<style>
  main {
    --bg:#161515; --ink:oklch(from #fcf6eb l c h); --a:#f2fe19; --b:#ff3831; --c:#fbf6e9;
    min-height:100dvh; color:var(--ink); background:var(--bg); position:relative; isolation:isolate;
    padding:6vw 6vw 9vw; display:flex; flex-direction:column; justify-content:space-between;
    font:clamp(11px,1vw,16px)/1.4 ui-monospace,monospace
  }
  svg,main::before { position:absolute; inset:0; width:100%; height:100%; z-index:-2 }
  .alternate { transform:scaleX(-1); filter:hue-rotate(118deg) }
  main::before {
    content:''; z-index:-1;
    background:linear-gradient(var(--bg),transparent 23% 49%,var(--bg) 85%),
      repeating-linear-gradient(transparent 0 3px,#1111 3px 4px)
  }
  header,aside,section { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap }
  section { flex-direction:column; align-items:end; gap:2rem }
  header,small { text-transform:uppercase; letter-spacing:.11em }
  h1 { margin:.05em 0; font:750 clamp(2rem,19.1vw,10rem)/1 'Archivo Variable',serif; letter-spacing:-.05em }
  button { font:inherit; cursor:pointer; color:var(--ink); background:var(--bg); padding:0 1.4em; min-width:44px; min-height:50px; border:1px solid; border-radius:0 }
  button[aria-pressed="true"] { color:var(--bg); background:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:5px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { main { padding:5vw } }
  @media (min-width:1200px) {
    section { flex-direction:row-reverse; align-items:end }
    h1 { font-size:min(14.4vw,22dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .parallax { animation:float 5.35s ease-in-out infinite alternate }
  }
  @keyframes float { to { transform:translate(28px,-10px) } }
</style>
