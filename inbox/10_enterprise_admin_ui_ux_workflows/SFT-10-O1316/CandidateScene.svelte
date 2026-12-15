<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {scaleLinear} from 'd3-scale';
  const colors=["#58e9c3", "#fc68ad", "#5e7de1", "#f7e882"];
  const names=["Mint", "Pink", "Sky", "Gold"];
  const records=[75, 90, 57, 53];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let enabled=$derived(values.filter(v=>v>0));
  let summary=$derived('Mean · '+(enabled.reduce((a,b)=>a+b,0)/Math.max(enabled.length,1)).toFixed(1));
</script>

<main>
  <article>
    <header><span>Stage sampling</span><h1>Radiance</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Stage sampling">
<rect width="600" height="480" fill="#221335"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  {#each Array(13) as _,j(j)}<path transform="rotate({i*90+j*6.8} 300 239)" d="M300 209v{-191*h}" stroke={ink} stroke-width="13"/>{/each}</g>
{/each}
</svg><table>
  <thead><tr><th>Label</th><th>lux</th><th>Group</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{value?"In":"Out"}</td></tr>
  {/each}</tbody></table>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} lux</output><span>{summary}</span>
<button class="go" disabled={values[focus]>0&&enabled.length===1} onclick={()=>{values[focus]=values[focus]?0:records[focus]}}>{values[focus]?'Exclude':'Include'}</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.67fr minmax(318px,1fr)}}
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}figure{border-radius:20px;background:var(--tint)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}thead{display:table-header-group}tr{background:var(--tint);padding:4px}td:first-of-type{font-size:23px}svg{border-radius:22%;max-height:41dvh}td{border-radius:7px}
  thead{display:table-header-group}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
