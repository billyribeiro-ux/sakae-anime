<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let mix=$state(50);
  import { createNoise2D } from 'simplex-noise';
  import type { Attachment } from 'svelte/attachments';
  const stream:Attachment<HTMLCanvasElement>=paper=>{
    const c=paper.getContext('2d');
    if(!c)return;
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    let seed=92,frame=0;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const noise=createNoise2D(random);
    const points=Array.from({length:680},()=>({x:random()*640,y:random()*640}));
    let px=-500,py=0;
    const steer=(e:PointerEvent)=>{
      const r=paper.getBoundingClientRect();
      px=(e.clientX-r.left)*640/r.width;
      py=(e.clientY-r.top)*640/r.height;
    };
    const release=()=>{px=-500};
    const draw=(now:number)=>{
      const t=now*.00019;
      c.globalAlpha=.125;c.fillStyle='#132824';c.fillRect(0,0,640,640);c.globalAlpha=1;
      for(const [i,p] of points.entries()){
        const dx=p.x-px,dy=p.y-py;
        const pull=170/(1400+dx*dx+dy*dy);
        const x=p.x-320,y=p.y-320;
        const force=Math.atan2(x,y)+.33;
        const a=force+noise(p.x*.003+t,p.y*.003)*(mix*.016);
        const vx=3*Math.cos(a)-dx*pull,vy=3*Math.sin(a)-dy*pull;
        c.lineWidth=i%7?1.6:3.7;c.strokeStyle=i%7?'#f4f3cf':'#d7ef67';
        c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+vx*3,p.y+vy*3);c.stroke();
        p.x=(p.x+vx+640)%640;p.y=(p.y+vy+640)%640;
      }
      if(!rest.matches&&!document.hidden)frame=requestAnimationFrame(draw);
    };
    const reset=()=>{
      cancelAnimationFrame(frame);
      c.fillStyle='#132824';c.fillRect(0,0,640,640);
      if(rest.matches){for(let i=0;i<8;i++)draw(0)}else frame=requestAnimationFrame(draw);
    };
    const dial=paper.closest('main')?.querySelector('input');
    const redraw=()=>{if(rest.matches)reset()};
    dial?.addEventListener('change',redraw);
    paper.addEventListener('pointermove',steer);
    paper.addEventListener('pointerleave',release);
    rest.addEventListener('change',reset);
    document.addEventListener('visibilitychange',reset);
    reset();
    return ()=>{cancelAnimationFrame(frame);rest.removeEventListener('change',reset);
      document.removeEventListener('visibilitychange',reset);dial?.removeEventListener('change',redraw);
      paper.removeEventListener('pointermove',steer);paper.removeEventListener('pointerleave',release)};
  };
</script>
<main>
  <header><span>Particle foundry</span><span>02 / 05</span></header>
  <h1>Arbor</h1>
  <figure style:--mix={mix}><canvas width="640" height="640" aria-label="Arbor particles" {@attach stream}></canvas><b aria-hidden="true">Y</b></figure>
  <footer><label for="dial">Turbulence</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f4f3cf l c h);background:oklch(from #132824 l c h);--hot:oklch(from #d7ef67 l c h)}
 h1 {font:730 clamp(2rem,17.6vw,13rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:flex;flex-direction:column;gap:3vh;justify-content:space-between;padding:4vh 6vw}h1{text-transform:uppercase}footer{border-top:2px solid;padding-top:2vh}
 @media(min-width:900px){main{display:grid;grid-template-columns:46% 50%;grid-template-rows:auto 1fr auto;align-items:center;justify-content:space-between}figure{grid-area:1/2/4/3;height:90dvh;border-left:1px solid}h1{font-size:8.2vw}}
 canvas{position:absolute;width:min(100%,46dvh);aspect-ratio:1;clip-path:ellipse(37% 50%)} b{z-index:1;font:700 14vh/1 "Bricolage Grotesque Variable";color:var(--hot);pointer-events:none} @media(min-width:900px){canvas{width:min(100%,58vh)}}
</style>
