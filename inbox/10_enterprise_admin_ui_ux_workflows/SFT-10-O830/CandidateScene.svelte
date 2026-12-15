<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let u=$state(192),v=$state(267),trace=$state(true);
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
<header><span>◉　Flight–30</span><h1>Scout bee</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Scout bee">
<rect width="600" height="520" rx="20" fill="#e7cd7d" stroke="none"/>
<path d="M0 350L600 183V278L0 445Z" fill="#7aa9ad" stroke="none"/>
<g transform="rotate(-15 300 260)">
{#each Array(6) as _,i (i)}
 <rect x={56+78*i} y={136-i%3*30} height={94+30*(i%3)} width="60" rx="7" fill={i%2?'#417332':'#719f5c'} stroke="#315522" stroke-width="2"/>
 <rect x={112+57*i} y="352" height="80" width="48" rx="6" fill={i%2?'#bb672b':'#6b7829'} stroke="none"/>
{/each}
<rect x="411" y="208" width="65" height="178" fill="#563c27" stroke="none"/>
{#each Array(8) as _,k (k)}
 <path d="M407 {214+k*23}H480" stroke-width="16" stroke="#f3e5b5"/>
{/each}
</g>
{#if trace}<polyline points={[...tail,[u,v]].join(' ')} stroke-width="8" stroke-dasharray="7 8" stroke="#41182c"/>{/if}
<g transform="translate({u} {v})" stroke-width="5">{#each Array(4) as _,i (i)}
<g transform="rotate({i*90.0} 0 0)"><path d="M0 0L46 46" stroke-width="14"/><circle cx="46" cy="46" r="31" fill="#2f1948"/></g>
{/each}<circle r="31" fill="#ec4934"/></g>
</svg>
</figure>
<aside><h2>Quad rotor</h2>

<p>Drag to steer.</p>
<label>X　{u}<input type="range" min="89" max="511" value={u} oninput={e=>steer(+e.currentTarget.value,v)}/></label>
<label>Y　{v}<input type="range" min="91" max="429" value={v} oninput={e=>steer(u,+e.currentTarget.value)}/></label>
<nav><button aria-pressed={trace} onclick={()=>trace=!trace}>Trail</button><button onclick={()=>steer(300,260)}>Center</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#211624; --ink:#f8e4da; --key:#fdbc63; --on:#2c111a; --wash:#623d75; --light:#f46e62;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"x y" "x m";grid-template-columns:1.7fr minmax(300px,1fr)}}
  header{text-align:right}figure{background:radial-gradient(circle,var(--soft) 62%,transparent 62.2%)}aside{border-block:1px solid;padding:15px 0}button{box-shadow:0 3px var(--line)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  nav button{min-height:60px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
