<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const groups=["North", "South", "Park", "Tent", "Dock"];
  const colors=['#df6e4c','#4da291','#ad77c8','#dbad43','#506cc1'];
  let saved=$state([27, 31, 9, 21, 23]);
  let slots=$state([27, 31, 9, 21, 23]);
  let total=$derived(slots.reduce((a,b)=>a+b,0));
  let dirty=$derived(slots.some((x,i)=>x!==saved[i]));

</script>

<main>
  <article>
    <header><small>◩　FESTIVAL</small><span>Crew calls</span><h1>Stage Ops</h1></header>
    <figure>
<svg viewBox="-300 -260 600 520" role="img" aria-label="Allocation preview" fill="none"><path d="M-280 -205Q0 -92 280 -205V-259H-280Z" fill="#ef703d"/><path d="M-300 -259 -196 -148 -300 34M300 -259 196 -148 300 34" fill="#b74023"/>
{#each slots as v,i(i)}
 <g transform="translate({i*113-226} 190)"><text y="42" font-size="26">{groups[i]}</text>
 {#each Array(v) as _,j(j)}<circle cx={j%3*28-27} cy={-27*Math.floor(j/3)} r="11" fill={colors[i]}/>{/each}</g>
 {/each}</svg>
<output>{total} / 150 crew　·　{total>150?'Over limit':dirty?'Draft':'Saved'}</output>    </figure>
    <aside>
<div>{#each groups as g,i(i)}<label><b style:border-color={colors[i]}>{g}　{slots[i]}</b><input type="range" min="5" max="45" bind:value={slots[i]}/></label>{/each}</div>
<nav><button disabled={!dirty} onclick={()=>slots=saved.slice()}>Revert</button>
<button class="go" disabled={!dirty||total>150} onclick={()=>saved=slots.slice()}>Save</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(307px,1fr) 1.7fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}header{display:grid;gap:12px}aside{align-self:start}header{align-self:end}aside{border-top:2px solid var(--key)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}text{fill:currentColor;text-anchor:middle;font-family:monospace}b{border-left:9px solid;padding-left:8px}output{display:block;text-align:center;font:600 16px monospace}svg{max-height:54dvh}
  @media(max-width:899px){article{grid-template-areas:"h" "a" "f"}aside div{display:grid;grid-template-columns:1fr 1fr;gap:3px 14px}label{min-width:0}aside{background:#e7c25d;color:#241521}aside button:not(.go){color:var(--ink)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
