<script lang="ts">
  import '@fontsource-variable/inter';
  import {scaleLinear} from 'd3-scale';
  const colors=["#1536a1", "#ed462b", "#37343a", "#147166"];
  const names=["A", "B", "C", "D"];
  const records=[53, 83, 45, 63];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let enabled=$derived(values.filter(v=>v>0));
  let summary=$derived('Mean · '+(enabled.reduce((a,b)=>a+b,0)/Math.max(enabled.length,1)).toFixed(1));
</script>

<main>
  <article>
    <header><span>Pack density</span><h1>Parcel Run</h1></header>
    <figure>
<output>{names[focus]} · {values[focus]} kg</output><span>{summary}</span><svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Pack density">
<rect width="600" height="480" fill="#ffcf2d"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <g transform="translate({130+i%2*302} {115+Math.floor(i/2)*246}) rotate(-8)"><rect x={-115*h} y={-115*h} width={230*h} height={230*h} fill={ink}/><path d="M0 {-115*h}V{115*h}" stroke="#fef3ce" stroke-width="22"/></g></g>
{/each}
</svg>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>kg</th><th>Group</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{value?"In":"Out"}</td></tr>
  {/each}</tbody></table>
<button class="go" disabled={values[focus]>0&&enabled.length===1} onclick={()=>{values[focus]=values[focus]?0:records[focus]}}>{values[focus]?'Exclude':'Include'}</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}svg{margin-top:16px}figure{text-align:center}tbody tr:nth-child(even){background:var(--tint)}table{border-block:3px solid}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
