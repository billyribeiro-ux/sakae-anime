<script lang="ts">
  import '@fontsource-variable/archivo';
  import {scaleLinear} from 'd3-scale';
  const colors=["#f7c52e", "#1934c1", "#161527"];
  const names=["X", "Y", "Z"];
  const records=[62, 43, 41];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let reserve=$derived(8-values.reduce((sum,v,i)=>sum+v-records[i],0));
  let summary=$derived(reserve+' extra available');
</script>

<main>
  <article>
    <header><span>Outdoor inventory</span><h1>Poster Map</h1></header>
    <figure>
<table>
  <thead><tr><th>Label</th><th>ads</th><th>Extra</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value} ads</td><td>Extra +{value-records[i]}</td></tr>
  {/each}</tbody></table><svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Outdoor inventory">
<rect width="600" height="480" fill="#df3024"/>
<path d="M0 145H600M0 317H600" stroke="#efcf2d" stroke-width="121" stroke-dasharray="49 14"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M{28+i*189} 449  {54+i*189} 31H{196+i*189}L{174+i*189} 449Z" fill={ink}/><text x={56+i*189} y="293" fill="white" font-size={116*h+45} font-weight="900">{names[i]}</text></g>
{/each}
</svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} ads</output><span>{summary}</span><button disabled={values[focus]===records[focus]} onclick={()=>values[focus]--}>Release one</button>
<button class="go" disabled={reserve===0} onclick={()=>{if(reserve>0)values[focus]++}}>Assign one</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}thead{background:var(--ink);color:var(--paper)}table{border-spacing:0}th,td{border-bottom:1px solid var(--line)}svg{background:#df3024;max-height:34dvh}aside{border-top:8px solid var(--key);padding-block:17px}
  main{background:#101527;--paper:#101527;--ink:#f8e5b1;--key:#f14a29;--on:#201424}figure{display:flex;flex-direction:column}table{order:1}thead{background:#44212b;color:white}h1{font-style:italic}
  table{display:block;background:none}thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}tbody{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}tbody tr{display:grid;text-align:center;flex:1;background:var(--tint)}tbody td{border:0;font-size:.9em;line-height:1.15}tbody th,tbody tr td{display:block}main{background:#fbe7bf;--ink:#152239;--paper:#fbe7bf;--key:#2939a3;--on:#f4f1de}tbody tr{background:#243d90;color:#fff6e8;padding:12px 4px;min-width:79px}table th button{color:#182b51;font-size:33px;padding:0;border-radius:50%}table th button[aria-pressed=true]{background:#ffda33;color:#191522}figure{display:grid;gap:11px}figure svg{max-height:48dvh}aside{border-left:13px solid var(--ink);padding-left:15px}h1{font-family:Georgia}table{margin-bottom:0}
  @media(min-width:900px){main{background:#fa4e28;--ink:#231e23;--paper:#f7f2c9;--key:#161221;--on:#fdcd31}article{grid-template-columns:1.45fr 1fr;grid-template-areas:"f h" "f a";gap:24px}aside{background:#fac832;border-width:0;border-block:8px double #21131c;padding:22px}header{background:#241f22;color:#f7e0cb;padding:22px}figure{transform:rotate(-5deg);padding:19px;background:#f7f1d8;gap:0}figure svg{background:#df3024}h1{font-family:system-ui;font-weight:900}tbody tr{background:#231e23}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
