<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {line as trace,curveCardinal} from 'd3-shape';
  const pens=["#d85b29", "#b52946", "#f9a369"];
  const line=trace().curve(curveCardinal);
  let pass=$state(0);
  let q=$state(50);
  let layer=$state(0);
  let samples=$derived(Array.from({length:9},(_,j)=>
    Array.from({length:29},(_,i)=>.5+.49*Math.sin(i*8.93+j*7.26+pass*8))));
  function points(j:number):[number,number][]{
    return samples[j].map((raw,i)=>{
      const a=i*Math.PI*2/29;
      return [34+i*19,266+(q*1.4+raw*77)*Math.cos(a*2+j*.32)];
    });
  }
</script>

<main>
  <article>
    <header><span>Shutter capture</span><h1>Optogram</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Optogram" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each samples as _,j(j)}
  {const ink = $derived(pens[(j+pass)%3])}
  <g class={{muted:layer===1?j>=samples.length/2:layer===2?j<samples.length/2:false}}>
  <path d={line(points(j))} stroke={ink} stroke-width="8"/>{#each points(j) as p,i(i)}<circle cx={p[0]} cy={p[1]} r={i%3?2:9} fill={ink}/>{/each}
  </g>
{/each}
      </svg>
    </figure>
    <aside>
<span>Study {pass+1} · 9 traces</span>
<nav>{#each ["All","First","Last"] as key,i(i)}<button aria-pressed={layer===i} onclick={()=>layer=i}>{key}</button>{/each}</nav>
<label>Depth · {q}<input type="range" min="11" max="97" bind:value={q}/></label>
<button class="go" onclick={()=>pass++}>Resample</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}g{transition:opacity .42s ease,transform .47s cubic-bezier(.24,.73,.23,1);transform-origin:center}g.muted{opacity:.06;transform:scaleX(.2)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
