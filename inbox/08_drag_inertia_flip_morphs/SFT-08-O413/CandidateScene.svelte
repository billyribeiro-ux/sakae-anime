<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {flip} from 'svelte/animate';
  const orders=['Name','Highest','Lowest'];
  let sort=$state(2);
  const data=[{"name": "Stone", "value": 40}, {"name": "Terra", "value": 69}, {"name": "Alba", "value": 37}, {"name": "Void", "value": 66}, {"name": "Ink", "value": 34}, {"name": "Air", "value": 63}];
  const ranked=$derived([...data].sort((a,b)=>
    sort===0?a.name.localeCompare(b.name):(sort===1?-1:1)*(a.value-b.value)
  ));
</script>

<main>
  <header><h1>Edition</h1><small>Forma Italia</small></header>
  <nav aria-label="Sort order">
    {#each orders as order,j (order)}
      <button onclick={()=>sort=j} aria-pressed={sort===j}>{order}</button>
    {/each}
  </nav>
  <ol>
    {#each ranked as row (row.name)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:810}}>
        <svg viewBox="0 0 100 100">{#each Array(10) as _,j (j)}<ellipse cx="50" cy={74-j*5} rx={row.value*.55} ry="10" fill="var(--paper)" stroke="currentColor"/>{/each}</svg>
        <b>{row.name}</b>
        <span>{row.value} sets</span>
      </li>
    {/each}
  </ol>
</main>

<style>
  main {
    --paper:#f3ead9; --ink:#342d28; --key:#82371b; --on:#fff8e5; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  li{font-family:"Newsreader Variable",serif}nav {justify-content:flex-end}b {font-weight:480}@media(min-width:830px){ol{grid-template-columns:repeat(3,1fr)}li{grid-template-columns:1fr 1fr 1fr;justify-items:center}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
  main{background:#50233f;--ink:#ffe5bc;--paper:#7e4057;--key:#fbc399;--on:#341420;--line:#a9737f}
  ol{grid-template-columns:repeat(3,1fr)}
  li{grid-template-columns:1fr;text-align:center;gap:.15em;border:0;border-radius:3em 3em 0 0;padding:.35em;background:#672d4d}
  li svg{height:clamp(112px,21dvh,250px)}
  span{font-family:system-ui;font-size:.84em}
  h1{font-size:clamp(4.4rem,7vw,7.4rem);font-style:italic}
  @media(min-width:830px){main {grid-template-columns:1fr 2fr}ol{grid-column:2;grid-row:1/3}li{padding:1.5rem}nav{align-content:start;justify-content:start}header{align-content:end}}
</style>
