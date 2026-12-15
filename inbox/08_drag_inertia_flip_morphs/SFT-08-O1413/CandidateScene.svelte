<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {prefersReducedMotion} from 'svelte/motion';
  const [base,tone,high]=["#103249", "#7fd4e4", "#ed7846"];
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  const seed=[3, 2, 1, 0, 5, 4];
  let order=$state([...seed]);
  let selected=$state(-1);
  let moves=$state(0);
  let next=$derived(order.findIndex((k,i)=>k!==i));
  function shift(from:number,to:number){
    if(from===to)return;
    const a=Math.min(from,to),b=Math.max(from,to);order.splice(a,b-a+1,...order.slice(a,b+1).reverse());
    moves++;selected=-1;
  }
  function pick(i:number){
    if(selected===i)selected=-1;
    else if(selected<0)selected=i;
    else shift(selected,i);
  }
  function drag(e:PointerEvent,index:number){
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLButtonElement>('button[data-index]');
    if(!target||target===e.currentTarget)return;
    e.preventDefault();
    shift(index,Number(target.dataset.index));
  }
</script>

<main>
  <article>
    <header><span>Lane map</span><h1>Torque</h1></header>
    <figure>
<section>
{#each order as tile,index(tile)}
 <button data-index={index} aria-pressed={selected===index}
   animate:flip={{duration:prefersReducedMotion.current?0:470,easing:quintOut}}
   onpointerdown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
   onpointerup={e=>drag(e,index)}
   onclick={e=>{if(!e.detail||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===e.currentTarget)pick(index)}}>
   <svg viewBox="{tile%2*270} {Math.floor(tile/2)*180} 270 180" aria-hidden="true" fill="none">
    <rect width="540" height="540" fill={base}/><path d="M111 10V176L461 522M423 10V203L107 484" stroke={tone} stroke-width="61"/><circle cx="298" cy="331" r="119" fill={high}/><path d="M31 89 422 490" stroke={base} stroke-width="22"/>
   <circle cx="308" cy="301" r="197" stroke="#e1efd6" stroke-width="23" stroke-dasharray="4 13"/><path d="M18 486H522M18 55H524" stroke="#ffe1bc" stroke-width="14" stroke-dasharray="55 9"/></svg>
   <strong>{tile+1}</strong>
 </button>
{/each}
</section>
    </figure>
    <aside>
<output>{next===-1?'Solved':'Moves · '+moves}</output>
<small>Drag or select two numbers. Reverse the span between tiles until they read in order.</small>
<button class="go" disabled={next===-1} onclick={()=>shift(order.indexOf(next),next)}>Place next number</button>
<button onclick={()=>{order=[...seed];moves=0;selected=-1}}>Restart puzzle</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  section{display:grid;grid-template-columns:repeat(2,1fr);width:min(100%,615px);gap:7px;justify-self:center;padding:6px}
section button{position:relative;display:block;padding:0;touch-action:none;user-select:none;border:0;box-shadow:none;overflow:hidden;cursor:grab;border-radius:12% 3%}
section button[aria-pressed=true]{outline:4px solid var(--key);outline-offset:2px}
strong{position:absolute;bottom:6px;right:6px;padding:5px 9px;font:600 17px monospace;background:var(--ink);color:var(--paper);border-radius:20px}
svg{display:block;width:100%}output{font:italic 33px Georgia,serif}small{line-height:1.5}figure{display:grid}
  main{background:#c2d4ce;--paper:#dce7d7;--ink:#112a2d;--key:#0a4c42;--on:#ebfee2}section{background:#f47b37;padding:19px;gap:9px;border:6px double #102528}section button{border-radius:0}figure{border:none}h1{font-size:clamp(59px,7.3vw,95px);text-align:left}aside{background:#263b37;color:#ffedc6;padding:24px;border-left:11px solid var(--key)}aside button{color:var(--ink)}aside button.go{color:#241829;background:#ffaf57}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
