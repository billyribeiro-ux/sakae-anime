<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const labels=["Slide", "Reel", "Strip", "Print"];
  let active=$state(0);
  let values=$state([43, 56, 78, 14]);
  let v=$derived(values[active]);
  let sorted=$state(false);
  let rows=$derived(sorted?[0,1,2,3].sort((a,b)=>values[b]-values[a]):[0,1,2,3]);
</script>

<main>
  <article>
    <header><span>Film sleeves</span><h1>Archive IX</h1></header>
    <figure>
<svg viewBox="0 -180 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Film sleeves preview"><rect width="600" height="190" y="-185" fill="#e36429"/>{#each [140,301,462] as x(x)}<circle cx={x} cy="-77" r="75" fill="#261336"/><circle cx={x} cy="-77" r="43" stroke="#edbc93" stroke-width="33" stroke-dasharray="23 31"/>{/each}<path d="M34 221H567" stroke="currentColor" stroke-width="8"/>{#each Array(19) as _,i(i)}<rect x={39+i*28} y={28+i*7%53} width="24" height={190-i*7%53} fill={i%3?'#c67c42':'#774237'}/>{/each}<path d="M40 132H{40+5*v}" stroke="#fff2c8" stroke-width="35" stroke-dasharray="12 16"/></svg>
<table><thead><tr><th>Line</th><th>boxes</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} boxes</output><button class="go" aria-pressed={sorted} onclick={()=>sorted=!sorted}>{sorted?'Original order':'Sort high to low'}</button>
<button onclick={()=>{active=0;values=[43, 56, 78, 14];sorted=false}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}svg{background:var(--tint)}
  svg{max-height:44dvh}main{--paper:#172446;--key:#ffe2ae}svg{background:#fecc76}figure{background:#410e1b;padding:15px}table{border-block:15px dashed}h1{letter-spacing:.18em}
  main{background:#f0dfc0;--paper:#f0dfc0;--ink:#1b2239;--key:#942536;--on:#fdf3da}figure{background:#f0dfc0;color:var(--ink);border:0;padding:0}svg{border-radius:19px;max-height:34dvh}thead,tfoot{display:none}tbody{display:grid;grid-template-columns:1fr 1fr;gap:11px}tr{display:grid;background:var(--ink);color:white;align-items:center;border-radius:14px;padding:9px}td:last-child{width:auto}td{font-size:31px;text-align:center;border:0}th button{color:var(--ink);text-align:center}td i{background:#f4ca84}header{align-self:center}aside{align-self:center}article{grid-template-areas:"h" "f" "a"}@media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.3fr}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
