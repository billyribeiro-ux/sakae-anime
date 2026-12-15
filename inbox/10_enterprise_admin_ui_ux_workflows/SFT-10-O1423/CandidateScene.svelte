<script lang="ts">
  import '@fontsource-variable/inter';
  import {animate} from 'animejs';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Mono", "Vermilion", "Indigo"];
  const colors=["#191922", "#dc3722", "#183cb1"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[43, 47, 50];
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
  let reserve=$derived(12-saved.reduce((a,b)=>a+b,0));
  function add(){if(units<=reserve)saved[active]+=units}
</script>

<main>
  <article>
    <header><span>Zine bundles</span><h1>Spin Print</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Zine bundles" stroke-linecap="round"><rect width="600" height="520" fill="#fbe031"/><g transform="rotate(13 288 260)">
{#each Array(7) as _,j(j)}<rect x={184-j*9} y={37+j*9} width="309" height="344" fill={j===6?ink:"#fff7da"} stroke="#15151f" stroke-width="5"/>{/each}
<text x="142" y="305" font-size="173" font-weight="900" fill="#fdf4e1">SP</text><path d="M174 373H396" stroke="#ffbc42" stroke-width="33" stroke-dasharray="3 9"/></g></svg><section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section>
    </figure>
    <aside>
<output>{reserve} of 12 free</output><span>€{rates[active]} per unit · €{units*rates[active]}</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {saved[active]} allocated</small>
<nav><button class="go" disabled={units>reserve} onclick={add}>Allocate</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}section{padding:10px}section button{border-radius:28px}i{border-radius:50%;display:inline-block;vertical-align:middle;margin:0 6px 0 0}svg{border-radius:7%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
