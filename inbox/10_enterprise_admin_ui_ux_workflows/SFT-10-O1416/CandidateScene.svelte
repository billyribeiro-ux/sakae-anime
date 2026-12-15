<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {animate} from 'motion';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Front", "Box", "Deck"];
  const colors=["#de6842", "#b33535", "#efb665"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[29, 33, 36];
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
  let stock=$derived(15-saved[active]);
  function add(){if(units<=stock)saved[active]+=units}
</script>

<main>
  <article>
    <header><span>Ticket series</span><h1>Night Shift</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Ticket series" stroke-linecap="round"><rect width="600" height="520" fill="#391525"/><path d="M-10 0H600V492H0" fill="#271826"/>
{#each [0,1,2] as i(i)}<g transform="rotate({(i-1)*21} 313 305) translate({28*i} {-39*i})">
<rect x="97" y="193" width="381" height="214" rx="23" fill={i===2?ink:"#9a5d43"} stroke="#34201f" stroke-width="4"/>
<path d="M388 206V390" stroke="#271826" stroke-width="8" stroke-dasharray="1 20"/>
<text x="124" y="335" fill="#fff2d4" font-size="102">N°{i+1}</text></g>{/each}</svg>
    </figure>
    <aside>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><output>{stock} units left</output><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {saved[active]} reserved</small>
<nav><button class="go" disabled={units>stock} onclick={add}>Reserve</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}figure{border:1px solid;padding:13px;background:var(--tint)}section button{border-radius:5px;flex:1 0 29%}i{border-radius:3px 45px;width:38px;}aside{background:var(--paper);padding:21px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
