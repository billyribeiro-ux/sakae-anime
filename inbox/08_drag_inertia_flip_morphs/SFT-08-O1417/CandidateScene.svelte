<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {prefersReducedMotion} from 'svelte/motion';
  const [base,tone,high]=["#e7dbc6", "#982c1a", "#2a4135"];
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  const seed=[1, 3, 0, 2];
  let order=$state([...seed]);
  let selected=$state(-1);
  let moves=$state(0);
  let next=$derived(order.findIndex((k,i)=>k!==i));
  function shift(from:number,to:number){
    if(from===to)return;
    const step=from<to?1:-1;for(let j=from;j!==to;j+=step)[order[j],order[j+step]]=[order[j+step],order[j]];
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
    <header><span>Paper lantern</span><h1>Dragon Moon</h1></header>
    <figure>
<section>
{#each order as tile,index(tile)}
 <button data-index={index} aria-pressed={selected===index}
   animate:flip={{duration:prefersReducedMotion.current?0:470,easing:quintOut}}
   onpointerdown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
   onpointerup={e=>drag(e,index)}
   onclick={e=>{if(!e.detail||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===e.currentTarget)pick(index)}}>
   <svg viewBox="{tile%2*270} {Math.floor(tile/2)*270} 270 270" aria-hidden="true" fill="none">
    <rect width="540" height="540" fill={base}/><circle cx="348" cy="186" r="145" fill={tone}/><path d="M237 0V130" stroke={high} stroke-width="11"/><rect x="87" y="119" width="254" height="302" rx="117" fill={high}/><path d="M117 228H307M117 294H307M166 359H257" stroke={base} stroke-width="23"/>
   <path d="M23 460Q126 360 214 419T476 336" stroke="#c87734" stroke-width="23" stroke-dasharray="4 17" fill="none"/><path d="M40 127Q99 52 191 48Q113 160 40 127" fill="#6a7554"/><circle cx="107" cy="242" r="29" fill="#eeae4a"/></svg>
   <strong>{tile+1}</strong>
 </button>
{/each}
</section>
    </figure>
    <aside>
<output>{next===-1?'Solved':'Moves · '+moves}</output>
<small>Drag or select two numbers. Slide a tile across its neighbours until they read in order.</small>
<button class="go" disabled={next===-1} onclick={()=>shift(order.indexOf(next),next)}>Place next number</button>
<button onclick={()=>{order=[...seed];moves=0;selected=-1}}>Restart puzzle</button>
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
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  section{display:grid;grid-template-columns:repeat(2,1fr);width:min(100%,615px);gap:7px;justify-self:center;padding:6px}
section button{position:relative;display:block;padding:0;touch-action:none;user-select:none;border:0;box-shadow:none;overflow:hidden;cursor:grab;border-radius:26px}
section button[aria-pressed=true]{outline:4px solid var(--key);outline-offset:2px}
strong{position:absolute;bottom:6px;right:6px;padding:5px 9px;font:600 17px monospace;background:var(--ink);color:var(--paper);border-radius:20px}
svg{display:block;width:100%}output{font:italic 33px Georgia,serif}small{line-height:1.5}figure{display:grid}
  @media(max-width:899px){main{--paper:#20382f;--ink:#f4e8cd;--on:#25201f;--key:#f7ba5d;background:#20382f}article{grid-template-areas:"f" "h" "a"}section{border:7px double #d29449;padding:16px;background:#9c3529}h1{font-size:clamp(56px,6vw,86px)}aside{border:0}header{background:none;text-align:center;color:#fff8dc}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
