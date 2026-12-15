<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  import {linear} from 'svelte/easing';
  let landing=$state(460),height=$state(310);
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
<header><small>Mouse</small><h1>Pounce</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Pounce">
<path d="M20 475H520" stroke-width="9"/>
<path d="M72 435Q{(72+landing)/2} {435-2*height} {landing} 435" stroke-dasharray="4 10" stroke-width="5" opacity=".7"/>
<path d="M{landing-45} 473l81 -62v62Z" fill="var(--light)" stroke-width="4"/>
<g transform={arc(t)}>
<ellipse rx="52" ry="33" fill="var(--key)" stroke-width="4"/><circle cx="27" cy="-26" r="22" fill="var(--light)" stroke-width="4"/><circle cx="43" cy="-5" r="6" fill="var(--on)"/><path d="M-48 5Q-64 39 -43 41" stroke-width="6"/>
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
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --light:#e9c889;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:1fr minmax(280px,.62fr);grid-template-areas:"h h" "a c"}}
   article{padding:clamp(18px,2.4vw,48px);border:1px solid var(--line);border-radius:12px;background:var(--soft);box-shadow:0 18px 40px #0002}figure{background:var(--paper)}header{border-bottom:1px solid;padding-bottom:12px}button{border-radius:4px}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}
  button:first-child{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
