<script lang="ts">
  import '@fontsource-variable/newsreader';
  let mix=$state(50);
  import { Delaunay } from 'd3';
  import type { Attachment } from 'svelte/attachments';
  const facets:Attachment<SVGSVGElement>=sheet=>{
    const cells=Array.from(sheet.querySelectorAll('path'));
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    const paint=(time:number)=>{
      const t=rest.matches?0:time*.0004;
      const points:[number,number][]=cells.map((_,k)=>{
        const a=k*2.39996+t*(k%3+1)*.33;
        const r=(113+mix*.68)*(.46+Math.cos(k*1.76+t)*.39);
        const [x,y]=[Math.cos(a*3)*.2+Math.cos(a),Math.sin(a)];
        return [x*r,y*r];
      });
      const voronoi=Delaunay.from(points).voronoi([-245,-245,245,245]);
      cells.forEach((cell,k)=>{
        cell.setAttribute('d',voronoi.renderCell(k)??'');
        cell.style.opacity=String(.24+.72*Math.abs(Math.cos(.38*k+t)));
      });
      if(!rest.matches&&!document.hidden)frame=requestAnimationFrame(paint);
    };
    const sync=()=>{cancelAnimationFrame(frame);paint(performance.now())};
    const dial=sheet.closest('main')?.querySelector('input');
    dial?.addEventListener('change',sync);
    rest.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    frame=requestAnimationFrame(paint);
    return ()=>{cancelAnimationFrame(frame);rest.removeEventListener('change',sync);
      dial?.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)};
  };
</script>
<main>
  <header><span>Mineral works</span><span>01 / 05</span></header>
  <figure style:--mix={mix}><svg role="img" aria-label="Patina II mosaic" viewBox="-250 -250 500 500" {@attach facets}>
   {#each Array(41) as _, k (k)}<path fill={k%2===0 ? 'currentColor':'var(--hot)'} stroke="#131317" stroke-width="4"/>{/each}
  </svg></figure>
  <h1>Patina II</h1>
  <footer><label for="dial">Dispersion</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f7d692 l c h);background:oklch(from #131317 l c h);--hot:oklch(from #d1a57c l c h)}
 h1 {font:570 clamp(2rem,11.67vw,13rem)/1 'Newsreader Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:4vh 5vw;gap:1rem}figure{border:1px solid color-mix(in oklch,currentColor 23%,transparent);border-radius:50% 50% 0 0}
 @media(min-width:890px){main{padding:5vh 5vw;grid-template-columns:50% 44%;grid-template-rows:auto 1fr auto;justify-content:space-between;align-items:center}figure{grid-area:1/1/4/2;height:90dvh}h1{font-size:6.44vw}}
 svg{height:92%;width:97%;position:absolute;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);rotate:0deg}
</style>
