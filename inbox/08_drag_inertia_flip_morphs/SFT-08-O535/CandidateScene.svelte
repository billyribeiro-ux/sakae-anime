<script lang="ts">
  import '@fontsource-variable/inter';
  const initial=[3, 1, 3, 2, 0, 2, 1, 3, 1];
  let cells=$state([...initial]);
  let done=$derived(cells.every(a=>a===0));
  let prev=-1;
  function turn(i:number){cells[i]=(cells[i]+1)%4}

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      const col=Math.floor(x/180),row=Math.floor(y/180);
      if(col<0||col>2||row<0||row>2)return;
      const i=row*3+col;
      if(i!==prev)turn(i);
      prev=i;
    }
    function start(e:PointerEvent){
      if(active!==-1)return;
      active=e.pointerId;
      el.setPointerCapture(active);

      move(e);
    }
    function end(e:PointerEvent){
      if(e.pointerId!==active)return;
      active=-1;prev=-1;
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
<header><small>Daybreak</small><h1>Morning</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Morning">
{#each cells as angle,i (i)}
<g transform="translate({90+i%3*180} {90+Math.floor(i/3)*180})">
<path d="M-86 -86H86V86H-86Z" stroke-width="2" fill="var(--soft)"/>
 <g transform="rotate({angle*90})">
 <circle cy="-6" r="45" fill="var(--light)"/><path d="M-85 0Q0 -28 85 0V85H-85Z" fill="var(--key)"/>
 <path stroke="var(--paper)" d="M-62 -55l7 -7" stroke-width="11" stroke-linecap="round"/>
 </g>
</g>
{/each}
</svg>
</figure>
<footer>

<p>{done?'Aligned!':'Turn the tiles. Put every dot at top left.'}</p>
<section>
{#each cells as a,i (i)}<button aria-label={'Rotate tile '+(i+1)} aria-pressed={a===0} onclick={()=>turn(i)}>{i+1} ↻</button>{/each}
</section>
<button onclick={()=>cells=[...initial]}>Restart</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#f9cf32; --ink:#152126; --key:#172323; --on:#f9df52; --light:#1160c4;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   header{text-align:center}figure{background:var(--soft);clip-path:polygon(6% 0,100% 0,100% 94%,94% 100%,0 100%,0 6%)}footer{border-block:1px dashed;padding:20px 0}small{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}
  section{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}g{transition:transform .22s ease-out}
  figure{border-radius:0;clip-path:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
