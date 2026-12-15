<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {scaleLinear} from 'd3-scale';
  const colors=["#eb552d", "#ffce65", "#ff9757"];
  const names=["Floor", "Box", "Wing"];
  const records=[31, 82, 65];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let reserve=$derived(8-values.reduce((sum,v,i)=>sum+v-records[i],0));
  let summary=$derived(reserve+' extra available');
</script>

<main>
  <article>
    <header><span>Auditorium seats</span><h1>Crowd</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Auditorium seats">
<rect width="600" height="480" fill="#41222e"/>
<path d="M0 0H600L453 179 0 298Z" fill="#792739"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  {#each Array(9) as _,j(j)}<rect x={36+j*61} y={52+i*146} width="47" height="73" rx="16" fill={ink} opacity={j>=h*9?.12:1}/>{/each}</g>
{/each}
<path d="M0 12Q150 174 316 8Q500 191 600 8" stroke="#bf2936" stroke-width="82"/><path d="M0 13Q150 178 316 8Q500 197 600 8" fill="none" stroke="#f9c933" stroke-width="21" stroke-dasharray="1 41"/></svg><output>{names[focus]} · {values[focus]} seats</output><span>{summary}</span>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>seats</th><th>Extra</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value} seats</td><td>Extra +{value-records[i]}</td></tr>
  {/each}</tbody></table><button disabled={values[focus]===records[focus]} onclick={()=>values[focus]--}>Release one</button>
<button class="go" disabled={reserve===0} onclick={()=>{if(reserve>0)values[focus]++}}>Assign one</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}h1{letter-spacing:-.055em}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}figure{padding:12px;border:3px double}output{margin:12px 0}tbody{background:var(--tint)}td{border-bottom:1px solid var(--line)}
  main{background:#3d2154;--ink:#fbe8ef;--paper:#3d2154;--key:#f5c36f;--on:#181624}figure{border:0}svg{border-radius:0 0 34% 34%}article{border-top:11px dotted var(--key)}
  table{display:block;background:none}thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}tbody{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}tbody tr{display:grid;text-align:center;flex:1;background:var(--tint)}tbody td{border:0;font-size:.9em;line-height:1.15}tbody th,tbody tr td{display:block}main{background:#87433e;--paper:#8f3436;--ink:#f9edbe;--key:#fed866;--on:#3e1921}tbody tr{border-radius:60% 60% 0 0;padding-top:13px;border-bottom:6px dashed;min-width:82px}table th button{padding:.45em .23em;border-radius:45%;font-size:15px}figure{background:#4b1821;padding:14px;text-align:center;border-radius:32px}figure svg{border-radius:24px}aside{display:flex;justify-content:space-evenly;flex-wrap:wrap}aside button{flex:1}aside table{flex:0 0 100%}h1{font:italic clamp(63px,8vw,112px) Georgia,serif}article{border-block:0}
  @media(min-width:900px){figure svg{max-height:39dvh}h1{font-size:clamp(62px,7vw,88px)}figure{padding:24px}}
  main{background:#231c28;--paper:#37212d;--ink:#fff6df;--key:#eab955;--on:#29191c}figure{background:repeating-linear-gradient(90deg,#2a121b 0 41px,#5f222d 41px 51px);border:7px double #ddae71}header{border-top:13px dotted #eac06f}figure svg{border:8px solid #c18f64;border-radius:22px}aside{align-self:center;box-shadow:0 0 0 6px #a3694c;background:#312028}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
