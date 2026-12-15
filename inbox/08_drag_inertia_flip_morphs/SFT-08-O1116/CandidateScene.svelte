<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Tide", "Atlas", "Haze", "Delta"];
  const colors=["#efa933", "#197968", "#b53c8a", "#dd5231"];
  let order=$state([0,1,2,3]);
  let active=$state(2);
  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }
</script>

<main>
  <article>
    <header><span>Library</span><h1>Book Cart</h1></header>
    <figure><svg class="hero" viewBox="0 0 600 220" aria-hidden="true"><path d="M95 155Q0 0 297 75Q558 -24 531 155L300 201Z" fill="#f8bd84"/><path d="M66 27Q200 17 296 93Q400 6 548 14V152Q418 143 296 190Q188 148 66 156Z" fill="#fff4de"/>{#each Array(6) as _,i(i)}<path transform="translate(0 {i*14})" d="M115 41Q232 39 267 94M333 94Q380 45 502 39" stroke="#905542" stroke-width="5" fill="none"/>{/each}</svg>
<section>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} aria-pressed={active===k} onclick={()=>active=k}>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}><path d="M-32 41V-41H32V41Z"/><path d="M-26 -24H25M-26 -12H15" stroke="#fff" stroke-width="6"/></svg>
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
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:.79}section button{grid-template-columns:1fr 2fr}svg{max-height:96px}b{justify-self:start}
  section{grid-template-columns:repeat(4,1fr);gap:2px}section button{display:grid;grid-template-columns:1fr;padding:15px 0;border-radius:58px 58px 0 0;background:#cda369}section button b{writing-mode:vertical-rl;justify-self:center;min-height:172px;font-size:23px}main{--paper:#164337;--ink:#ffe7a3;--key:#fabf78;--on:#250f10}section button:not([aria-pressed=true]){color:#342115}section svg{max-height:152px}
  svg.hero{height:auto;width:100%;display:block;max-height:30dvh}figure{border-bottom:11px solid #cc8d5d}section button{border-radius:14px;min-height:145px}section b{min-height:100px;font-size:17px}section svg{max-height:72px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
