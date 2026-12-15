<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {scaleLinear} from 'd3-scale';
  const colors=["#924727", "#a9783d", "#452c23", "#cb6641"];
  const names=["N1", "N2", "N3", "N4"];
  const records=[91, 88, 56, 79];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let enabled=$derived(values.filter(v=>v>0));
  let summary=$derived('Mean · '+(enabled.reduce((a,b)=>a+b,0)/Math.max(enabled.length,1)).toFixed(1));
</script>

<main>
  <article>
    <header><span>Page counts</span><h1>Papyrus</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Page counts">
<rect width="600" height="480" fill="#f7ead6"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <g transform="translate({41+i*138} {440-h*375})"><rect width="115" height={385*h} fill={ink}/><path d="M12 19H104" stroke="#fff8e3" stroke-width="4"/></g></g>
{/each}
<path d="M25 433H568" stroke="#461d11" stroke-width="32"/><path d="M39 101H112M179 160H251M319 321H391M461 201H533" stroke="#fcedbf" stroke-width="12" stroke-dasharray="6 13"/></svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} pp</output><span>{summary}</span><table>
  <thead><tr><th>Label</th><th>pp</th><th>Group</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{value?"In":"Out"}</td></tr>
  {/each}</tbody></table>
<button class="go" disabled={values[focus]>0&&enabled.length===1} onclick={()=>{values[focus]=values[focus]?0:records[focus]}}>{values[focus]?'Exclude':'Include'}</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}figure{padding:12px;border:1px solid var(--line);background:var(--tint)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}svg{border-radius:49% 49% 5px 5px}td{border:1px solid var(--line)}aside{background:var(--tint);padding:1em}table{border-spacing:3px}
  main{background:#6d3126;--ink:#fbe8bf;--paper:#4b261b;--key:#ffd183;--on:#2b160e}figure{background:#321710;border-radius:24px;padding:13px}svg{border-radius:13px}table{border-spacing:2px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
