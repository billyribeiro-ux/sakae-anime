<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const labels=["Port", "Hill", "Vale", "Bay"];
  let active=$state(0);
  let values=$state([59, 12, 38, 50]);
  let v=$derived(values[active]);
  let rows=$state([0,1,2,3]);
  function swap(){const k=rows.indexOf(active);[rows[k],rows[k+1]]=[rows[k+1],rows[k]]}
</script>

<main>
  <article>
    <header><span>Shipping lanes</span><h1>Paper Fleet</h1></header>
    <figure>
<svg viewBox="0 -180 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Shipping lanes preview"><circle cx="307" cy="-5" r="160" fill="#ffd76e"/><path d="M0 155 161 59 212 90 300 21 478 131 562 91 620 100V249H0" fill="#311648"/><path d="M41 177H550L486 223H105Z" fill="#ba4934"/>{#each Array(4) as _,i(i)}<path d="M{64+i*123} 164h110V{17+v*.36}Z" fill={i===active?'#efa533':'#45a5ae'}/>{/each}<path d="M-30 251Q30 195 90 251T210 251T330 251T450 251T570 251T690 251" stroke="#83d6cc" stroke-width="32"/></svg>
<table><thead><tr><th>Line</th><th>ships</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} ships</output><button class="go" disabled={rows[3]===active} onclick={swap}>Move down</button>
<button onclick={()=>{active=0;values=[59, 12, 38, 50];rows=[0,1,2,3]}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}svg{background:var(--tint)}
  svg{max-height:44dvh}main{background:#17103d;--key:#7fe9e2;--on:#301932}svg{border-radius:50% 50% 12px 12px;background:#553aa1}table{background:#1c5773;border:8px solid #1c5773}aside{padding:30px;border-radius:110px}h1{font-family:Georgia;font-style:italic}
  article{grid-template-areas:"h" "a" "f"}aside{padding:0;grid-template-columns:1fr 1fr}output{grid-column:1/-1}main{background:#382747;--paper:#351434;--ink:#fff5d8;--key:#fed479;--on:#151327}figure{display:grid;gap:16px;align-items:center}svg{order:2;border-radius:0;background:#2d143a;max-height:26dvh}table{background:none;border:0}td:last-child{width:22%}i{height:44px;border-radius:0;background:repeating-linear-gradient(90deg,#fff6de 0 5px,transparent 5px 9px)}@media(min-width:900px){article{grid-template-columns:1fr 1fr;grid-template-areas:"h f" "a f"}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
