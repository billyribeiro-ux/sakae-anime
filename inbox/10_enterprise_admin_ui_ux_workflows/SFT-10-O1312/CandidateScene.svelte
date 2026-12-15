<script lang="ts">
  import '@fontsource-variable/archivo';
  import {scaleLinear} from 'd3-scale';
  const colors=["#fffc42", "#fa6826", "#74f5cf"];
  const names=["Hall", "Pit", "Deck"];
  const records=[36, 74, 91];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let factor=$state(75);
  let summary=$derived(values[focus]-records[focus]+' vs recorded');
</script>

<main>
  <article>
    <header><span>Sound checks</span><h1>Tempo Desk</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Sound checks">
<rect width="600" height="480" fill="#2526bd"/>
<circle cx="298" cy="234" r="219" fill="#1d1a2e"/><circle cx="298" cy="234" r="161" stroke="#4146ac" stroke-width="28"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  {#each Array(19) as _,j(j)}<path d="M{27+j*30} {82+i*157-69*h*Math.cos(j)}v{138*h*Math.cos(j)}" stroke={ink} stroke-width="19"/>{/each}</g>
{/each}
</svg><table>
  <thead><tr><th>Label</th><th>dB</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table>
    </figure>
    <aside>
<output>{names[focus]} · {values[focus]} dB</output><span>{summary}</span><label>Projection · {factor}%<input type="range" min="20" max="100" bind:value={factor}/></label>
<button class="go"  onclick={()=>{values[focus]=Math.round(records[focus]*factor/100)}}>Use scenario</button>
<button onclick={()=>{values=[...records];focus=0;factor=75}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}header{border-top:6px solid var(--key);padding-top:12px}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{max-height:39dvh}td{text-align:right;font-family:monospace}tbody tr th{max-width:148px}th button{text-align:left}table{border-bottom:4px double}
  main{background:#e64027;--paper:#ffcd3f;--ink:#1a1822;--key:#19141e;--on:white}article{background:#fcb729;padding:28px}svg{max-height:46dvh;border-radius:8px}figure{border:3px solid;padding:7px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
