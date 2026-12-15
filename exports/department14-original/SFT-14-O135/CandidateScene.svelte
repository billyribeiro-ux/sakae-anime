<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Plate } from './types.ts';
  const plates: Plate[] = [{ id: 0, title: 'Original' }, { id: 1, title: 'Reverse' }];
  let active = $state<number>(0);
  const options = plates.filter(p => p.title.length > 0);
  function choose(plate: Plate) { active = plate.id; }
  const noise = (i: number) => Math.abs(Math.sin(i * 99.31) * 31712.9) % 1;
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
    {#each Array(148) as _, i (i)}
      <circle cx={noise(i)*1440} cy={noise(i+500)*540} r={noise(i+88)*1.6} fill="var(--ink)"/>
    {/each}
    <circle cx="718" cy="315" r="128" fill="var(--c)"/>
    <g class="parallax">
      <path d="M-40 467H1480V900H-40Z" fill="var(--bg)" opacity=".8"/>
      {#each Array(430) as _, k (k)}
        <rect x={720+(noise(k)-.5)*(286+k*.75)} y={468+k} width={noise(k+44)*99} height={1+noise(k)*2} fill="var(--c)" opacity={(1-k/430)*noise(k+52)}/>
      {/each}
    </g>
  </svg>
  <header><strong>Silvered Atelier</strong><span>Optical study</span></header>
  <section>
    <div>
      <small>Water line　 /　 05</small>
      <h1>Riptide</h1>
    </div>
    <aside>{#each options as plate (plate.id)}
      <button type="button" aria-pressed={active === plate.id} onclick={() => choose(plate)}>{plate.title}</button>
    {/each}</aside>
  </section>
</main>

<style>
  main {
    --bg:#110d20; --ink:oklch(from #fbdfff l c h); --a:#bdbbff; --b:#5844a0; --c:#eae5ff;
    min-height:100dvh; color:var(--ink); background:var(--bg); position:relative; isolation:isolate;
    padding:6vw 6vw 9vw; display:flex; flex-direction:column; justify-content:space-between;
    font:clamp(11px,1vw,16px)/1.4 ui-monospace,monospace
  }
  svg,main::before { position:absolute; inset:0; width:100%; height:100%; z-index:-2 }
  .alternate { transform:scaleX(-1); filter:hue-rotate(129deg) }
  main::before {
    content:''; z-index:-1;
    background:linear-gradient(var(--bg),transparent 23% 49%,var(--bg) 85%),
      repeating-linear-gradient(transparent 0 3px,#1111 3px 4px)
  }
  header,aside,section { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap }
  section { flex-direction:column; align-items:center; gap:2rem }
  header,small { text-transform:uppercase; letter-spacing:.11em }
  h1 { margin:.05em 0; font:750 clamp(2rem,19.1vw,10rem)/1 'Space Grotesk Variable',serif; letter-spacing:-.05em }
  button { font:inherit; cursor:pointer; color:var(--ink); background:var(--bg); padding:0 1.4em; min-width:44px; min-height:50px; border:1px solid; border-radius:30px }
  button[aria-pressed="true"] { color:var(--bg); background:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:5px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { main { padding:5vw } }
  @media (min-width:1200px) {
    section { flex-direction:row; align-items:end }
    h1 { font-size:min(14.4vw,22dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .parallax { animation:float 5.8s ease-in-out infinite alternate }
  }
  @keyframes float { to { transform:translate(-12px,0px) } }
</style>
