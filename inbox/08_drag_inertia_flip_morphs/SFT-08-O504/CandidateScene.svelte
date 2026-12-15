<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const stops=[[401,270],[176,185],[354,356]];
  let index=$state(0);
  let spot=$derived(stops[index]);
  let u=$state(166),v=$state(345);
  let caught=$derived(u===spot[0]&&v===spot[1]);
  function put(x:number,y:number){
   if(Math.hypot(x-spot[0],y-spot[1])<30){[u,v]=spot;return}
   u=Math.max(91,Math.min(449,x)); v=Math.max(91,Math.min(449,y));
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      put(x,y);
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
<header><small>Tiny streets</small><h1>Parking bay</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Parking bay">
{#each Array(3) as _,i (i)}
<path d="M40 {83+i*186}H500" stroke-width="97" stroke="var(--wash)"/><path d="M40 {83+i*186}H500" stroke-width="5" stroke-dasharray="19 14"/>
{/each}
{#snippet piece()}
<rect x="-86" y="-42" width="172" height="84" rx="31"/><path d="M-46 -32H27L43 0L27 32H-46Z"/>
{/snippet}
<g transform="translate({spot[0]} {spot[1]})" stroke-width="5" stroke-dasharray="9 8" class="ghost">{@render piece()}</g>
<g transform="translate({u} {v})" class="solid" stroke-width="4">{@render piece()}</g>
</svg>
</figure>
<footer>

<p>{caught?'Locked!':'Drag the car to its outline.'}</p>
<nav aria-label="Move">
 {#each [['←',-21,0],['↑',0,-21],['↓',0,21],['→',21,0]] as dir (dir[0])}
 <button onclick={()=>put(u+Number(dir[1]),v+Number(dir[2]))}>{dir[0]}</button>
 {/each}
</nav>
<button onclick={()=>index=(index+1)%stops.length}>Next mark →</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#1a121f; --ink:#fdeaff; --key:#fab5eb; --wash:#4d344f; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   article{padding:clamp(18px,2.4vw,48px);border:1px solid var(--line);border-radius:12px;background:var(--soft);box-shadow:0 18px 40px #0002}figure{background:var(--paper)}header{border-bottom:1px solid;padding-bottom:12px}button{border-radius:4px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}

  .ghost{fill:none}.solid{fill:var(--key);filter:drop-shadow(0 8px 0 #0003)}
  nav button{font-size:21px}footer>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
