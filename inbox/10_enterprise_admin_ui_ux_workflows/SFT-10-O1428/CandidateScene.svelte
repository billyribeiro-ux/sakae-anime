<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {animate} from 'motion';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Red", "Tea", "Wood"];
  const colors=["#b0422c", "#3c5845", "#76523a"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[53, 57, 60];
  let saved=$state([0,0,0]);
  let clean:(()=>void)|undefined;
  function preview(i:number,button:HTMLButtonElement){
    active=i;clean?.();
    const node=button.closest('article')?.querySelector<SVGSVGElement>('figure svg');
    if(!node||prefersReducedMotion.current)return;
    const enter=animate(node,{scale:[.81,1.05,1]},{duration:.58});
    clean=()=>enter.cancel();
  }
  onDestroy(()=>clean?.());
  let merged=$derived((units+saved[active])*rates[active]);
  function add(){saved[active]+=units}
</script>

<main>
  <article>
    <header><span>Scent samples</span><h1>Mist Pack</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Scent samples" stroke-linecap="round"><rect width="600" height="520" fill="#ded5cb"/><circle cx="221" cy="223" r="173" fill="#f1e8ca"/><rect x="172" y="175" width="266" height="259" rx="35" fill={ink} stroke="#ece9dd" stroke-width="17"/><rect x="239" y="48" width="122" height="131" rx="15" fill="#352b23"/><path d="M201 284H412" stroke="#fff1db" stroke-width="89"/><circle cx="306" cy="287" r="33" fill={ink}/><g transform="translate(111 383) rotate(-22)">{#each Array(9) as _,j(j)}<ellipse transform="rotate({j*40})" cy="-62" rx="31" ry="72" fill="#b74f44"/>{/each}<circle r="38" fill="#f5ac4f"/></g></svg>
    </figure>
    <aside>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><output>After add · €{merged}</output><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · Existing €{saved[active]*rates[active]}</small>
<nav><button class="go"  onclick={add}>Add units</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}figure{border:1px solid;padding:13px;background:var(--tint)}section button{border-radius:5px;flex:1 0 29%}i{border-radius:3px 45px;width:38px;}aside{background:var(--paper);padding:21px}
  main{background:#697d70;--ink:#f8ebdc;--paper:#344d41;--key:#ffc685;--on:#112425}figure{border-radius:53% 53% 0 0;background:#ddd5ca;border:0}h1{font-style:italic}aside{padding:18px;border:1px solid #f8ebdc}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
