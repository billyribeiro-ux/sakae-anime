<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {Spring} from 'svelte/motion';
  import {prefersReducedMotion} from 'svelte/motion';
  let stiff=$state(false);
  const arm=new Spring({u:338,v:179},{stiffness:.13,damping:.5});
  let u=$derived(arm.current.u),v=$derived(arm.current.v);
  function pull(x:number,y:number){
   arm.stiffness=stiff?.44:.13;
   arm.damping=stiff?.82:.5;
   void arm.set({u:Math.max(66,Math.min(474,x)),v:Math.max(66,Math.min(474,y))},{instant:prefersReducedMotion.current});
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      pull(x,y);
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
<header><small>Spotlight</small><h1>Marquee</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Marquee">
{#each Array(5) as _,i (i)}
<path d="M{68+i*100} 39V505" stroke-width="81" stroke="var(--wash)"/>
{/each}<path d="M270 33L{u-62} {v}H{u+62}Z" fill="var(--light)" opacity=".55"/><ellipse cx={u} cy={v} rx="62" ry="29" fill="var(--key)" stroke-width="4"/>
</svg>
</figure>
<footer>

<p>Drag the spotlight or choose a pose.</p>
<nav>{#each [[98,168],[270,390],[403,130]] as pt,i (i)}
 <button onclick={()=>pull(pt[0],pt[1])}>{['Left','Low','Right'][i]}</button>
{/each}</nav>
<button aria-pressed={stiff} onclick={()=>stiff=!stiff}>Spring · {stiff?'Firm':'Bouncy'}</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#ede6fc; --ink:#2a1449; --key:#531fad; --on:#f6f3ff; --wash:#bd80ef; --light:#fd7137;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "a" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(0,1.5fr) minmax(290px,1fr);grid-template-areas:"a h" "a c"}}
   header{text-align:center}figure{background:var(--soft);clip-path:polygon(6% 0,100% 0,100% 94%,94% 100%,0 100%,0 6%)}footer{border-block:1px dashed;padding:20px 0}small{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}
  nav button{min-height:62px}footer>button{border-radius:80px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
