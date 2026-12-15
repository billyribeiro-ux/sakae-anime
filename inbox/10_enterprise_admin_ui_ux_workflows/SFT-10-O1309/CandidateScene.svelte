<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {scaleLinear} from 'd3-scale';
  const colors=["#d6a256", "#bd8451", "#ffe2be", "#a6b897", "#e5ac4b"];
  const names=["A", "B", "C", "D", "E"];
  const records=[55, 51, 79, 88, 32];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let adjustment=$state(4);
  let summary=$derived(values[focus]-records[focus]+' net change');
</script>

<main>
  <article>
    <header><span>Room allocation</span><h1>Loft Plan</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Room allocation">
<rect width="600" height="480" fill="#524635"/>
<path d="M0 276 375 0 600 217V520H0" fill="#ab7046"/><circle cx="121" cy="121" r="88" fill="#f7cd82"/><path d="M0 287 585 134M2 370 552 248" stroke="#342c20" stroke-width="7" stroke-dasharray="13 24"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <g transform="translate({37+i*104} {370-39*i})"><path d="M0 0v{-278*h}l54 -22 50 22V0L51 22Z" fill={ink}/><path d="M51 22V{-278*h+19}l53 -19V0Z" fill="#210d0755"/></g></g>
{/each}
</svg><table>
  <thead><tr><th>Label</th><th>m²</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} m²</output><span>{summary}</span><label>Adjustment · {adjustment}<input type="range" min="-7" max="7" bind:value={adjustment}/></label>
<button class="go" disabled={adjustment===0} onclick={()=>{values[focus]=Math.min(100,Math.max(1,values[focus]+adjustment))}}>Apply change</button>
<button onclick={()=>{values=[...records];focus=0;adjustment=4}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}thead{display:table-header-group}tr{background:var(--tint);padding:4px}td:first-of-type{font-size:23px}svg{border-radius:22%;max-height:41dvh}td{border-radius:7px}
  thead{display:table-header-group}
  main{background:#263b34;--ink:#eee1b9;--paper:#21312b;--key:#f5bc74;--on:#1d2d2a}figure{background:#1d2d2a;padding:17px}table tr{background:#583929}svg{border-radius:0;max-height:42dvh}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
