<script lang="ts">
  import '@fontsource-variable/archivo';
  let u=$state(424),v=$state(175), asleep=$state(false),mood=$state(1);
  function sight(x:number,y:number){
   const dx=u-x,dy=v-y;
   const norm=Math.max(145,Math.hypot(dx,dy));
   return 'translate('+dx*23/norm+' '+dy*23/norm+')';
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      u=x;v=y;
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
<header><small>Cat</small><h1>Pickle</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Pickle">
<path d="M81 250L87 46L188 135Q270 116 352 135L453 46L459 250Q471 446 270 451Q69 446 81 250Z" stroke-width="7" fill="var(--key)"/><path d="M14 294L150 322M16 362L150 341M526 294L390 322M524 362L390 341" stroke-width="7"/>
{#each [[185, 238], [355, 238]] as [x,y] (x)}
<g transform="translate({x} {y})">
 {#if asleep}
 <path d="M-42 0Q0 29 42 0" stroke-width="12" stroke="var(--on)"/>
 {:else}
 <circle r="51" fill="#fffdf7" stroke-width="5" stroke="#151120"/>
 <g transform={sight(x,y)}><circle r="24" fill="#151120"/><circle cx="-8" cy="-9" r="7" fill="white"/></g>
 {/if}
</g>
{/each}
<path d="M224 346Q270 {346+mood*65} 316 346" stroke-width="12" stroke-linecap="round" stroke="var(--on)"/>
<circle cx={u} cy={v} r="12" fill="var(--light)" stroke-width="4"/>
</svg>
</figure>
<footer>

<p>Drag the treat. Watch those eyes.</p>
<nav>{#each ['Gloom','Blank','Joy'] as m,i (m)}
<button aria-pressed={mood===i-1} onclick={()=>mood=i-1}>{m}</button>
{/each}</nav>
<button onclick={()=>asleep=!asleep}>{asleep?'Wake up':'Nap time'}</button>
<button onclick={()=>{u=540-u;v=540-v}}>Toss across</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#fb5a23; --ink:#1b1312; --key:#1d1917; --on:#fff3bc; --light:#411ec1;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "c" "a"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(300px,1fr) minmax(0,1.8fr);grid-template-areas:"c a" "h a"}}
   header{border-bottom:4px double;padding-bottom:16px}figure{border:1px solid;border-radius:4px;box-shadow:8px 8px var(--ink)}button{box-shadow:0 3px var(--ink);border-color:currentColor}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}

  footer>button:first-of-type{color:var(--on);background:var(--key);border-radius:32px}nav button{min-height:58px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
