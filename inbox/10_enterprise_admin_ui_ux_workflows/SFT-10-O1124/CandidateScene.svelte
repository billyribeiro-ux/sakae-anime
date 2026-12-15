<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const labels=["Stone", "Clay", "Jade", "Salt"];
  let active=$state(0);
  let values=$state([60, 85, 34, 38]);
  let v=$derived(values[active]);
  let rows=$state([0,1,2,3]);
  function swap(){const k=rows.indexOf(active);[rows[k],rows[k+1]]=[rows[k+1],rows[k]]}
</script>

<main>
  <article>
    <header><span>Quarry weights</span><h1>Mineral</h1></header>
    <figure>
<svg viewBox="0 0 600 249" fill="none" stroke-linecap="round" role="img" aria-label="Quarry weights preview">{#each Array(7) as _,i(i)}<g transform="translate({54+i*81} 141) rotate({i%2?-8:13})"><path d="M-36 72V-38L0 {-61-v*.5} 36 -44V72Z" fill={i%2?'#a56cdb':'#487c98'}/><path d="M0 72V{-61-v*.5}L36 -44V72" fill="#fff6"/></g>{/each}</svg>
<table><thead><tr><th>Line</th><th>kg</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} kg</output><button class="go" disabled={rows[3]===active} onclick={swap}>Move down</button>
<button onclick={()=>{active=0;values=[60, 85, 34, 38];rows=[0,1,2,3]}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}table{border-inline-start:5px solid var(--key)}i{background:repeating-linear-gradient(90deg,var(--key) 0 5px,transparent 5px 8px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
