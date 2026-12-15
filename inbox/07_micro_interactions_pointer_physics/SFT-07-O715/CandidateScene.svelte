<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let size=$state(22);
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
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Melon">
<circle cx="270" cy="270" r="209" fill="#ff7368" stroke="#2e7346" stroke-width="44"/><circle cx="270" cy="270" r="187" stroke="#eaf2ae" stroke-width="15"/>
{#each dots as p,i (i)}
<g transform="translate({p[0]} {p[1]}) rotate({i*67}) scale({size/20})">
<ellipse rx="7" ry="16" fill="#271920" stroke="none"/>
</g>
{/each}
</svg>
</figure>
<header>
<b>15</b>
<h1>Melon</h1>
</header>
<section><h2>Watermelon</h2>

<p>Drag to garnish　·　{dots.length}</p>
<label>Size<input type="range" min="6" max="33" bind:value={size}/></label>
<nav><button onclick={add} disabled={dots.length>=120}>+ Add</button><button onclick={()=>dots=[]}>Clear</button></nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(315px,1fr) 1.7fr }}
  article{background:var(--soft);padding:clamp(16px,3vw,42px);border-radius:32px}figure{background:var(--paper);border-radius:19px}section{border-top:1px dashed;padding-top:15px}b{transform:rotate(-9deg)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  svg{touch-action:none;cursor:crosshair}nav button:first-child{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
