<script lang="ts">
  import '@fontsource-variable/inter';
  import {animate} from 'animejs';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Jolt", "Snap", "Heat"];
  const colors=["#163bb4", "#e84127", "#16151a"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[23, 27, 30];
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
    <header><span>Poster series</span><h1>Kiosk 51</h1></header>
    <figure>
<output>Quote · €{quote}</output><svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Poster series" stroke-linecap="round"><rect width="600" height="520" fill="#f7efdb"/><rect x="124" y="27" width="352" height="466" fill={ink}/>
<text x="142" y="264" font-size="259" font-weight="900" fill="#fff7d9">{51+active}</text>
<path d="M150 317H433M150 362H433M150 411H433" stroke="#fcda27" stroke-width="24"/><path d="M71 0V520M528 0V520" stroke="#161421" stroke-width="61" stroke-dasharray="7 14" stroke-linecap="butt"/></svg>
    </figure>
    <aside>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {tier===80?"20% discount":"20% off 6+"} · Saved €{saved[active]}</small>
<nav><button class="go"  onclick={add}>Save quote</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}output{border-block:2px solid var(--ink);padding:12px 0;margin-bottom:18px}section{display:grid;gap:4px}section button{display:flex;align-items:center;gap:12px;border-radius:2px}i{margin:0;width:38px;height:21px}
  main{background:#dc362a;--ink:#fef6dc;--paper:#ca211d;--key:#eee1ac;--on:#342216}article{background:#ad2119;padding:19px}svg{background:#f7efdb;border-radius:3px}section{background:#16359e;padding:12px}h1{font-size:clamp(57px,8vw,95px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
