<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  import {linear} from 'svelte/easing';
  let landing=$state(388),height=$state(214);
  const flight=new Tween(.46,{duration:1200,easing:linear});
  const t=$derived(flight.current);
  function arc(p:number){return 'translate('+(72+(landing-72)*p)+' '+(435-4*height*p*(1-p))+') rotate('+(p*550)+')'}
  async function play(){
   await flight.set(0,{duration:0});
   await flight.set(1,{duration:prefersReducedMotion.current?0:1200});
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      landing=Math.min(470,Math.max(160,Math.round(x)));
      height=Math.min(350,Math.max(80,475-Math.round(y)));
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
<header><small>Acrobat</small><h1>Footwork</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Footwork">
<path d="M30 489Q270 536 510 489" stroke-width="18" stroke="var(--wash)"/>
<path d="M72 435Q{(72+landing)/2} {435-2*height} {landing} 435" stroke-dasharray="4 10" stroke-width="5" opacity=".7"/>
<path d="M37 480H107M{landing-35} 480H{landing+35}" stroke-width="21"/>
<g transform={arc(t)}>
<circle cy="-39" r="20" stroke-width="6" fill="var(--light)"/><path d="M0 -20V10L-33 39M0 10L33 39M-38 -31L0 -8L38 -31" stroke-width="14" stroke-linecap="round"/>
</g>
</svg>
</figure>
<footer>

<p>Drag to shape a flight.</p>
<nav><button onclick={play}>▶　Launch</button><button onclick={()=>void flight.set(.5,{duration:0})}>Apex</button></nav>
<label>Frame {Math.round(100*t)}<input type="range" value={t*100} oninput={e=>void flight.set(+e.currentTarget.value/100,{duration:0})}/></label>
<label>Lift<input type="range" min="80" max="350" bind:value={height}/></label>
</footer>
</article>
</main>

<style>
  main {
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --wash:#e1bf9f; --light:#967650;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   article{text-align:center}figure{max-height:55dvh}figure svg{max-height:55dvh}button{border-radius:40px}header{display:flex;align-items:center;justify-content:space-between;gap:12px}h1{font-size:clamp(32px,5vw,64px)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}
  button:first-child{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
