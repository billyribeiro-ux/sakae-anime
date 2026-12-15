<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const labels=["East", "Lake", "Mill", "Gate"];
  let active=$state(0);
  let values=$state([48, 21, 13, 86]);
  let v=$derived(values[active]);
  let rows=$state([0,1,2,3]);
  function swap(){const k=rows.indexOf(active);[rows[k],rows[k+1]]=[rows[k+1],rows[k]]}
</script>

<main>
  <article>
    <header><span>Bike docks</span><h1>Carpool</h1></header>
    <figure>
<svg viewBox="0 0 600 249" fill="none" stroke-linecap="round" role="img" aria-label="Bike docks preview"><g stroke-width="13">{#each [127,470] as x(x)}<circle cx={x} cy="141" r="87" stroke="currentColor"/>{/each}<path d="M127 141 204 54H406L470 141M406 54 290 158H127M290 158 178 26H227M406 54V19H458" stroke="hsl({v*3} 78% 53%)"/></g></svg>
<table><thead><tr><th>Line</th><th>bikes</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} bikes</output><button class="go" disabled={rows[3]===active} onclick={swap}>Move down</button>
<button onclick={()=>{active=0;values=[48, 21, 13, 86];rows=[0,1,2,3]}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}figure{padding:12px;border:1px solid var(--line);background:var(--tint)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}i{height:19px;border-radius:15px}thead{font-family:monospace}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
