<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const labels=["Rye", "Roll", "Bun", "Malt"];
  let active=$state(0);
  let values=$state([84, 15, 65, 72]);
  let v=$derived(values[active]);
  let rows=$derived([0,1,2,3]);
</script>

<main>
  <article>
    <header><span>Bread batches</span><h1>Rise</h1></header>
    <figure>
<svg viewBox="0 0 600 249" fill="none" stroke-linecap="round" role="img" aria-label="Bread batches preview">{#each Array(4) as _,i(i)}<g transform="translate({92+i*139} 117) rotate(-26)"><rect x="-59" y="-105" width="118" height="210" rx="56" fill={i===active?'#f8943f':'#b86431'}/>{#each Array(3) as _,j(j)}<path d="M-27 {-33+j*47} 22 {-67+j*47}" stroke="#ffeab0" stroke-width={6+v/10}/>{/each}</g>{/each}</svg>
<table><thead><tr><th>Line</th><th>trays</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} trays</output><label>Quantity　{v}<input type="range" min="1" max="100" bind:value={values[active]}/></label>
<button onclick={()=>{active=0;values=[84, 15, 65, 72];}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}figure{background:radial-gradient(var(--line) .7px,transparent .9px) 0 0/18px 18px}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{background:var(--tint)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
