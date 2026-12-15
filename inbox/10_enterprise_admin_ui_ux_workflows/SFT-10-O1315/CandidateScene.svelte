<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {scaleLinear} from 'd3-scale';
  const colors=["#aeb6f6", "#6b94b5", "#d69bb9"];
  const names=["North", "South", "Roof"];
  const records=[41, 90, 43];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let factor=$state(75);
  let summary=$derived(values[focus]-records[focus]+' vs recorded');
</script>

<main>
  <article>
    <header><span>Glazing forecast</span><h1>Glass Cast</h1></header>
    <figure>
<table>
  <thead><tr><th>Label</th><th>m²</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table><svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Glazing forecast">
<rect width="600" height="480" fill="#1d203a"/>
<circle cx="361" cy="171" r="153" fill="#eb8e67"/><path d="M0 376 179 179 211 260 268 198 600 409V520H0" fill="#334270"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M{59+i*157} 404V{403-360*h}l137 -27V374Z" fill={ink} stroke="#d3e5ec" stroke-width="6"/><path d="M{78+i*157} 367l69 {-257*h}" stroke="white" stroke-width="5"/></g>
{/each}
</svg>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} m²</output><span>{summary}</span><label>Projection · {factor}%<input type="range" min="20" max="100" bind:value={factor}/></label>
<button class="go"  onclick={()=>{values[focus]=Math.round(records[focus]*factor/100)}}>Use scenario</button>
<button onclick={()=>{values=[...records];focus=0;factor=75}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}thead{background:var(--ink);color:var(--paper)}table{border-spacing:0}th,td{border-bottom:1px solid var(--line)}svg{background:#1d203a;max-height:34dvh}aside{border-top:8px solid var(--key);padding-block:17px}
  main{background:#c5d3e5;--ink:#17203a;--paper:#c5d3e5;--key:#362c68;--on:#fbf6e6}figure{padding:13px;border:1px solid #17203a}thead{background:#3660aa;color:white}svg{max-height:42dvh;background:#1d203a}header{background:transparent;color:var(--ink)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
