<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const jobs=["P12", "P17", "P22", "P25"];
  let index=$state(0);
  const seed=[9, 3, 19, 4];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Column checks</span><h1>Bridge Log</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Column checks"><rect width="600" height="520" fill="#c69b67"/><circle cx="416" cy="155" r="132" fill="#fff1ba"/><path d="M0 264H600V520H0" fill="#174b67"/><path d="M-19 428Q189 29 346 406Q521 42 664 455" stroke="#752e28" stroke-width="88"/><path d="M0 178H600M0 454H600" stroke="#eccaa0" stroke-width="24"/><path d="M0 118H600" stroke="#eccaa0" stroke-width="94" stroke-dasharray="9 18"/></svg><output>{jobs[index]} · {current||"Done"} </output>
    </figure>
    <aside>
<section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section><label>To {jobs[(index+1)%4]} · {draft}<input type="range" min="1" max="4" bind:value={draft}/></label><button class="go" disabled={current<draft} onclick={()=>{values[(index+1)%4]+=draft;values[index]-=draft}}>Transfer</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}figure{border-radius:20px;background:var(--tint)}
  section{display:grid}section button{text-align:left;border-bottom:2px solid currentColor;border-radius:0}strong{float:right}figure{position:relative}output{position:absolute;bottom:0;right:0;color:var(--on);background:var(--key);padding:10px}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  main{background:#344640;--paper:#344640;--ink:#f6ebc8;--key:#e7af58;--on:#332014}section{display:grid;gap:11px;grid-template-columns:1fr 1fr}section button{border:1px solid;padding:1em}figure{border-radius:35% 35% 0 0}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
