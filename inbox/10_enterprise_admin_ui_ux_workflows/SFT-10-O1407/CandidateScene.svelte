<script lang="ts">
  import '@fontsource-variable/archivo';
  import {animate} from 'animejs';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Lime", "Berry", "Gold"];
  const colors=["#8ba923", "#c22d43", "#f07a2e"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[11, 15, 18];
  let saved=$state([0,0,0]);
  let clean:(()=>void)|undefined;
  function preview(i:number,button:HTMLButtonElement){
    active=i;clean?.();
    const node=button.closest('article')?.querySelector<SVGSVGElement>('figure svg');
    if(!node||prefersReducedMotion.current)return;
    const enter=animate(node,{scale:[.8,1],duration:640,ease:'outBack'});
    clean=()=>enter.revert();
  }
  onDestroy(()=>clean?.());
  let total=$derived(saved.reduce((sum,q,i)=>sum+q*rates[i],0));
  function add(){saved[active]+=units}
</script>

<main>
  <article>
    <header><span>Cold press</span><h1>Juice Stand</h1></header>
    <figure>
<output>Basket · €{total}</output><svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Cold press" stroke-linecap="round"><rect width="600" height="520" fill="#fcd928"/><path d="M0 347H600V520H0" fill="#f14f24"/>
<g transform="rotate({-17+active*18} 310 297)">
<rect x="184" y="94" width="228" height="344" rx="52" fill={ink} stroke="#fffbd8" stroke-width="14"/>
<rect x="235" y="41" width="129" height="73" rx="9" fill="#252826"/>
<ellipse cx="300" cy="263" rx="89" ry="99" fill="#fffade"/>
<text x="301" y="280" font-size="51" text-anchor="middle" fill="#181425" font-weight="900">POP</text>
<path d="M210 143V253" stroke="#fff7" stroke-width="18"/></g></svg>
    </figure>
    <aside>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {saved[active]} in basket</small>
<nav><button class="go"  onclick={add}>Add batch</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.67fr minmax(318px,1fr)}}
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}header{text-align:center}figure{background:radial-gradient(ellipse closest-side,var(--tint) 79%,transparent 80%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}output{border-block:2px solid var(--ink);padding:12px 0;margin-bottom:18px}section{display:grid;gap:4px}section button{display:flex;align-items:center;gap:12px;border-radius:2px}i{margin:0;width:38px;height:21px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
