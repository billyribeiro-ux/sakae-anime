<script lang="ts">
  import '@fontsource-variable/newsreader';
  const groups=["Media", "Logs", "Vault", "Data", "Cache"];
  const colors=['#df6e4c','#4da291','#ad77c8','#dbad43','#506cc1'];
  let saved=$state([19, 18, 28, 29, 12]);
  let slots=$state([19, 18, 28, 29, 12]);
  let total=$derived(slots.reduce((a,b)=>a+b,0));
  let dirty=$derived(slots.some((x,i)=>x!==saved[i]));

</script>

<main>
  <article>
    <header><small>◩　STORAGE</small><span>Quota</span><h1>Stack Plan</h1></header>
    <figure>
<svg viewBox="-300 -260 600 520" role="img" aria-label="Allocation preview" fill="none">{#each slots as value,i(i)}<g transform="translate(0 {166-i*81})"><path d="M{-value*5} 0V30L0 77 {value*5} 30V0Z" fill={colors[i]}/><path d="M{-value*5} 0 0 -41 {value*5} 0 0 41Z" fill={colors[i]} stroke="var(--paper)" stroke-width="4"/><text y="6" font-size="22" fill="#fff">{value}</text></g>{/each}</svg>
<output>{total} / 150 TB　·　{total>150?'Over limit':dirty?'Draft':'Saved'}</output>    </figure>
    <aside>
<div>{#each groups as g,i(i)}<label><b style:border-color={colors[i]}>{g}　{slots[i]}</b><input type="range" min="5" max="45" bind:value={slots[i]}/></label>{/each}</div>
<nav><button disabled={!dirty} onclick={()=>slots=saved.slice()}>Revert</button>
<button class="go" disabled={!dirty||total>150} onclick={()=>saved=slots.slice()}>Save</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:minmax(0,1.9fr) minmax(332px,1fr)}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}article{border-top:5px solid var(--key);padding-top:18px}button{border-radius:8px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}text{fill:currentColor;text-anchor:middle;font-family:monospace}b{border-left:9px solid;padding-left:8px}output{display:block;text-align:center;font:600 16px monospace}svg{max-height:54dvh}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
