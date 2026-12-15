<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {flip} from 'svelte/animate';
  const orders=['Name','Highest','Lowest'];
  let sort=$state(1);
  const data=[{"name": "Hill", "value": 31}, {"name": "Vine", "value": 60}, {"name": "Stream", "value": 28}, {"name": "Harbor", "value": 57}, {"name": "Cross", "value": 25}, {"name": "Lake", "value": 54}];
  const ranked=$derived([...data].sort((a,b)=>
    sort===0?a.name.localeCompare(b.name):(sort===1?-1:1)*(a.value-b.value)
  ));
</script>

<main>
  <nav aria-label="Sort order">
    {#each orders as order,j (order)}
      <button onclick={()=>sort=j} aria-pressed={sort===j}>{order}</button>
    {/each}
  </nav>
  <header><h1>Rushes</h1><small>Vesper Lane</small></header>
  <ol>
    {#each ranked as row (row.name)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:520}}>
        <svg viewBox="0 0 100 100"><circle cx={row.value} cy="44" r="16" fill="var(--key)"/><path d={'M0 70L'+row.value+' 29L100 82V100H0Z'} fill="var(--wash)"/></svg>
        <b>{row.name}</b>
        <span>{row.value} s</span>
      </li>
    {/each}
  </ol>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --on:#190e0e; --wash:#233e4b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  main {background:#2f1216}li {border-block:7px dotted var(--line);background:#160e0f} h1{font-style:italic}li b{font-family:Georgia,serif}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
  main{background:#111f2e;color:#fcba68;--line:#936947;--key:#ffc566;--on:#0f1e2c}
  li{background:#182530;border:1px solid var(--line)}
  li svg{--wash:#bb5941}
  h1{font-family:Georgia,serif;font-size:clamp(3rem,9vw,10rem);font-weight:400}
  @media(min-width:830px){main{grid-template-columns:1fr 1.6fr;align-items:center}ol{grid-template-columns:repeat(3,1fr);grid-row:1/3;grid-column:2}li{padding:.85rem;gap:.44rem}li svg{height:20dvh}}
</style>
