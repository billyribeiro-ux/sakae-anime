<script lang="ts">
  import '@fontsource-variable/archivo';
  import {flip} from 'svelte/animate';
  const orders=['Name','Highest','Lowest'];
  let sort=$state(0);
  const data=[{"name": "Chop", "value": 109}, {"name": "Loom", "value": 138}, {"name": "Dusk", "value": 106}, {"name": "Bite", "value": 135}, {"name": "Drop", "value": 103}, {"name": "Flow", "value": 132}];
  const ranked=$derived([...data].sort((a,b)=>
    sort===0?a.name.localeCompare(b.name):(sort===1?-1:1)*(a.value-b.value)
  ));
</script>

<main>
  <header><h1>Tempo</h1><small>Fuel Rally</small></header>
  <ol>
    {#each ranked as row (row.name)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:480}}>
        <svg viewBox="0 0 100 100">{#each Array(12) as _,j (j)}<path d={'M'+j*9+' 96v-'+(20+62*Math.abs(Math.sin(row.value*.06+j*.24)))} stroke="currentColor" stroke-width="6"/>{/each}</svg>
        <b>{row.name}</b>
        <span>{row.value} BPM</span>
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
    --paper:#fb5a23; --ink:#1b1312; --key:#1d1917; --on:#fff3bc; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  li {border:3px solid currentColor}li:nth-child(odd){background:var(--key);color:var(--on)}h1{font-size:clamp(4.6rem,12vw,12rem);text-transform:uppercase}nav {justify-content:center}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
