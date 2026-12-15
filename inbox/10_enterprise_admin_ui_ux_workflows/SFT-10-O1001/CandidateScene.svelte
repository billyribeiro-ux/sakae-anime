<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {scaleLinear} from 'd3-scale';
  import {lineRadial,curveCardinalClosed} from 'd3-shape';
  const groups=["Delta", "Canal", "Basin"];
  const values=[40, 46, 29, 19, 64, 35, 65, 76, 91, 39, 48, 51];
  const x=scaleLinear([0,11],[0,Math.PI*11/6]),y=scaleLinear([0,110],[50,177]);
  let channel=$state(0);
  let cursor=$state(7);
  let limit=$state(63);
  let data=$derived(values.map((v,i)=>Math.round(v+channel*8*Math.sin(i*1.54+channel))));
  let linePath=$derived(lineRadial<number>().angle((_,i)=>x(i)).radius(v=>y(v)).curve(curveCardinalClosed)(data)??'');
</script>

<main>
  <article>
    <header><small>◩　NETWORK</small><span>12 hour window</span><h1>Pulse</h1></header>
    <figure>
<div><b>{groups[channel]}　/　{String(cursor+1).padStart(2,'0')}</b><strong>{data[cursor]} ms</strong></div>
 <svg viewBox="0 0 700 435" role="img" aria-label="Latency crossing monitor" fill="none">
<defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="var(--key)" stop-opacity=".6"/><stop offset="1" stop-color="var(--key)" stop-opacity=".04"/></linearGradient></defs>
<g transform="translate(350 211)">
{#each [0,25,50,75,100] as k(k)}<circle r={y(k)} stroke="var(--line)" stroke-width="2"/>{/each}
{#each data as v,i(i)}<g transform="rotate({i*30})"><path d="M0 -45V-186" stroke="var(--line)" stroke-width="3"/><circle r="7" cy={-y(v)} fill="#f6bb3f"/></g><text x={199*Math.sin(x(i))} y={7-199*Math.cos(x(i))}>{i+1}</text>{/each}
<path d={linePath} stroke="var(--key)" stroke-width="4" fill="url(#fill)"/>
<circle r={y(limit)} stroke="#ff9054" stroke-width="3" stroke-dasharray="8 6"/>
<path d="M0 0 0 -185" transform="rotate({30*cursor})" stroke="white" stroke-width="3"/>
<circle r="13" fill="white" cx={Math.sin(x(cursor))*y(data[cursor])} cy={-Math.cos(x(cursor))*y(data[cursor])}/>
</g></svg>
 <output>{data.filter(v=>v>limit).length} / 12 above limit</output>    </figure>
    <aside>
<nav>{#each groups as group,i(i)}<button aria-pressed={channel===i} onclick={()=>channel=i}>{group}</button>{/each}</nav>
<label>Sample　{cursor+1}<input type="range" max="11" bind:value={cursor}/></label>
<label>Limit　{limit} ms<input type="range" bind:value={limit}/></label>
<button class="go" onclick={()=>{channel=0;cursor=7;limit=63}}>Reset view</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:minmax(0,1.9fr) minmax(332px,1fr)}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}article{border-top:5px solid var(--key);padding-top:18px}button{border-radius:8px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}div{display:flex;align-items:baseline;justify-content:space-between;gap:10px}strong{font-size:clamp(31px,4vw,54px);letter-spacing:-.06em}text{font:19px monospace;fill:currentColor;text-anchor:middle}output{font:600 14px monospace}button{padding:.4em}svg{max-height:45dvh}
  figure{background:#141e40;padding:18px;border-radius:24px}svg{max-height:58dvh}
  @media(max-width:899px){article{grid-template-areas:"h" "a" "f"}aside{grid-template-columns:1fr 1fr;background:#f6c953;color:#05172a}nav,.go{grid-column:1/-1}label{min-width:0}aside button:not([aria-pressed=true]):not(.go){color:white}input{accent-color:#0a285f}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
