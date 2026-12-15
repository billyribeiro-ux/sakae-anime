<script lang="ts">
  import '@fontsource-variable/inter';
  let position=$state(387), mass=$state(4);
  let torque=$derived((position-270)*mass-200);
  let tilt=$derived(Math.max(-26,Math.min(26,torque*.043)));
  function set(x:number){position=Math.max(288,Math.min(464,Math.round(x)))}

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      set(x);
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
<header><small>Harvest game</small><h1>Orchard</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Orchard">
<path d="M183 463L270 299L357 463Z" fill="var(--wash)" stroke-width="5"/>
<path d="M92 463H448" stroke-width="9"/>
<g transform="rotate({tilt} 270 299)">
 <path d="M30 299H510" stroke-width="18" stroke-linecap="round"/>
<path d="M92 297v54M187 297v28" stroke-width="8"/><ellipse cx="92" cy="374" rx="37" ry="42" fill="var(--light)" stroke-width="4"/><ellipse cx="187" cy="341" rx="34" ry="39" fill="var(--key)" stroke-width="4"/>
 <g transform="translate({position} 286)">
 <rect x="-43" y={-mass*18} width="86" height={mass*18} fill="var(--key)" rx="9" stroke-width="4"/>
 <text x="0" y={-mass*9+7} fill="var(--on)">{mass}</text>
 </g>
</g>
<circle cx="270" cy="299" r="17" stroke-width="5" fill="var(--paper)"/>
</svg>
</figure>
<footer>

<output>{Math.abs(torque)<14?'Balanced!':torque<0?'← Left heavy':'Right heavy →'}</output>
<p>Drag the weight to level the branch.</p>
<label>Position<input type="range" min="288" max="464" bind:value={position}/></label>
<label>Mass · {mass}<input type="range" min="2" max="8" bind:value={mass}/></label>
<button onclick={()=>{mass=4;position=387}}>Reset</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --wash:#f9cc4c; --light:#224fa6;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   article{text-align:center}figure{max-height:55dvh}figure svg{max-height:55dvh}button{border-radius:40px}header{display:flex;align-items:center;justify-content:space-between;gap:12px}h1{font-size:clamp(32px,5vw,64px)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}

  output{font-size:clamp(23px,2.4vw,39px);font-weight:650}
  g{transition:transform .28s cubic-bezier(.24,.7,.33,1.38)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
