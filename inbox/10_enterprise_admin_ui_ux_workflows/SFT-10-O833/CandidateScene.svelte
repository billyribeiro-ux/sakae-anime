<script lang="ts">
  import '@fontsource-variable/inter';
  let u=$state(381),v=$state(199),trace=$state(true);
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
<header><span>◉　Flight–33</span><h1>Cloud van</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Cloud van">
{#each Array(4) as _,i (i)}
<path d="M0 {90+i*113}Q200 {11+i*115} 600 {76+i*97}" stroke="var(--light)" stroke-width="28"/>
{/each}
{#if trace}<polyline points={[...tail,[u,v]].join(' ')} stroke-width="8" stroke-dasharray="7 8" stroke="var(--key)"/>{/if}
<g transform="translate({u} {v})" stroke-width="5"><rect x="-32" y="11" width="64" height="42" fill="var(--wash)"/><ellipse rx="82" ry="39" fill="var(--key)"/><path d="M-72 0H72" stroke="var(--on)"/></g>
</svg>
</figure>
<aside><h2>Cargo airship</h2>

<p>Drag to steer.</p>
<label>X　{u}<input type="range" min="89" max="511" value={u} oninput={e=>steer(+e.currentTarget.value,v)}/></label>
<label>Y　{v}<input type="range" min="91" max="429" value={v} oninput={e=>steer(u,+e.currentTarget.value)}/></label>
<nav><button aria-pressed={trace} onclick={()=>trace=!trace}>Trail</button><button onclick={()=>steer(300,260)}>Center</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#f9cf32; --ink:#152126; --key:#172323; --on:#f9df52; --wash:#fa852a; --light:#1160c4;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"x" "m" "y"}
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
  @media(min-width:870px){article{grid-template-areas:"m x" "y x";grid-template-columns:minmax(284px,1fr) 1.7fr}}
  article{background:var(--soft);border-radius:42px;box-shadow:0 22px 44px #0002;gap:0;overflow:hidden}header,aside{padding:24px}figure{background:var(--paper);height:100%;border:2px solid var(--line);border-radius:42px}button{border-radius:22px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  nav button{min-height:60px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
