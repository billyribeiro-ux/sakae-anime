<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Iris", "Lily", "Rose", "Sage"];
  const colors=["#dd5231", "#364ac1", "#197968", "#8c45b0"];
  let order=$state([0,1,2,3]);
  let active=$state(2);
  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }
</script>

<main>
  <article>
    <header><span>Floral desk</span><h1>Petals</h1></header>
    <figure>
<section>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} aria-pressed={active===k} onclick={()=>active=k}>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}>{#each Array(5) as _,j(j)}<ellipse transform="rotate({j*72})" cy="-19" ry="22" rx="12"/>{/each}<circle r="10" fill="#ffd770"/></svg>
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
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:1.22}section button{grid-template-columns:1fr 2fr}svg{max-height:96px}b{justify-self:start}
  section{grid-template-columns:1fr 1fr}section button{display:flex;flex-direction:column;border-radius:0 75px 0 75px}section b{justify-self:center}section svg{max-height:155px}main{--paper:#6e1a42;--ink:#fff3bc;--key:#ecb467;--on:#260b18}section button:nth-child(2),section button:nth-child(3){border-radius:75px 0 75px 0}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
