<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {animate} from 'animejs';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Ash", "Mist", "Ice"];
  const colors=["#6b86ab", "#b4dcdf", "#7d7ecb"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[19, 23, 26];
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
  let tier=$derived(units>=6?80:100);
  let quote=$derived(Math.ceil(units*rates[active]*tier/100));
  function add(){saved[active]=quote}
</script>

<main>
  <article>
    <header><span>Bicycle parts</span><h1>Steel Dept</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Bicycle parts" stroke-linecap="round"><rect width="600" height="520" fill="#121b32"/><g transform="translate(300 260) rotate({active*23})"><circle r="195" stroke={ink} stroke-width="58" stroke-linecap="butt" stroke-dasharray="36 25"/><circle r="162" stroke={ink} stroke-width="43"/>
{#each Array(6) as _,j(j)}<path transform="rotate({j*60})" d="M0 0V-161" stroke={ink} stroke-width="46"/>{/each}
<circle r="59" fill="#192434" stroke={ink} stroke-width="19"/><circle r="29" stroke="#e4ebff" stroke-width="5"/></g></svg><section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section>
    </figure>
    <aside>
<output>Quote · €{quote}</output><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {tier===80?"20% discount":"20% off 6+"} · Saved €{saved[active]}</small>
<nav><button class="go"  onclick={add}>Save quote</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}figure{padding:12px;border:1px solid var(--line);background:var(--tint)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}section{padding:10px}section button{border-radius:28px}i{border-radius:50%;display:inline-block;vertical-align:middle;margin:0 6px 0 0}svg{border-radius:7%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
