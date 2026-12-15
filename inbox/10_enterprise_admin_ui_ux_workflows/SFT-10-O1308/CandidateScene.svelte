<script lang="ts">
  import '@fontsource-variable/inter';
  import {scaleLinear} from 'd3-scale';
  const colors=["#e82d21", "#2948c7", "#1f1d18", "#f38824", "#0837c3"];
  const names=["Aa", "Bb", "Cc", "Dd", "Ee"];
  const records=[82, 55, 75, 88, 80];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let adjustment=$state(4);
  let summary=$derived(values[focus]-records[focus]+' net change');
</script>

<main>
  <article>
    <header><span>Font licenses</span><h1>Type Cases</h1></header>
    <figure>
<table>
  <thead><tr><th>Label</th><th>keys</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value} keys</td><td>Base {records[i]}</td></tr>
  {/each}</tbody></table><svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Font licenses">
<rect width="600" height="480" fill="#ffb966"/>
<g transform="translate(290 261)">{#each Array(21) as _,j(j)}<path transform="rotate({j*17.143})" d="M0 0 -34 -376H48Z" fill="#fed668"/>{/each}</g>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <text x={8+i*118} y={i%2?406:198} font-family="Georgia" font-size={74+132*h} fill={ink} font-weight="900">{names[i][0]}</text></g>
{/each}
</svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} keys</output><span>{summary}</span><label>Adjustment · {adjustment}<input type="range" min="-7" max="7" bind:value={adjustment}/></label>
<button class="go" disabled={adjustment===0} onclick={()=>{values[focus]=Math.min(100,Math.max(1,values[focus]+adjustment))}}>Apply change</button>
<button onclick={()=>{values=[...records];focus=0;adjustment=4}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}aside{background:var(--tint);padding:15px}figure{border-radius:14px}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}thead{background:var(--ink);color:var(--paper)}table{border-spacing:0}th,td{border-bottom:1px solid var(--line)}svg{background:#f2f2ea;max-height:34dvh}aside{border-top:8px solid var(--key);padding-block:17px}
  main{background:#f8edd0;--paper:#18339e;--ink:#101a28;--key:#cf311d;--on:white}table{background:#f6c52e}thead{color:#f5eec8}button{color:white}table th button{background:#1934bd}aside{background:#fae9aa}svg{max-height:42dvh}
  table{display:block;background:none}thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}tbody{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}tbody tr{display:grid;text-align:center;flex:1;background:var(--tint)}tbody td{border:0;font-size:.9em;line-height:1.15}tbody th,tbody tr td{display:block}main{background:#fffdfa}tbody tr{background:#e2e5ed;border-radius:24px}tbody td{padding-inline:7px;font-size:13px;color:#21377b}table th button{font-family:Georgia;font-size:29px;min-width:70px;padding:6px;border-radius:0 0 30px 30px}table th button[aria-pressed=true]{background:#bf381c}article{border-block:12px double}figure{display:grid;gap:12px;padding:13px}aside{background:none}h1{font-size:clamp(47px,6vw,78px)}
  main{background:#2640b6;--ink:#fff6dc;--paper:#1932a3;--key:#fcdf36;--on:#181b30}aside{background:#152470}figure{padding:10px;background:#ffb966;transform:rotate(-2deg)}svg{background:#ffb966;max-height:45dvh}table th button{border:0;background:#171328}table th button[aria-pressed=true]{background:#cd2725;color:white}tbody tr{background:#ffedba}h1{font-weight:850;letter-spacing:-.067em}header{padding-inline:13px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
