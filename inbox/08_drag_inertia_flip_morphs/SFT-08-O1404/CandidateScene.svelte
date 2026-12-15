<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {prefersReducedMotion} from 'svelte/motion';
  const [base,tone,high]=["#c8d0bc", "#b73c26", "#14362e"];
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  const seed=[6, 3, 0, 8, 1, 4, 5, 7, 2];
  let order=$state([...seed]);
  let selected=$state(-1);
  let moves=$state(0);
  let next=$derived(order.findIndex((k,i)=>k!==i));
  function shift(from:number,to:number){
    if(from===to)return;
    const [tile]=order.splice(from,1);order.splice(to,0,tile);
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
    <header><span>Reed reflections</span><h1>Carp Pond</h1></header>
    <figure>
<section>
{#each order as tile,index(tile)}
 <button data-index={index} aria-pressed={selected===index}
   animate:flip={{duration:prefersReducedMotion.current?0:470,easing:quintOut}}
   onpointerdown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
   onpointerup={e=>drag(e,index)}
   onclick={e=>{if(!e.detail||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===e.currentTarget)pick(index)}}>
   <svg viewBox="{tile%3*180} {Math.floor(tile/3)*180} 180 180" aria-hidden="true" fill="none">
    <rect width="540" height="540" fill={base}/><path d="M38 336 146 198 146 270Q314 301 428 79Q509 329 164 368V462Z" fill={tone}/><circle cx="404" cy="155" r="13" fill={high}/><path d="M0 130Q255 -24 308 118M199 444Q383 466 552 277" stroke={high} stroke-width="21"/>
   <path d="M31 500Q318 387 503 398M43 105Q239 93 295 30" stroke="#588046" stroke-width="40" fill="none"/><circle cx="198" cy="174" r="88" fill="#34715f"/><circle cx="198" cy="174" r="41" fill="#c8d0bc"/></svg>
   <strong>{tile+1}</strong>
 </button>
{/each}
</section>
    </figure>
    <aside>
<output>{next===-1?'Solved':'Moves · '+moves}</output>
<small>Drag or select two numbers. Move the first tile to the second position until they read in order.</small>
<button class="go" disabled={next===-1} onclick={()=>shift(order.indexOf(next),next)}>Place next number</button>
<button onclick={()=>{order=[...seed];moves=0;selected=-1}}>Restart puzzle</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}header{border-top:6px solid var(--key);padding-top:12px}
  section{display:grid;grid-template-columns:repeat(3,1fr);width:min(100%,615px);gap:7px;justify-self:center;padding:6px}
section button{position:relative;display:block;padding:0;touch-action:none;user-select:none;border:0;box-shadow:none;overflow:hidden;cursor:grab;border-radius:0}
section button[aria-pressed=true]{outline:4px solid var(--key);outline-offset:2px}
strong{position:absolute;bottom:6px;right:6px;padding:5px 9px;font:600 17px monospace;background:var(--ink);color:var(--paper);border-radius:20px}
svg{display:block;width:100%}output{font:italic 33px Georgia,serif}small{line-height:1.5}figure{display:grid}
  main{background:#9f381f;--paper:#9f381f;--ink:#f9efd4;--key:#ffe7b7;--on:#3f211c}section button{border-radius:0 43px}section{background:#834321;padding:22px}aside{border:6px double #efc783;padding:19px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
