<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {scaleLinear} from 'd3-scale';
  const colors=["#b78651", "#d55b38", "#f4e2ad", "#da9f68"];
  const names=["I", "II", "III", "IV"];
  const records=[36, 50, 70, 43];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let enabled=$derived(values.filter(v=>v>0));
  let summary=$derived('Mean · '+(enabled.reduce((a,b)=>a+b,0)/Math.max(enabled.length,1)).toFixed(1));
</script>

<main>
  <article>
    <header><span>Kiln audit</span><h1>Foundry</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Kiln audit">
<rect width="600" height="480" fill="#453736"/>
<path d="M0 0H600V106L0 310" fill="#b44927"/><path d="M0 432H600" stroke="#d8b17b" stroke-width="33" stroke-dasharray="3 16"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M{23+i*145} 409v{-296*h}a59 59 0 1 1 118 0V409Z" fill={ink}/><circle cx={81+i*145} cy="368" r={28*h} fill="#42312c"/></g>
{/each}
</svg><table>
  <thead><tr><th>Label</th><th>loads</th><th>Group</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{value?"In":"Out"}</td></tr>
  {/each}</tbody></table>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} loads</output><span>{summary}</span>
<button class="go" disabled={values[focus]>0&&enabled.length===1} onclick={()=>{values[focus]=values[focus]?0:records[focus]}}>{values[focus]?'Exclude':'Include'}</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}aside{background:var(--tint);padding:15px}figure{border-radius:14px}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}svg{max-height:39dvh}td{text-align:right;font-family:monospace}tbody tr th{max-width:148px}th button{text-align:left}table{border-bottom:4px double}
  main{background:#baa679}figure{padding:19px;background:#403634;color:#fce4ba}th button{color:#342825}table{border-collapse:collapse}
  figure th button[aria-pressed=true]{color:var(--on)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
