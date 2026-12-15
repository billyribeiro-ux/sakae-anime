<script lang="ts">
  import '@fontsource-variable/fraunces';
  const labels=["Inlet", "Rocks", "Beach", "Pool"];
  let active=$state(0);
  let values=$state([41, 49, 24, 61]);
  let v=$derived(values[active]);
  let sorted=$state(false);
  let rows=$derived(sorted?[0,1,2,3].sort((a,b)=>values[b]-values[a]):[0,1,2,3]);
</script>

<main>
  <article>
    <header><span>Water samples</span><h1>Bay Tide</h1></header>
    <figure>
<svg viewBox="0 -180 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Water samples preview"><circle cx="298" cy="-43" r="105" fill="#ef5544"/><path d="M0 70 231 -113 333 36 430 -29 601 39V266H0" fill="#19433e"/>{#each Array(6) as _,i(i)}<path d="M0 {79+i*27}Q84 {i*27-v} 159 {79+i*27}T318 {79+i*27}T477 {79+i*27}T636 {79+i*27}" stroke={i%2?'#258a9f':'#3e5fc1'} stroke-width="17"/>{/each}</svg>
<table><thead><tr><th>Line</th><th>ppm</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} ppm</output><button class="go" aria-pressed={sorted} onclick={()=>sorted=!sorted}>{sorted?'Original order':'Sort high to low'}</button>
<button onclick={()=>{active=0;values=[41, 49, 24, 61];sorted=false}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}table{border-inline-start:5px solid var(--key)}i{background:repeating-linear-gradient(90deg,var(--key) 0 5px,transparent 5px 8px)}
  svg{max-height:44dvh}svg{background:#faa956;border-radius:60% 60% 8px 8px}article{box-shadow:none}table{background:#0a2336;border:10px solid #0a2336}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
