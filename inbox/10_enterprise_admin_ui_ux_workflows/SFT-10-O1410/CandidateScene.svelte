<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {animate} from 'motion';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Glow", "Ultraviolet", "Warm"];
  const colors=["#f378be", "#7565fa", "#f4bc63"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[17, 21, 24];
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
    <header><span>Record orders</span><h1>Laser Disc</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Record orders" stroke-linecap="round"><rect width="600" height="520" fill="#ee5e55"/><path d="M55 39V477M552 151V477" stroke="#411743" stroke-width="49" stroke-linecap="butt" stroke-dasharray="8 14"/><circle cx="304" cy="256" r="230" fill="#291f40"/><circle cx="304" cy="256" r="220" fill={ink}/>
{#each Array(9) as _,i(i)}<circle cx="304" cy="256" r={118+i*11} stroke="#34154e" stroke-width="3"/>{/each}
<circle cx="304" cy="256" r="93" fill="#1e173c"/><circle cx="304" cy="256" r="24" fill="#fff4da"/>
<path d="M249 70 290 135 426 84 393 56" fill="white" opacity=".7"/><path d="M548 103 443 103 373 216" stroke="#eee8ce" stroke-width="23"/><rect x="496" y="46" width="74" height="103" fill="#d09254"/><circle cx="536" cy="95" r="21" fill="#251735"/></svg>
    </figure>
    <aside>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><output>Basket · €{total}</output><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {saved[active]} in basket</small>
<nav><button class="go"  onclick={add}>Add batch</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}figure{border-radius:20px;background:var(--tint)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}figure{border:1px solid;padding:13px;background:var(--tint)}section button{border-radius:5px;flex:1 0 29%}i{border-radius:3px 45px;width:38px;}aside{background:var(--paper);padding:21px}
  main{background:#5d295b;--paper:#421a3c;--ink:#fff3d5;--key:#f9be4e;--on:#30152e}figure{border-radius:210px 210px 0 0;padding-top:18px;background:#21143f}
  main{background:#c6ecf2;--paper:#c6ecf2;--ink:#132b49;--key:#733294;--on:#fff8ee}figure{background:#ee5e55;border-radius:26px;border:11px solid #244570;padding:15px}aside{background:#e7f7ee;padding:22px;border:2px solid #244570}h1{font-size:clamp(48px,6vw,84px);font-family:Georgia;font-style:italic}header{border-bottom:6px solid #244570}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
