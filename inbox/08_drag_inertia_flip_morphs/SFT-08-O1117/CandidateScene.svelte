<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Jade", "Gold", "Amber", "White"];
  const colors=["#b53c8a", "#197968", "#efa933", "#dd5231"];
  let order=$state([0,1,2,3]);
  let active=$state(2);
  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }
</script>

<main>
  <article>
    <header><span>Tea flight</span><h1>Cha House</h1></header>
    <figure>
<section>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} aria-pressed={active===k} onclick={()=>active=k}>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}><ellipse rx="42" ry="38"/><circle r="30" fill="#eab866" stroke="white" stroke-width="6"/></svg>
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
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:1.1}section button{grid-template-columns:1fr 2fr}svg{max-height:96px}b{justify-self:start}
  section{gap:5px;grid-template-columns:1fr 1fr}section button{display:grid;grid-template-columns:1fr;border-radius:100px;background:#fff3d5}section svg{max-height:160px}section b{justify-self:center}main{--paper:#dec9a1;--ink:#202416}figure{border-block:5px double #673217}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
