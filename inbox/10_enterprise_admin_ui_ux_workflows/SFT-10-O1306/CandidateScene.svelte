<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {scaleLinear} from 'd3-scale';
  const colors=["#f1ecff", "#707bb9", "#58d4cf", "#a3a0e7", "#6b97cd"];
  const names=["A", "B", "C", "D", "E"];
  const records=[50, 71, 55, 84, 64];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let adjustment=$state(4);
  let summary=$derived(values[focus]-records[focus]+' net change');
</script>

<main>
  <article>
    <header><span>Reflector stock</span><h1>Mercury Room</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Reflector stock">
<rect width="600" height="480" fill="#212643"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <g transform="translate({65+i*118} 238)"><rect x="-41" y={-213*h} width="82" height={426*h} rx="41" fill={ink}/><ellipse cy={-185*h} rx="25" ry="15" fill="white"/></g></g>
{/each}
</svg>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>pcs</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table><output>{names[focus]} · {values[focus]} pcs</output><span>{summary}</span><label>Adjustment · {adjustment}<input type="range" min="-7" max="7" bind:value={adjustment}/></label>
<button class="go" disabled={adjustment===0} onclick={()=>{values[focus]=Math.min(100,Math.max(1,values[focus]+adjustment))}}>Apply change</button>
<button onclick={()=>{values=[...records];focus=0;adjustment=4}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#dee3eb;--ink:#19223a;--key:#35386e;--on:#f3f7ff;--wash:#8f94aa;--alt:#514eef;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{background:#212643;border-radius:22px}td{font-size:1.2em}th button{border-radius:19px}thead{color:var(--key)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
