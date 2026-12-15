<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {scaleLinear} from 'd3-scale';
  const colors=["#9f3816", "#394636", "#994e30"];
  const names=["East", "West", "Hall"];
  const records=[44, 68, 50];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let factor=$state(75);
  let summary=$derived(values[focus]-records[focus]+' vs recorded');
</script>

<main>
  <article>
    <header><span>Shade forecast</span><h1>Shoji Sun</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Shade forecast">
<rect width="600" height="480" fill="#ecdbbf"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <circle cx={116+i*184} cy={374-283*h} r={46+54*h} fill={ink}/><path d="M{39+i*184} 410h154" stroke="#3d392c" stroke-width="9"/></g>
{/each}
<path d="M0 40H600M0 460H600" stroke="#b38553" stroke-width="16"/><path d="M10 49V452M202 49V452M400 49V452M590 49V452" stroke="#966443" stroke-width="9"/><path d="M55 492Q121 349 284 490" fill="#465030"/><path d="M0 256Q108 168 319 266T623 293V315Q316 271 299 329T0 392Z" fill="#a17a3e" opacity=".47"/><path d="M38 413Q160 326 323 394T598 383" stroke="#ebcc9a" stroke-width="24" stroke-dasharray="16 14"/></svg>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>hrs</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table><output>{names[focus]} · {values[focus]} hrs</output><span>{summary}</span><label>Projection · {factor}%<input type="range" min="20" max="100" bind:value={factor}/></label>
<button class="go"  onclick={()=>{values[focus]=Math.round(records[focus]*factor/100)}}>Use scenario</button>
<button onclick={()=>{values=[...records];focus=0;factor=75}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{background:#ecdbbf;border-radius:22px}td{font-size:1.2em}th button{border-radius:19px}thead{color:var(--key)}
  main{background:#7f351c;--paper:#732b19;--ink:#fff4d0;--key:#fdba67;--on:#27191a}figure{background:#ecdbbf;border-radius:50% 50% 9px 9px}h1{font:italic clamp(61px,7vw,86px) Georgia,serif}header{background:transparent;color:var(--ink)}
  figure{border-radius:14px;transform:rotate(3deg)}svg{border-radius:49% 49% 0 0;background:#4c382c}h1{letter-spacing:.02em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
