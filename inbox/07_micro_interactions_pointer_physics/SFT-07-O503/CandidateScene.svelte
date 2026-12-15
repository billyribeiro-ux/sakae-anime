<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let size=$state(1), second=$state(false);
  const ink=['var(--key)','var(--light)'];
  let marks=$state([[115, 169], [270, 309], [404, 349]].map(([x,y],i)=>({x,y,s:1+.2*(i%3),c:i%2})));
  function add(x:number,y:number){
   if(marks.length>=96) return;
   marks.push({x,y,s:size,c:+second});
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      const last=marks.at(-1);
      if(!last||Math.hypot(last.x-x,last.y-y)>size*50)add(x,y);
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
<header><small>Wax seals</small><h1>Stationery</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Stationery">
<path d="M26 97H514V444H26ZM26 97L270 312L514 97" fill="var(--soft)" stroke-width="5"/>
{#each marks as m,i (i)}
 <g transform="translate({m.x} {m.y}) scale({m.s})" fill={ink[m.c]}>
 {#each Array(9) as _,i (i)}
<g transform="rotate({i*40.0} 0 0)"><ellipse cx="0" cy="-28" rx="17" ry="26" stroke="none"/></g>
{/each}<circle r="37" stroke-width="3"/><path d="M-19 0L0 17L19 -14" stroke-width="5" fill="none"/>
 </g>
{/each}
</svg>
</figure>
<footer>

<p>Drag to print · {marks.length} / 96</p>
<label>Stamp size<input type="range" min=".4" max="2" step=".1" bind:value={size}/></label>
<nav><button aria-pressed={!second} onclick={()=>second=false}>Ink A</button><button aria-pressed={second} onclick={()=>second=true}>Ink B</button></nav>
<section><button disabled={marks.length>=96} onclick={()=>add(70+marks.length*83%400,70+marks.length*193%400)}>+ Print</button>
<button disabled={!marks.length} onclick={()=>marks.pop()}>Undo</button></section>
</footer>
</article>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --light:#e4591c;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"a" "h" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,4.2vw,60px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(0,1.75fr) minmax(290px,.88fr);grid-template-areas:"a h" "a c"}}
   figure{border-radius:48px;box-shadow:0 14px 40px #0002,inset 0 2px 1px #fff4;background:var(--soft)}h1{color:var(--key)}button{border-radius:18px}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  section{display:grid;grid-template-columns:1fr 1fr;gap:8px}section button{background:var(--ink);color:var(--paper)}nav button{border-radius:90px}button:disabled{opacity:.4}
  svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
