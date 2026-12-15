<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {scaleLinear} from 'd3-scale';
  const colors=["#fbc864", "#e44729", "#619acd", "#d56eb0"];
  const names=["A", "B", "C", "D"];
  const records=[29, 59, 36, 77];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let benchmark=$state(0);
  let summary=$derived(Math.round((values[focus]/records[benchmark]-1)*100)+'% vs '+names[benchmark]);
</script>

<main>
  <article>
    <header><span>Night trains</span><h1>Red Eye</h1></header>
    <figure>
<table>
  <thead><tr><th>Label</th><th>cars</th><th>Index</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value} cars</td><td>Index {Math.round(100*value/records[benchmark])}%</td></tr>
  {/each}</tbody></table><svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Night trains">
<rect width="600" height="480" fill="#24172d"/>
<path d="M98 0V500M488 0V500" stroke="#a76a37" stroke-width="138" stroke-dasharray="9 18"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M0 {71+i*114}H600" stroke="#593945" stroke-width="49"/><rect x="21" y={31+i*114} width={85+h*482} height="81" rx="29" fill={ink}/><path d="M47 {61+i*114}h{430*h}" stroke="#20162d" stroke-width="25" stroke-dasharray="1 34"/></g>
{/each}
<circle cx="476" cy="263" r="87" fill="#c83d2c" stroke="#241835" stroke-width="24"/><circle cx="476" cy="263" r="44" fill="#fad553"/></svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} cars</output><span>{summary}</span>
<button class="go" disabled={focus===benchmark} onclick={()=>{benchmark=focus}}>Set reference</button>
<button onclick={()=>{values=[...records];focus=0;benchmark=0}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}header{border-top:6px solid var(--key);padding-top:12px}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}thead{background:var(--ink);color:var(--paper)}table{border-spacing:0}th,td{border-bottom:1px solid var(--line)}svg{background:#24172d;max-height:34dvh}aside{border-top:8px solid var(--key);padding-block:17px}
  main{background:#9a2429;--paper:#8b2325;--ink:#f9ecc4;--key:#ffe587;--on:#371c0c}svg{max-height:54dvh;background:#52161d}figure{display:flex;flex-direction:column}table{order:1;background:#311524}thead{background:#1a192c;color:#fff4d1}article{border-top:13px double}
  @media(min-width:900px){figure svg{max-height:39dvh}}
  table{display:block;background:none}thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}tbody{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}tbody tr{display:grid;text-align:center;flex:1;background:var(--tint)}tbody td{border:0;font-size:.9em;line-height:1.15}tbody th,tbody tr td{display:block}tbody tr{min-width:114px;max-width:159px;background:#fff0cb;color:#421d2b;border-inline:5px dotted}table th button{font-size:32px;font-weight:800;color:#fff0cb;border:none;border-radius:0;padding:0}table th button[aria-pressed=true]{color:#301723}figure{background:#361526;padding:19px;border-radius:25px}svg{margin-bottom:19px}table th{padding:0 11px}tbody td{font-weight:800}article{border-top:0}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
