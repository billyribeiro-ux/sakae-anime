<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let u=$state(318),v=$state(131),trace=$state(true);
  let tail=$state([[81,386],[124,369],[167,332]]);
  function steer(x:number,y:number){
   tail=[...tail.slice(-11),[u,v]];
   u=Math.round(Math.min(511,Math.max(89,x)));
   v=Math.round(Math.min(429,Math.max(91,y)));
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      steer(x,y);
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
<header><span>◉　Flight–32</span><h1>Petal pod</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Petal pod">
{#each Array(18) as _,i (i)}
<g transform="rotate({i*20.0} 300 260)"><ellipse cx="300" cy="133" rx="34" ry="115" fill="var(--wash)" stroke-width="3"/></g>
{/each}
{#if trace}<polyline points={[...tail,[u,v]].join(' ')} stroke-width="8" stroke-dasharray="7 8" stroke="var(--key)"/>{/if}
<g transform="translate({u} {v})" stroke-width="5"><ellipse rx="82" ry="32" fill="var(--light)"/><ellipse rx="22" ry="64" fill="var(--key)"/></g>
</svg>
</figure>
<aside><h2>Solar glider</h2>

<p>Drag to steer.</p>
<label>X　{u}<input type="range" min="89" max="511" value={u} oninput={e=>steer(+e.currentTarget.value,v)}/></label>
<label>Y　{v}<input type="range" min="91" max="429" value={v} oninput={e=>steer(u,+e.currentTarget.value)}/></label>
<nav><button aria-pressed={trace} onclick={()=>trace=!trace}>Trail</button><button onclick={()=>steer(300,260)}>Center</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#1a121f; --ink:#fdeaff; --key:#fab5eb; --on:#301528; --wash:#4d344f; --light:#8a9ef5;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "x" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m x" "y x";grid-template-columns:minmax(310px,1fr) 1.66fr}}
  figure{background:radial-gradient(var(--soft),transparent)}aside{padding:20px;border-radius:18px;border:1px solid}span{background:var(--key);color:var(--on);padding:6px}button{border-radius:16px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  nav button{min-height:60px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
