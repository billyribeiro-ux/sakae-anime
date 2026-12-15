<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {flip} from 'svelte/animate';
  const orders=['Name','Highest','Lowest'];
  let sort=$state(0);
  const data=[{"name": "Ash", "value": 22}, {"name": "Bay", "value": 51}, {"name": "Palm", "value": 80}, {"name": "Elm", "value": 48}, {"name": "Beech", "value": 77}, {"name": "Fig", "value": 45}];
  const ranked=$derived([...data].sort((a,b)=>
    sort===0?a.name.localeCompare(b.name):(sort===1?-1:1)*(a.value-b.value)
  ));
</script>

<main>
  <header><h1>Canopy</h1><small>Arbor Atlas</small></header>
  <ol>
    {#each ranked as row (row.name)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:700}}>
        <svg viewBox="0 0 100 100"><path d="M50 100V40" stroke="currentColor" stroke-width="3"/><ellipse cx="50" cy="42" rx={row.value*.52} ry="40" fill="var(--key)"/></svg>
        <b>{row.name}</b>
        <span>{row.value} m</span>
      </li>
    {/each}
  </ol>
  <nav aria-label="Sort order">
    {#each orders as order,j (order)}
      <button onclick={()=>sort=j} aria-pressed={sort===j}>{order}</button>
    {/each}
  </nav>
</main>

<style>
  main {
    --paper:#e3e4c7; --ink:#233327; --key:#235542; --on:#f8f8e1; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4.5vw,78px);display:grid;gap:clamp(22px,3vw,52px);align-content:center;grid-template-columns:minmax(0,1fr)}
  header {display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap}
  small{font:600 clamp(11px,1vw,15px)/1.3 monospace;letter-spacing:.1em;text-transform:uppercase}
  svg{display:block;width:100%}
  @media(min-width:768px){main{padding-inline:6vw}}

  nav {display:flex;gap:.5rem;flex-wrap:wrap}
  button[aria-pressed=true] {background:var(--key);color:var(--on)}
  ol {list-style:none;display:grid;gap:.65rem;margin:0;padding:0}
  li {display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:.68em;border-bottom:1px solid var(--line);padding:.35em}
  li svg {animation:lift 1.3s ease-out both}
  @keyframes lift {from {opacity:.5;transform:translateY(18px) rotate(-18deg)}}
  @media(min-width:830px){ol {grid-template-columns:repeat(6,1fr)}li {display:grid;grid-template-columns:1fr;gap:1.33rem}b{font-size:1.6em}}
  li {background:var(--soft);border-radius:2.5rem 2.5rem 0 0}button{border-radius:2rem}nav{justify-content:center}h1{font-style:italic}li {text-align:center}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
  main{background:linear-gradient(168deg,#dfe4bf 40%,#659e78)}
  li {background:#19432e;--key:#ddeda5;color:#f8efdd}
  li:nth-child(3n) {background:#dbea97;color:#27443e;--key:#276554}
  @media(max-width:829px){ol{grid-template-columns:repeat(2,1fr)}li{grid-template-columns:1fr;gap:.2rem;border-radius:4rem 4rem 0 0;padding:.65rem}li svg{height:12dvh}}
</style>
