<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {scaleLinear} from 'd3-scale';
  const colors=["#294939", "#548c43", "#356450", "#af8834"];
  const names=["Pine", "Ash", "Fir", "Elm"];
  const records=[87, 83, 60, 65];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let benchmark=$state(0);
  let summary=$derived(Math.round((values[focus]/records[benchmark]-1)*100)+'% vs '+names[benchmark]);
</script>

<main>
  <article>
    <header><span>Tree studies</span><h1>Cedar Year</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Tree studies">
<rect width="600" height="480" fill="#e5decd"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M{75+150*i} 440V{440-h*376}" stroke="#4e322b" stroke-width="20"/><path d="M{75+150*i} {440-h*408}l69 {321*h}h-138Z" fill={ink}/></g>
{/each}
</svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} cm</output><span>{summary}</span><table>
  <thead><tr><th>Label</th><th>cm</th><th>Index</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{Math.round(100*value/records[benchmark])}%</td></tr>
  {/each}</tbody></table>
<button class="go" disabled={focus===benchmark} onclick={()=>{benchmark=focus}}>Set reference</button>
<button onclick={()=>{values=[...records];focus=0;benchmark=0}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}svg{border-radius:49% 49% 5px 5px}td{border:1px solid var(--line)}aside{background:var(--tint);padding:1em}table{border-spacing:3px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
