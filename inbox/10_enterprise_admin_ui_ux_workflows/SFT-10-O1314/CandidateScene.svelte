<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {scaleLinear} from 'd3-scale';
  const colors=["#8eca75", "#b5ba57", "#efc275"];
  const names=["Glen", "Mesa", "Bay"];
  const records=[52, 33, 62];
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);
  let factor=$state(75);
  let summary=$derived(values[focus]-records[focus]+' vs recorded');
</script>

<main>
  <article>
    <header><span>Harvest forecast</span><h1>Olive Pool</h1></header>
    <figure>
<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Harvest forecast">
<rect width="600" height="480" fill="#204538"/>
<path d="M313 501Q223 355 337 19M271 251 110 133M281 409Q366 285 501 302" stroke="#bea46a" stroke-width="14"/>{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  <ellipse transform="rotate({i*120} 300 240)" cx="300" cy={167-66*h} rx={95*h} ry={46+67*h} fill={ink}/></g>
{/each}
<path d="M333 101Q446 -6 491 146Q376 192 333 101M91 300Q160 243 239 378Q100 417 91 300" fill="#69a866"/></svg><output>{names[focus]} · {values[focus]} kg</output><span>{summary}</span>
    </figure>
    <aside>
<table>
  <thead><tr><th>Label</th><th>kg</th><th>Base</th></tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td><td>{records[i]}</td></tr>
  {/each}</tbody></table><label>Projection · {factor}%<input type="range" min="20" max="100" bind:value={factor}/></label>
<button class="go"  onclick={()=>{values[focus]=Math.round(records[focus]*factor/100)}}>Use scenario</button>
<button onclick={()=>{values=[...records];focus=0;factor=75}}>Restore original</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{padding:12px;border:3px double}output{margin:12px 0}tbody{background:var(--tint)}td{border-bottom:1px solid var(--line)}
  main{background:#d4ddaa;--paper:#f5f0c8;--ink:#153b2d;--key:#1f5637;--on:white}article{grid-template-areas:"h" "f" "a"}aside{padding:15px;background:#f5f0c8}figure{border:0}svg{border-radius:49% 49% 8px 8px}@media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
