<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const labels=["Hall", "Loft", "Pump", "Rail"];
  let active=$state(0);
  let values=$state([37, 12, 77, 15]);
  let v=$derived(values[active]);
  let rows=$state([0,1,2,3]);
  function top(){rows=[active,...rows.filter(i=>i!==active)]}
</script>

<main>
  <article>
    <header><span>Meter readings</span><h1>Gridline</h1></header>
    <figure>
<svg viewBox="0 0 600 249" fill="none" stroke-linecap="round" role="img" aria-label="Meter readings preview"><g transform="translate(300 218)"><path d="M-196 0A196 196 0 0 1 196 0" stroke="#ebac45" stroke-width="37"/><path d="M0 0H-179" transform="rotate({v*1.8})" stroke="currentColor" stroke-width="15"/><circle r="23" fill="currentColor"/></g></svg>
<table><thead><tr><th>Line</th><th>kWh</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} kWh</output><button class="go" onclick={top} disabled={rows[0]===active}>Move to top</button>
<button onclick={()=>{active=0;values=[37, 12, 77, 15];rows=[0,1,2,3]}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}svg{background:var(--tint)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
