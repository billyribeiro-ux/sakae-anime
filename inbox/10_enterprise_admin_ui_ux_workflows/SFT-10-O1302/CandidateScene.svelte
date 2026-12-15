<script lang="ts">
  import '@fontsource-variable/archivo';
  import {scaleLinear} from 'd3-scale';
  const colors=["#1a1d2e", "#fbf254", "#4144dd", "#f8f8da"];
  const names=["Q1", "Q2", "Q3", "Q4"];
  const records=[88, 65, 40, 33];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let benchmark=$state(0);
  let summary=$derived(Math.round((values[focus]/records[benchmark]-1)*100)+'% vs '+names[benchmark]);
</script>

<main>
  <article>
    <header><span>Quarter sales</span><h1>Slice Map</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Quarter sales">
<rect width="600" height="480" fill="#ff6427"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <g transform="rotate({i*90} 300 240)"><path d="M300 240V33A207 207 0 0 1 507 240Z" fill={ink}/><circle cx="397" cy="141" r={h*82} fill="#fd692f"/></g></g>
{/each}
</svg><table>
  <thead><tr><th>Label</th><th>lots</th><th>Index</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{Math.round(100*value/records[benchmark])}%</td></tr>
  {/each}</tbody></table>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} lots</output><span>{summary}</span>
<button class="go" disabled={focus===benchmark} onclick={()=>{benchmark=focus}}>Set reference</button>
<button onclick={()=>{values=[...records];focus=0;benchmark=0}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}thead{display:table-header-group}tr{background:var(--tint);padding:4px}td:first-of-type{font-size:23px}svg{border-radius:22%;max-height:41dvh}td{border-radius:7px}
  thead{display:table-header-group}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
