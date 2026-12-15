<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {Spring} from 'svelte/motion';
  import {prefersReducedMotion} from 'svelte/motion';
  let stiff=$state(false);
  const arm=new Spring({u:227,v:179},{stiffness:.13,damping:.5});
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
<header><small>Puppet</small><h1>Long neck</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Long neck">
<path d="M86 523Q270 255 454 523Z" fill="var(--wash)" stroke-width="6"/><path d="M270 423Q{u} 370 {u} {v}" stroke="var(--key)" stroke-width="67"/>
<g transform="translate({u} {v})"><circle r="57" fill="var(--key)" stroke-width="5"/><path d="M-17 -13v14M17 -13v14M-20 14Q0 35 20 14" stroke-width="7" stroke="var(--on)"/></g>
</svg>
</figure>
<footer>

<p>Drag the puppet or choose a pose.</p>
<nav>{#each [[98,168],[270,390],[403,130]] as pt,i (i)}
 <button onclick={()=>pull(pt[0],pt[1])}>{['Left','Low','Right'][i]}</button>
{/each}</nav>
<button aria-pressed={stiff} onclick={()=>stiff=!stiff}>Spring · {stiff?'Firm':'Bouncy'}</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --wash:#92a2a8; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:1000px){article{grid-template-columns:minmax(230px,.65fr) minmax(330px,1.5fr) minmax(245px,.7fr);grid-template-areas:"h a c";gap:14px}}
   figure{background:radial-gradient(circle,var(--soft) 68%,transparent 68.1%)}header{border-left:8px solid var(--key);padding-left:15px}h1{font-size:clamp(30px,4vw,48px)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}
  nav button{min-height:62px}footer>button{border-radius:80px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
