<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {animate} from 'motion';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Reed", "Pine", "Coal"];
  const colors=["#bd4526", "#275542", "#33302b"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[13, 17, 20];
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
  let total=$derived(saved.reduce((sum,q,i)=>sum+q*rates[i],0));
  function add(){saved[active]+=units}
</script>

<main>
  <article>
    <header><span>Journals</span><h1>Koi Paper</h1></header>
    <figure>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Journals" stroke-linecap="round"><rect width="600" height="520" fill="#d9d7c2"/><circle cx="381" cy="207" r="167" fill="#f6eacc"/>
<g transform="rotate({active*15-18} 297 224)"><rect x="149" y="60" width="321" height="421" fill="#b19b73"/>
<rect x="142" y="40" width="320" height="420" fill={ink}/><path d="M169 54V441" stroke="#fff5" stroke-width="5" stroke-dasharray="8 16"/>
<path d="M218 261Q368 241 399 149Q409 321 282 307L212 394 233 309 198 282Z" fill="#fff2dd"/>
<circle cx="378" cy="209" r="7" fill="#161714"/></g></svg>
    </figure>
    <aside>
<output>Basket · €{total}</output><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {saved[active]} in basket</small>
<nav><button class="go"  onclick={add}>Add batch</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}section{background:var(--tint);padding:9px}section button{font-weight:bold}figure{border-bottom:9px double var(--ink)}svg{max-height:49dvh}i{width:60%;height:13px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
