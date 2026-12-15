<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Probe", "Link", "Scan", "Land"];
  const colors=["#8c45b0", "#364ac1", "#b53c8a", "#efa933"];
  let order=$state([0,1,2,3]);
  let active=$state(2);
  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }
</script>

<main>
  <article>
    <header><span>Mission queue</span><h1>Orbit List</h1></header>
    <figure><svg class="hero" viewBox="0 0 600 220" aria-hidden="true"><g transform="translate(300 110)"><circle r="98" fill="#2d627e"/><path d="M-81 -49Q31 -25 91 -39M-88 25Q35 61 86 40" stroke="#c94443" stroke-width="19" fill="none"/><g transform="rotate(-18)"><path d="M-150 0H100" stroke="#fff2bb" stroke-width="44"/><path d="M96 -23 179 0 96 23Z" fill="#ce6249"/><path d="M-80 -19 -155 -46 -141 0 -155 46 -80 19Z" fill="#d0583e"/><path d="M-155 -16 -234 0 -155 16" fill="#ffb637"/></g></g></svg>
<section>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} aria-pressed={active===k} onclick={()=>active=k}>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}><circle r="31"/><ellipse rx="47" ry="14" transform="rotate(-25)" fill="none" stroke="currentColor" stroke-width="4"/></svg>
<b>0{i+1}　{labels[k]}</b></button>{/each}</section>
    </figure>
    <aside>
<span>Move {labels[active]}</span>
<nav><button onclick={()=>send(active,false)}>First</button><button onclick={()=>send(active,true)}>Last</button></nav>
<button class="go" onclick={()=>order.sort((a,b)=>labels[a].localeCompare(labels[b]))}>Alphabetize</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e2e6df;--ink:#172535;--key:#14479a;--on:#eff8ff;--wash:#92a2a8;--alt:#e4591c;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:1.65}section button{grid-template-columns:1fr 2fr}svg{max-height:96px}b{justify-self:start}
  svg.hero{height:auto;width:100%;display:block;max-height:30dvh}main{--paper:#0d1d37;--ink:#f3edcd;--key:#f2c745;--on:#172037}section button{background:transparent}section svg{max-height:66px}section button[aria-pressed=true]{background:#275069;color:#fcebb0}
  main{background:#16384c;--paper:#16384c;--ink:#faf2df;--key:#eb8b51;--on:#13223b}svg.hero{height:auto;max-height:33dvh;width:100%}section button{border:1px dashed #fbcb82}
  main{background:#ecb051;--ink:#181a2d;--paper:#fff0bc;--key:#182a52;--on:#fff1c0}section{display:grid;grid-template-columns:1fr 1fr;gap:5px}section button{background:var(--paper);grid-template-columns:1fr;min-height:135px;border:0;border-radius:8px}section button b{justify-self:center}figure{background:#1d1531;border-radius:7px;padding:10px}h1{font-size:clamp(58px,6.7vw,94px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
