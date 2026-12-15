<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {scaleLinear} from 'd3-scale';
  const colors=["#87d3ff", "#5aeeae", "#ee7a48", "#edcc6b", "#a092f4"];
  const names=["RX", "TX", "V1", "H4", "C6"];
  const records=[64, 33, 41, 71, 45];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let adjustment=$state(4);
  let summary=$derived(values[focus]-records[focus]+' net change');
</script>

<main>
  <article>
    <header><span>Telemetry buffers</span><h1>Launch Pad</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Telemetry buffers">
<rect width="600" height="480" fill="#0b2232"/>
<path d="M-100 350 574 0 600 87 -40 451" fill="#614277"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <circle transform="rotate(-120 300 240)" cx="300" cy="240" r={64+i*36} stroke={ink} stroke-width="24" stroke-dasharray="{(64+i*36)*h*6.28} 2000"/></g>
{/each}
<path d="M281 256 302 171 327 263 298 249Z" fill="#fffbde"/></svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} MB</output><span>{summary}</span><table>
  <thead><tr><th>Label</th><th>MB</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table><label>Adjustment · {adjustment}<input type="range" min="-7" max="7" bind:value={adjustment}/></label>
<button class="go" disabled={adjustment===0} onclick={()=>{values[focus]=Math.min(100,Math.max(1,values[focus]+adjustment))}}>Apply change</button>
<button onclick={()=>{values=[...records];focus=0;adjustment=4}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e2e6df;--ink:#172535;--key:#14479a;--on:#eff8ff;--wash:#92a2a8;--alt:#e4591c;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{border-radius:49% 49% 5px 5px}td{border:1px solid var(--line)}aside{background:var(--tint);padding:1em}table{border-spacing:3px}
  main{background:#4d3066;--paper:#30213b;--ink:#fcf0de;--key:#f49b5d;--on:#20102d}figure{border-radius:50%;background:#362443}svg{border-radius:50%}aside{background:#35223a;padding:22px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
