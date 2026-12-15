<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {scaleLinear} from 'd3-scale';
  const groups=["Lead", "Bass", "Drums"];
  const values=[51, 74, 37, 27, 80, 72, 28, 55, 90, 48, 70, 38];
  const x=scaleLinear([0,11],[54,650]),y=scaleLinear([0,110],[362,16]);
  let channel=$state(0);
  let cursor=$state(7);
  let limit=$state(63);
  let data=$derived(values.map((v,i)=>Math.round(v+channel*8*Math.sin(i*1.54+channel))));

</script>

<main>
  <article>
    <header><small>◩　STUDIO</small><span>Mix review</span><h1>Cadence</h1></header>
    <figure>
<div><b>{groups[channel]}　/　{String(cursor+1).padStart(2,'0')}</b><strong>{data[cursor]} dB</strong></div>
 <svg viewBox="0 0 700 435" role="img" aria-label="Peak volume sampler" fill="none">

{#each [0,25,50,75,100] as k(k)}<path d="M54 {y(k)}H675" stroke="var(--line)"/><text x="21" y={y(k)+7}>{k}</text>{/each}
{#each data as v,i(i)}<path d="M{x(i)} {y(v)}V362" stroke={v>limit?'var(--alt)':'var(--key)'} stroke-width="34" stroke-dasharray="9 6" stroke-linecap="butt"/>{/each}
{#each data as v,i(i)}<text x={x(i)} y="403">{i+1}</text>{/each}
<path d="M44 {y(limit)}H680" stroke="var(--key)" stroke-dasharray="8 7" stroke-width="3"/>
<path d="M{x(cursor)} 21V366" stroke="currentColor" stroke-width="2"/><circle cx={x(cursor)} cy={y(data[cursor])} r="13" stroke="var(--paper)" stroke-width="4" fill="currentColor"/>
 </svg>
 <svg class="levels" viewBox="0 0 640 492" role="img" aria-label="Levels grid">{#each data as v,i(i)}
<g transform="translate({80+i%4*160} {80+Math.floor(i/4)*164})">
<circle r="68" fill={cursor===i?'#fa7369':'#ffdd76'}/><circle r="54" stroke={v>limit?'#eb3430':'#1d2a35'} stroke-width="14" fill="none" stroke-dasharray="{v*3.39} 500" transform="rotate(-90)"/><text y="13" style="font-size:38px;fill:#221d1c">{v}</text></g>{/each}</svg>
 <output>{data.filter(v=>v>limit).length} / 12 above limit</output>    </figure>
    <aside>
<nav>{#each groups as group,i(i)}<button aria-pressed={channel===i} onclick={()=>channel=i}>{group}</button>{/each}</nav>
<label>Sample　{cursor+1}<input type="range" max="11" bind:value={cursor}/></label>
<label>Limit　{limit} dB<input type="range" bind:value={limit}/></label>
<button class="go" onclick={()=>{channel=0;cursor=7;limit=63}}>Reset view</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "f f" "a a";grid-template-columns:1fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}@media(min-width:900px){aside{grid-auto-flow:column;align-items:center;justify-content:space-between}}header{border-left:8px solid var(--key);padding-left:18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}div{display:flex;align-items:baseline;justify-content:space-between;gap:10px}strong{font-size:clamp(31px,4vw,54px);letter-spacing:-.06em}text{font:19px monospace;fill:currentColor;text-anchor:middle}output{font:600 14px monospace}button{padding:.4em}svg{max-height:45dvh}
  
  @media(max-width:899px){article{grid-template-areas:"f" "h" "a"}figure{background:#a0274b;padding:.8em}aside{grid-template-columns:1fr 1fr;background:#16152f}label{min-width:0}nav,aside button.go{grid-column:1/-1}header{border:0;display:grid;grid-template-columns:1fr 1fr}h1{grid-column:1/-1;font-size:55px}}
  .levels{display:none}@media(max-width:899px){main{--paper:#ffcc43;--ink:#241c42;--key:#c6331e;--on:#fff7dc}figure{background:#fff6da;border-radius:18px}svg{display:none}.levels{display:block}aside{background:#ffecbc}article{gap:10px}h1{font-size:44px}aside button{border-radius:23px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
