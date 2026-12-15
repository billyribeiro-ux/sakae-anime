<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const labels=["Elm", "Cedar", "Farm", "Ridge"];
  let active=$state(0);
  let values=$state([84, 21, 73, 44]);
  let v=$derived(values[active]);
  let rows=$derived([0,1,2,3]);
</script>

<main>
  <article>
    <header><span>Wind farm</span><h1>Air Hours</h1></header>
    <figure>
<svg viewBox="0 0 600 249" fill="none" stroke-linecap="round" role="img" aria-label="Wind farm preview">{#each [109,300,492] as x,i(i)}<path d="M{x} 108V237" stroke="currentColor" stroke-width="7"/>{#each Array(3) as _,j(j)}<path d="M-8 0 0 -97 9 0Z" transform="translate({x} 108) rotate({i*39+j*120+v})" fill="#78adbc"/>{/each}{/each}</svg>
<table><thead><tr><th>Line</th><th>hours</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} hours</output><label>Quantity　{v}<input type="range" min="1" max="100" bind:value={values[active]}/></label>
<button onclick={()=>{active=0;values=[84, 21, 73, 44];}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}figure{border-radius:20px;background:var(--tint)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}table{background:var(--paper)}thead{background:var(--ink);color:var(--paper)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
