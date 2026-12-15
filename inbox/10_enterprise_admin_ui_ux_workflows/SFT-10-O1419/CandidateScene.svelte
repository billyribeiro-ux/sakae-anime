<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {animate} from 'animejs';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names=["Peach", "Plum", "Fig"];
  const colors=["#dc7729", "#953c5b", "#894031"];
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates=[35, 39, 42];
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
  let stock=$derived(15-saved[active]);
  function add(){if(units<=stock)saved[active]+=units}
</script>

<main>
  <article>
    <header><span>Jam batches</span><h1>Apricot</h1></header>
    <figure>
<output>{stock} units left</output><svg viewBox="0 0 600 520" fill="none" role="img" aria-label="Jam batches" stroke-linecap="round"><defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#ece8ac"/><rect x="148" y="95" width="306" height="364" rx="78" fill={ink}/>
<rect x="148" y="95" width="306" height="364" rx="78" fill="url(#glaze)"/>
<rect x="164" y="57" width="274" height="72" rx="17" fill="#315944"/><ellipse cx="300" cy="289" rx="128" ry="91" fill="#fff2d8"/>
<circle cx="299" cy="304" r="53" fill={ink}/><ellipse transform="rotate(-28 324 241)" cx="324" cy="241" rx="36" ry="14" fill="#427434"/><path d="M442 276Q391 63 536 33Q565 237 442 276M397 440Q557 267 581 393Q526 483 397 440" fill="#699834"/><path d="M100 362Q8 155 135 171Q194 262 100 362" fill="#467132"/></svg>
    </figure>
    <aside>
<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section><span>€{rates[active]} per unit</span>
<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>
<small>{names[active]} · {saved[active]} reserved</small>
<nav><button class="go" disabled={units>stock} onclick={add}>Reserve</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}output{border-block:2px solid var(--ink);padding:12px 0;margin-bottom:18px}section{display:grid;gap:4px}section button{display:flex;align-items:center;gap:12px;border-radius:2px}i{margin:0;width:38px;height:21px}
  main{background:#395936;--paper:#31553d;--key:#fcde85;--on:#14201c;--ink:#fff4da}figure{border-radius:48% 48% 5px 5px;padding:16px;background:#173428}
  figure{border-radius:8px 8px 31% 31%}svg{border-radius:8px 8px 31% 31%}output{text-align:center}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
