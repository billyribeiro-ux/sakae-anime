<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {flip} from 'svelte/animate';
  const orders=['Name','Highest','Lowest'];
  let sort=$state(1);
  const data=[{"name": "Pax", "value": 58}, {"name": "Cargo", "value": 26}, {"name": "Fuel", "value": 55}, {"name": "Ice", "value": 23}, {"name": "Cases", "value": 52}, {"name": "Tools", "value": 81}];
  const ranked=$derived([...data].sort((a,b)=>
    sort===0?a.name.localeCompare(b.name):(sort===1?-1:1)*(a.value-b.value)
  ));
</script>

<main>
  <header><h1>Loadout</h1><small>Cargo Memo</small></header>
  <nav aria-label="Sort order">
    {#each orders as order,j (order)}
      <button onclick={()=>sort=j} aria-pressed={sort===j}>{order}</button>
    {/each}
  </nav>
  <ol>
    {#each ranked as row (row.name)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:640}}>
        <svg viewBox="0 0 100 100"><path d={'M5 50L50 '+(90-row.value)+'L95 50L50 95Z'} stroke="var(--key)" stroke-width="3" fill="none"/><circle cx="50" cy="50" r={row.value*.25} fill="currentColor"/></svg>
        <b>{row.name}</b>
        <span>{row.value} kg</span>
      </li>
    {/each}
  </ol>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  li {border:1px solid var(--key);font-family:monospace}h1 {text-transform:uppercase;letter-spacing:.04em}@media(min-width:830px){main{grid-template-columns:1fr 1fr;align-items:center}ol{grid-template-columns:repeat(2,1fr);grid-row:1/3;grid-column:2}li{grid-template-columns:2fr 1fr 1fr}svg{max-width:125px}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
  main{--ink:#00172b;--key:#003976;--on:#e6ffef;--light:#f04f1f;--paper:#8ddfef;--line:#28505e}
  h1 {font-size:clamp(2.8rem,6vw,6.4rem)}
  li{background:#071e37;--key:#e3ffa0;color:#eefdb7;border:none}
  li svg{color:#ef6e46}
  @media(max-width:829px){ol{grid-template-columns:repeat(2,1fr);gap:3px}li{grid-template-columns:1fr auto;padding:.85em}li svg{height:11dvh;grid-column:1/-1}}
</style>
