<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {scaleLinear} from 'd3-scale';
  const colors=["#e45a99", "#9273fd", "#55e2fa"];
  const names=["RGB", "UV", "IR"];
  const records=[60, 85, 30];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let reserve=$derived(8-values.reduce((sum,v,i)=>sum+v-records[i],0));
  let summary=$derived(reserve+' extra available');
</script>

<main>
  <article>
    <header><span>Node budgets</span><h1>Circuit</h1></header>
    <figure>
<output>{names[focus]} · {values[focus]} W</output><span>{summary}</span><svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Node budgets">
<rect width="600" height="480" fill="#220f37"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M0 {45+i*153}H{390*h}l93 74H600" stroke={ink} stroke-width="49"/><circle cx={390*h} cy={45+i*153} r="39" fill="#120923" stroke={ink} stroke-width="14"/></g>
{/each}
{#each [0,1,2] as i(i)}<g transform="translate(501 {119+i*153})"><rect x="-52" y="-49" width="104" height="98" rx="7" fill="#170e31" stroke={colors[i]} stroke-width="5"/><path d="M-19 0H19M0 -18V18" stroke={colors[i]} stroke-width="7"/></g>{/each}<path d="M39 87V401" stroke="#e6cbf3" stroke-width="14" stroke-dasharray="2 25" stroke-linecap="butt"/></svg>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>W</th><th>Extra</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>+{value-records[i]}</td></tr>
  {/each}</tbody></table><button disabled={values[focus]===records[focus]} onclick={()=>values[focus]--}>Release one</button>
<button class="go" disabled={reserve===0} onclick={()=>{if(reserve>0)values[focus]++}}>Assign one</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}svg{margin-top:16px}figure{text-align:center}tbody tr:nth-child(even){background:var(--tint)}table{border-block:3px solid}
  figure{background:#220f37;border:7px double #e06098;padding:13px 13px 0;color:#fff4c9;border-radius:24px}svg{max-height:49dvh}header{border-top:9px dashed #5ee2fa}h1{font-style:italic;font-size:clamp(51px,7vw,82px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
