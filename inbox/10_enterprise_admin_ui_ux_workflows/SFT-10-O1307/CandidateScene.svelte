<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {scaleLinear} from 'd3-scale';
  const colors=["#854333", "#b04728", "#d6a865", "#913254", "#649357"];
  const names=["Clay", "Rust", "Sand", "Wine", "Leaf"];
  const records=[90, 47, 44, 40, 45];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let adjustment=$state(4);
  let summary=$derived(values[focus]-records[focus]+' net change');
</script>

<main>
  <article>
    <header><span>Pigment mixes</span><h1>Saffron</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Pigment mixes">
<rect width="600" height="480" fill="#f7ecd9"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <path d="M0 {61+i*89}Q217 {87+i*89-62*h} {50+511*h} {29+i*89}" stroke={ink} stroke-width={h*60+25}/><circle cx={74+511*h} cy={32+i*89} r="16" fill={ink}/></g>
{/each}
<g transform="translate(387 261) rotate(21)"><path d="M0 196V-84" stroke="#402934" stroke-width="39"/><path d="M-52 -86 0 -221 52 -86Z" fill="#933925"/><path d="M0 -88V18" stroke="#c4a579" stroke-width="67"/></g></svg><output>{names[focus]} · {values[focus]} kg</output><span>{summary}</span>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>kg</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table><label>Adjustment · {adjustment}<input type="range" min="-7" max="7" bind:value={adjustment}/></label>
<button class="go" disabled={adjustment===0} onclick={()=>{values[focus]=Math.min(100,Math.max(1,values[focus]+adjustment))}}>Apply change</button>
<button onclick={()=>{values=[...records];focus=0;adjustment=4}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#eee7d9;--ink:#242f2f;--key:#185a5a;--on:#fff6d6;--wash:#cf9966;--alt:#887663;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{padding:12px;border:3px double}output{margin:12px 0}tbody{background:var(--tint)}td{border-bottom:1px solid var(--line)}
  main{background:#b26938;--paper:#ffd5a0;--ink:#211819;--key:#673131;--on:#fff7d3}figure{background:#fceacc;transform:rotate(-3deg);padding:22px}aside{background:#f9ddba;padding:23px}svg{max-height:33dvh}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
