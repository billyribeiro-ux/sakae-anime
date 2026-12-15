<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Snippet } from 'svelte';
  let { title = 'Estuary', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
  const noise = (i: number) => Math.abs(Math.sin(i * 114.31) * 31712.9) % 1;
</script>

{#snippet legend()}<span>Field drawing</span>{/snippet}
<main>
  <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class={{ alternate:active === 1 }}>
    <defs>
      <radialGradient id="sky" cx=".5" cy=".46" r=".63">
        <stop stop-color="var(--c)"/><stop offset=".29" stop-color="var(--a)"/>
        <stop offset=".6" stop-color="var(--b)"/><stop offset="1" stop-color="var(--bg)"/>
      </radialGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#sky)"/>
    {#each Array(199) as _, i (i)}
      <circle cx={noise(i)*1440} cy={noise(i+500)*540} r={noise(i+88)*1.6} fill="var(--ink)"/>
    {/each}
    <circle cx="739" cy="390" r="140" fill="var(--c)"/>
    <g class="parallax">
      <path d="M-40 467H1480V900H-40Z" fill="var(--bg)" opacity=".8"/>
      {#each Array(430) as _, k (k)}
        <rect x={720+(noise(k)-.5)*(286+k*.75)} y={468+k} width={noise(k+44)*99} height={1+noise(k)*2} fill="var(--c)" opacity={(1-k/430)*noise(k+52)}/>
      {/each}
    </g>
  </svg>
  <header><strong>Fernwood Atelier</strong><span>{#if children}{@render children()}{:else}{@render legend()}{/if}</span></header>
  <section>
    <div>
      <small>Water line　 /　 08</small>
      <h1>{title}</h1>
    </div>
    <aside><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip angle　↔</button>
    <span aria-live="polite">{caption}</span></aside>
  </section>
</main>

<style>
  main {
    --bg:#102a27; --ink:oklch(from #eef4cb l c h); --a:#a9db67; --b:#538c6b; --c:#f5d181;
    min-height:100dvh; color:var(--ink); background:var(--bg); position:relative; isolation:isolate;
    padding:6vw 6vw 9vw; display:flex; flex-direction:column; justify-content:space-between;
    font:clamp(11px,1vw,16px)/1.4 ui-monospace,monospace
  }
  svg,main::before { position:absolute; inset:0; width:100%; height:100%; z-index:-2 }
  .alternate { transform:scaleX(-1); filter:hue-rotate(162deg) }
  main::before {
    content:''; z-index:-1;
    background:linear-gradient(var(--bg),transparent 23% 49%,var(--bg) 85%),
      repeating-linear-gradient(transparent 0 3px,#1111 3px 4px)
  }
  header,aside,section { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap }
  section { flex-direction:column; align-items:center; gap:2rem }
  header,small { text-transform:uppercase; letter-spacing:.11em }
  h1 { margin:.05em 0; font:400 clamp(2rem,22.0vw,10rem)/1 'Instrument Serif',serif; letter-spacing:-.05em }
  button { font:inherit; cursor:pointer; color:var(--ink); background:var(--bg); padding:0 1.4em; min-width:44px; min-height:50px; border:1px solid; border-radius:0 }
  button[aria-pressed="true"] { color:var(--bg); background:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:5px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { main { padding:5vw } }
  @media (min-width:1200px) {
    section { flex-direction:row; align-items:end }
    h1 { font-size:min(16.0vw,22dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .parallax { animation:float 7.15s ease-in-out infinite alternate }
  }
  @keyframes float { to { transform:translate(-12px,0px) } }
</style>
