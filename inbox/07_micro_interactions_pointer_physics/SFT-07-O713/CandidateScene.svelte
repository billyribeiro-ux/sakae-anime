<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let size=$state(16);
  let dots=$state(Array.from({length:15},(_,i)=>[270+Math.sqrt(i)*38*Math.cos(i*2.4),270+Math.sqrt(i)*38*Math.sin(i*2.4)]));
  function add(){
   const i=dots.length;
   dots.push([270+138*Math.cos(i*5),270+138*Math.sin(i*5)]);
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      if(dots.length<120&&Math.hypot(x-270,y-270)<166&&!dots.some(p=>Math.hypot(p[0]-x,p[1]-y)<size)) dots.push([x,y]);
    }
    function start(e:PointerEvent){
      if(active!==-1)return;
      active=e.pointerId;
      el.setPointerCapture(active);

      move(e);
    }
    function end(e:PointerEvent){
      if(e.pointerId!==active)return;
      active=-1;
    }
    el.addEventListener('pointerdown',start);
    el.addEventListener('pointermove',move);
    el.addEventListener('lostpointercapture',end);
    return ()=>{
      el.removeEventListener('pointerdown',start);
      el.removeEventListener('pointermove',move);
      el.removeEventListener('lostpointercapture',end);
    };
  };
</script>

<main>
<article>
<header>
<b>13</b>
<h1>Night cake</h1>
</header>
<section><h2>Birthday cake</h2>

<p>Drag to garnish　·　{dots.length}</p>
<label>Size<input type="range" min="6" max="33" bind:value={size}/></label>
<nav><button onclick={add} disabled={dots.length>=120}>+ Add</button><button onclick={()=>dots=[]}>Clear</button></nav>
</section>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Night cake">
{#each Array(26) as _,i (i)}
<g transform="rotate({i*13.846153846153847} 270 270)"><circle cx="270" cy="54" r="32" fill="#f8d9c8" stroke-width="4"/></g>
{/each}<circle cx="270" cy="270" r="194" fill="#562539" stroke-width="5"/>
{#each dots as p,i (i)}
<g transform="translate({p[0]} {p[1]}) rotate({i*67}) scale({size/20})">
<path d="M0 -16V16" stroke={i%3?"#85e9ce":"#ffce63"} stroke-width="11" stroke-linecap="round"/>
</g>
{/each}
</svg>
</figure>
</article>
</main>

<style>
  main {
    --paper:#1a121f; --ink:#fdeaff; --key:#fab5eb; --on:#301528; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"h" "s" "f"}
  @media(min-width:850px){article{grid-template-areas:"h s" "f f";grid-template-columns:1fr 1fr }}
  article{gap:12px}header{flex-direction:column;align-items:start}figure{background:repeating-linear-gradient(90deg,var(--soft) 0 8%,var(--paper) 8% 16%);border-radius:24px}section{border:1px solid;padding:14px}button{border-radius:4px}svg{display:block;width:100%;max-height:48dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  svg{touch-action:none;cursor:crosshair}nav button:first-child{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
