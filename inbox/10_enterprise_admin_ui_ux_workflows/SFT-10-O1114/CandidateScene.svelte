<script lang="ts">
  import '@fontsource-variable/fraunces';
  const labels=["West", "East", "Depot", "Arch"];
  let active=$state(0);
  let values=$state([24, 78, 42, 45]);
  let v=$derived(values[active]);
  let rows=$state([0,1,2,3]);
  function top(){rows=[active,...rows.filter(i=>i!==active)]}
</script>

<main>
  <article>
    <header><span>Street surveys</span><h1>Silhouette</h1></header>
    <figure>
<svg viewBox="0 -157 600 384" fill="none" stroke-linecap="round" role="img" aria-label="Street surveys preview"><path d="M56 -45H267M372 -74H553" stroke="#ffe2b6" stroke-width="26"/><circle cx={389+v} cy="83" r="76" fill="#ffbe65"/>{#each Array(18) as _,i(i)}<rect x={7+i*33} y={75+i*53%100} width="30" height="151" fill={i%2?'#383962':'#a75554'}/>{/each}{#each Array(5) as _,j(j)}<path d="M-32 {130+j*22}H602" stroke="#ffee8f" stroke-dasharray="8 25" stroke-width="8"/>{/each}</svg>
<table><thead><tr><th>Line</th><th>visits</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} visits</output><button class="go" onclick={top} disabled={rows[0]===active}>Move to top</button>
<button onclick={()=>{active=0;values=[24, 78, 42, 45];rows=[0,1,2,3]}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}table{border-inline-start:5px solid var(--key)}i{background:repeating-linear-gradient(90deg,var(--key) 0 5px,transparent 5px 8px)}
  svg{max-height:44dvh}main{--paper:#eecad1;--key:#522152}svg{background:#fb7950;border-radius:120px 120px 0 0}thead{background:#4a2244;color:white}h1{letter-spacing:.04em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
