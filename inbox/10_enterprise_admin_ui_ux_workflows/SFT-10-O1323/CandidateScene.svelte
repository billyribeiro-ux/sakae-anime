<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {scaleLinear} from 'd3-scale';
  const colors=["#894b37", "#a15b3d", "#603e33"];
  const names=["Kiln", "Aisle", "Yard"];
  const records=[53, 69, 47];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let reserve=$derived(8-values.reduce((sum,v,i)=>sum+v-records[i],0));
  let summary=$derived(reserve+' extra available');
</script>

<main>
  <article>
    <header><span>Craft reserves</span><h1>Clay Lots</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Craft reserves">
<rect width="600" height="480" fill="#e3d4bb"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path transform="translate({104+i*192} 410) scale({.48+.55*h})" d="M-53 0Q-148 -129 -34 -239V-331H34V-239Q148 -129 53 0Z" fill={ink}/></g>
{/each}
</svg><table>
  <thead><tr><th>Label</th><th>pots</th><th>Extra</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>+{value-records[i]}</td></tr>
  {/each}</tbody></table>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} pots</output><span>{summary}</span><button disabled={values[focus]===records[focus]} onclick={()=>values[focus]--}>Release one</button>
<button class="go" disabled={reserve===0} onclick={()=>{if(reserve>0)values[focus]++}}>Assign one</button>
<button onclick={()=>{values=[...records];focus=0;}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.67fr minmax(318px,1fr)}}
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}article{gap:16px}aside{box-shadow:4px 4px 0 var(--key);padding:12px;border:1px solid}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}thead{display:table-header-group}tr{background:var(--tint);padding:4px}td:first-of-type{font-size:23px}svg{border-radius:22%;max-height:41dvh}td{border-radius:7px}
  thead{display:table-header-group}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
