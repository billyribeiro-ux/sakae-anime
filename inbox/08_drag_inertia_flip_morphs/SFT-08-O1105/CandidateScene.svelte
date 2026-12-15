<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  let order=$state([5, 3, 6, 4, 1, 2]);
  let selected=$state(-1);
  let history=$state<number[][]>([]);
  let done=$derived(order.every((v,i)=>i+1===v));
  function swap(a:number,b:number){
    if(a===b)return;
    history.push(order.slice());
    [order[a],order[b]]=[order[b],order[a]];
  }
  function pick(i:number){
    if(selected===-1){selected=i;return}
    swap(selected,i);selected=-1;
  }
</script>

<main>
  <article>
    <header><span>Mineral assay</span><h1>Crystal Row</h1></header>
    <figure>
<div>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} aria-pressed={selected===i} onclick={()=>pick(i)}><b style:height={18+k*11+'%'}></b><strong>{k}</strong></button>
{/each}</div>
    </figure>
    <aside>
<span>{history.length} moves</span>
<output>{done?'In order!':'Arrange 1 through 6'}</output>
<em>Tap two pieces to swap.</em>
<nav><button disabled={!history.length} onclick={()=>order=history.pop()??order}>Undo</button><button class="go" onclick={()=>{order=[order[5],...order.slice(0,5)];history=[];selected=-1}}>Rotate</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#dee3eb;--ink:#19223a;--key:#35386e;--on:#f3f7ff;--wash:#8f94aa;--alt:#514eef;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;height:clamp(290px,58vw,495px);align-items:end;padding:4px}div button{height:100%;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;gap:8px;border:0;box-shadow:none;border-radius:6px;padding:.4em .1em;background:transparent}strong{font:600 20px monospace;padding:12px 0;border-top:1px solid var(--line)}output{font-size:clamp(21px,2.1vw,31px)}b{background:linear-gradient(118deg,#c68bfa 33%,#baf3ff 33% 62%,#4877dc 62%);clip-path:polygon(50% 0,100% 19%,100% 89%,65% 100%,13% 88%,0 18%)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
