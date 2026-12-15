<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {scaleLinear} from 'd3-scale';
  import {line,curveMonotoneX} from 'd3-shape';
  const groups=["Alder", "Moss", "Ridge"];
  const values=[18, 26, 58, 39, 77, 69, 70, 37, 44, 34, 60, 52];
  const x=scaleLinear([0,11],[54,650]),y=scaleLinear([0,110],[362,16]);
  let channel=$state(0);
  let cursor=$state(7);
  let limit=$state(63);
  let data=$derived(values.map((v,i)=>Math.round(v+channel*8*Math.sin(i*1.54+channel))));
  let linePath=$derived(line<number>().x((_,i)=>x(i)).y(v=>y(v)).curve(curveMonotoneX)(data)??'');
</script>

<main>
  <article>
    <header><small>◩　RESERVOIRS</small><span>Supply review</span><h1>Watershed</h1></header>
    <figure>
<div><b>{groups[channel]}　/　{String(cursor+1).padStart(2,'0')}</b><strong>{data[cursor]} ML</strong></div>
 <svg viewBox="0 0 700 435" role="img" aria-label="Upper reservoir threshold audit" fill="none">

<path d="M54 11H665V362H54Z" fill="#704936"/><circle cx="491" cy="116" r="81" fill="#f7bf6d"/><path d="M54 149 144 53 235 119 318 63 499 183 665 81V362H54Z" fill="#b76a4a"/><path d="M54 93 260 170 358 99 550 215 665 161V362H54Z" fill="#422c20"/>{#each [0,25,50,75,100] as k(k)}<path d="M54 {y(k)}H675" stroke="var(--line)"/><text x="21" y={y(k)+7}>{k}</text>{/each}
<path d={linePath+' L650 362H54Z'} fill="var(--wash)"/><path d={linePath} stroke="var(--key)" stroke-width="5"/>
 {#each data as v,i(i)}<path d="M{x(i)} {y(v)+8}V362" stroke="#fff5" stroke-dasharray="3 11" stroke-width="5"/>{/each}
{#each data as v,i(i)}<text x={x(i)} y="403">{i+1}</text>{/each}
<path d="M44 {y(limit)}H680" stroke="var(--key)" stroke-dasharray="8 7" stroke-width="3"/>
<path d="M{x(cursor)} 21V366" stroke="currentColor" stroke-width="2"/><circle cx={x(cursor)} cy={y(data[cursor])} r="13" stroke="var(--paper)" stroke-width="4" fill="currentColor"/>
 </svg>
 <output>{data.filter(v=>v>limit).length} / 12 above limit</output>    </figure>
    <aside>
<nav>{#each groups as group,i(i)}<button aria-pressed={channel===i} onclick={()=>channel=i}>{group}</button>{/each}</nav>
<label>Sample　{cursor+1}<input type="range" max="11" bind:value={cursor}/></label>
<label>Limit　{limit} ML<input type="range" bind:value={limit}/></label>
<button class="go" onclick={()=>{channel=0;cursor=7;limit=63}}>Reset view</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;}
  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(307px,1fr) 1.7fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}header{display:grid;gap:12px}aside{align-self:start}header{align-self:end}aside{border-top:2px solid var(--key)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}div{display:flex;align-items:baseline;justify-content:space-between;gap:10px}strong{font-size:clamp(31px,4vw,54px);letter-spacing:-.06em}text{font:19px monospace;fill:currentColor;text-anchor:middle}output{font:600 14px monospace}button{padding:.4em}svg{max-height:45dvh}
  figure{padding:12px;background:#291f16}header{font-style:italic}h1{font-size:clamp(42px,4vw,64px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
