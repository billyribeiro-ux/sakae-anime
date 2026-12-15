<script lang="ts">
  import '@fontsource-variable/inter';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  let order=$state([1, 6, 5, 2, 4, 3]);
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
    <header><span>Freight elevator</span><h1>Parcel Six</h1></header>
    <figure>
<div>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} aria-pressed={selected===i} onclick={()=>pick(i)}><b style:height={10+k*12+'%'}></b><strong>{k}</strong></button>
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
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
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
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;height:clamp(290px,58vw,495px);align-items:end;padding:4px}div button{height:100%;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;gap:8px;border:0;box-shadow:none;border-radius:6px;padding:.4em .1em;background:transparent}strong{font:600 20px monospace;padding:12px 0;border-top:1px solid var(--line)}output{font-size:clamp(21px,2.1vw,31px)}b{background:repeating-linear-gradient(0deg,#ed582e 0 23px,#33281c 23px 26px);border:3px solid #33281c}
  figure{background:#1a315c;padding:10px 0;border-radius:35px 35px 0 0}strong{color:white}div button[aria-pressed=true]{background:#774544}b{border:3px solid #f8b43b;background:repeating-linear-gradient(0deg,#ca551f 0 21px,#f8b43b 21px 23px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
