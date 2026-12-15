<script lang="ts">
  import '@fontsource-variable/syne';
  const groups=["XR", "Type", "CGI", "Film", "R+D"];
  const colors=['#df6e4c','#4da291','#ad77c8','#dbad43','#506cc1'];
  let saved=$state([32, 42, 24, 15, 9]);
  let slots=$state([32, 42, 24, 15, 9]);
  let total=$derived(slots.reduce((a,b)=>a+b,0));
  let dirty=$derived(slots.some((x,i)=>x!==saved[i]));

</script>

<main>
  <article>
    <header><small>◩　STAFFING</small><span>Capacity</span><h1>Lab Time</h1></header>
    <figure>
<svg viewBox="-300 -260 600 520" role="img" aria-label="Allocation preview" fill="none"><circle r="249" fill="#f7d6ff" stroke="#cc9be1" stroke-width="9"/><circle r="186" fill="#f5ecf7"/>{#each Array(30) as _,i(i)}<path transform="rotate({12*i})" d="M0 166V191" stroke="#9f62ae" stroke-width="4"/>{/each}{#each slots as v,i(i)}<path transform="rotate({72*i})" d="M0 0 -{v*3} {-v*3.7}Q0 {-v*5.9} {v*3} {-v*3.7}Z" fill={colors[i]}/>
 <text x={228*Math.sin(i*Math.PI*.4)} y={-225*Math.cos(i*Math.PI*.4)} font-size="24">{groups[i]}</text>{/each}
 <circle r="47" fill="#ecc7f4"/><text font-size="30" y="12">{total}</text></svg>
<output>{total} / 150 days　·　{total>150?'Over limit':dirty?'Draft':'Saved'}</output>    </figure>
    <aside>
<div>{#each groups as g,i(i)}<label><b style:border-color={colors[i]}>{g}　{slots[i]}</b><input type="range" min="5" max="45" bind:value={slots[i]}/></label>{/each}</div>
<nav><button disabled={!dirty} onclick={()=>slots=saved.slice()}>Revert</button>
<button class="go" disabled={!dirty||total>150} onclick={()=>saved=slots.slice()}>Save</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Syne Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "a f";grid-template-columns:minmax(326px,1fr) 1.8fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}button{border-radius:1.6em}header{border-bottom:3px double;padding-bottom:14px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}text{fill:currentColor;text-anchor:middle;font-family:monospace}b{border-left:9px solid;padding-left:8px}output{display:block;text-align:center;font:600 16px monospace}svg{max-height:54dvh}
  text{fill:#361741}main{--paper:#512195;--key:#fdebae;--on:#34184a}figure{padding:12px}aside{border-radius:44px 0;padding:2em}h1{font-size:clamp(42px,7vw,84px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
