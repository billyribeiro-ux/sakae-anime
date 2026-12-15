<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Honey", "Plum", "Cocoa", "Rose"];
  const colors=["#efa933", "#8c45b0", "#dd5231", "#b53c8a"];
  let order=$state([0,1,2,3]);

  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }
</script>

<main>
  <article>
    <header><span>Bakers box</span><h1>Petit Four</h1></header>
    <figure>
<section>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} onclick={()=>send(k,false)}>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}>{#each [0,60,120] as a(a)}<ellipse transform="rotate({a})" rx="42" ry="19"/>{/each}<circle r="13" fill="#fff3a5"/></svg>
<b>0{i+1}　{labels[k]}</b></button>{/each}</section>
    </figure>
    <aside>
<span>First　/　{labels[order[0]]}</span>
<strong>Tap to bring forward</strong><button class="go" onclick={()=>order.reverse()}>Reverse</button>
<button onclick={()=>order=[0,1,2,3]}>Reset</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#eee7d9;--ink:#242f2f;--key:#185a5a;--on:#fff6d6;--wash:#cf9966;--alt:#887663;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}
  section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:1.35}strong{font:italic clamp(23px,2vw,35px) serif}section{grid-template-columns:1fr 1fr}section button{background:var(--tint);border-radius:23px}
  @media(max-width:899px){article{grid-template-areas:"h" "a" "f"}figure{background:#a9553f;border-radius:27px}section{padding:18px;gap:1px}section button{border-radius:50%;background:#fce7c4}}
  @media(max-width:899px){main{--paper:#683742;--ink:#fdf7da;--key:#96d2bd;--on:#131628}section{display:flex;flex-wrap:wrap;align-items:center;gap:7px;justify-content:center}section button{width:44%;color:#3d201e;aspect-ratio:1;padding:10px}section svg{width:72%}article{grid-template-areas:"f" "h" "a"}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
