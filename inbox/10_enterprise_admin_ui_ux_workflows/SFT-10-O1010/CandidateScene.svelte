<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const groups=["Lake", "Ridge", "Hill", "City", "Marsh"];
  const colors=['#df6e4c','#4da291','#ad77c8','#dbad43','#506cc1'];
  let saved=$state([23, 26, 38, 27, 16]);
  let slots=$state([23, 26, 38, 27, 16]);
  let total=$derived(slots.reduce((a,b)=>a+b,0));
  let dirty=$derived(slots.some((x,i)=>x!==saved[i]));

</script>

<main>
  <article>
    <header><small>◩　FIELDWORK</small><span>Expedition</span><h1>Trace Map</h1></header>
    <figure>
<svg viewBox="-300 -260 600 520" role="img" aria-label="Allocation preview" fill="none">{#each slots as v,i(i)}
 <circle r={208-i*37} stroke={colors[i]} stroke-width="30" stroke-dasharray="{2*Math.PI*(208-i*37)*v/45} 2000" transform="rotate(-90)"/><text font-size="21" y={-200+i*37} x="-38">{v}</text>
 {/each}</svg>
<output>{total} / 150 hours　·　{total>150?'Over limit':dirty?'Draft':'Saved'}</output>    </figure>
    <aside>
<div>{#each groups as g,i(i)}<label><b style:border-color={colors[i]}>{g}　{slots[i]}</b><input type="range" min="5" max="45" bind:value={slots[i]}/></label>{/each}</div>
<nav><button disabled={!dirty} onclick={()=>slots=saved.slice()}>Revert</button>
<button class="go" disabled={!dirty||total>150} onclick={()=>saved=slots.slice()}>Save</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;}
  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f f" "a a";grid-template-columns:1fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}@media(min-width:900px){aside{grid-auto-flow:column;align-items:center;justify-content:space-between}}header{border-left:8px solid var(--key);padding-left:18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}text{fill:currentColor;text-anchor:middle;font-family:monospace}b{border-left:9px solid;padding-left:8px}output{display:block;text-align:center;font:600 16px monospace}svg{max-height:54dvh}@media(min-width:900px){div{display:flex;gap:10px}input{max-width:124px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
