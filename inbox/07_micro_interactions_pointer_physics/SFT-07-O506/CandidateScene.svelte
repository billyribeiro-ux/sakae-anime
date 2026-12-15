<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let u=$state(39),v=$state(221),guides=$state(true);
  function limit(p:number){return Math.max(32,Math.min(508,Math.round(p)))}

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      u=limit(x);v=limit(y);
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
<header><small>Ceramic profile</small><h1>Milk jug</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Milk jug">
<ellipse cx="270" cy="462" rx="188" ry="31" fill="var(--wash)" stroke="none"/><path d="M190 79Q{u} {v} 176 462H364Q{540-u} {v} 350 79Z" stroke-width="6" fill="var(--key)"/><ellipse cx="270" cy="79" rx="80" ry="27" fill="var(--paper)" stroke-width="5"/>
{#if guides}
 <path d="M0 {v}H540M{u} 0V540" stroke-dasharray="5 7" stroke-width="2"/>
 <circle cx={u} cy={v} r="17" stroke-width="5" fill="var(--paper)"/>
{/if}
</svg>
</figure>
<footer>

<p>Drag the handle to shape the pot.</p>
<label>X　{u}<input type="range" min="32" max="508" bind:value={u}/></label>
<label>Y　{v}<input type="range" min="32" max="508" bind:value={v}/></label>
<nav><button aria-pressed={guides} onclick={()=>guides=!guides}>Guides</button><button onclick={()=>u=540-u}>Flip ↔</button></nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#ede6fc; --ink:#2a1449; --key:#531fad; --on:#f6f3ff; --wash:#bd80ef; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:1fr;grid-template-areas:"h" "a" "c";width:min(92%,720px)}}
   article{text-align:center}figure{max-height:55dvh}figure svg{max-height:55dvh}button{border-radius:40px}header{display:flex;align-items:center;justify-content:space-between;gap:12px}h1{font-size:clamp(32px,5vw,64px)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  label{font:650 clamp(15px,1.25vw,19px) monospace}nav button{min-height:56px}
  svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
