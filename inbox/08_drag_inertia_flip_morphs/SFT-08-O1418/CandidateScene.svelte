<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {prefersReducedMotion} from 'svelte/motion';
  const [base,tone,high]=["#273152", "#bde3f7", "#6f84cb"];
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  const seed=[5, 4, 0, 2, 3, 1];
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
    <header><span>Optics deck</span><h1>Iris Gate</h1></header>
    <figure>
<section>
{#each order as tile,index(tile)}
 <button data-index={index} aria-pressed={selected===index}
   animate:flip={{duration:prefersReducedMotion.current?0:470,easing:quintOut}}
   onpointerdown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
   onpointerup={e=>drag(e,index)}
   onclick={e=>{if(!e.detail||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===e.currentTarget)pick(index)}}>
   <svg viewBox="{tile%3*180} {Math.floor(tile/3)*270} 180 270" aria-hidden="true" fill="none">
    <rect width="540" height="540" fill={base}/>{#each Array(9) as _,j(j)}<path transform="rotate({40*j} 270 270)" d="M49 169 221 329 366 22Z" fill={j%2?tone:high} stroke={base} stroke-width="4"/>{/each}<circle cx="272" cy="267" r="83" fill={base}/>
   <circle cx="277" cy="261" r="142" fill="#1a3845"/><circle cx="277" cy="261" r="102" stroke="#ec9c49" stroke-width="35" fill="#e9bf9a"/><path d="M277 121V401M139 268H398" stroke="#112d3a" stroke-width="9"/></svg>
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
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}
  section{display:grid;grid-template-columns:repeat(3,1fr);width:min(100%,615px);gap:7px;justify-self:center;padding:6px}
section button{position:relative;display:block;padding:0;touch-action:none;user-select:none;border:0;box-shadow:none;overflow:hidden;cursor:grab;border-radius:12% 3%}
section button[aria-pressed=true]{outline:4px solid var(--key);outline-offset:2px}
strong{position:absolute;bottom:6px;right:6px;padding:5px 9px;font:600 17px monospace;background:var(--ink);color:var(--paper);border-radius:20px}
svg{display:block;width:100%}output{font:italic 33px Georgia,serif}small{line-height:1.5}figure{display:grid}
  main{background:#4f646f;--paper:#20343c;--ink:#e8f1ec;--key:#ed9649;--on:#161229}section{background:#dae2ee;gap:0;padding:24px;border-radius:34px}section button{border-radius:50%;outline-offset:-5px}strong{bottom:14px;right:19%}h1{font-size:clamp(59px,6.4vw,91px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
