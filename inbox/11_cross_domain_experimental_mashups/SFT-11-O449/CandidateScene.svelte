<script lang="ts">
  import '@fontsource-variable/space-grotesk';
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
        const [x,y]=[Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.32),Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.32)];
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
  <header><span>Mineral works</span><span>04 / 05</span></header>
  <h1>Portico</h1>
  <figure style:--mix={mix}><svg role="img" aria-label="Portico mosaic" viewBox="-250 -250 500 500" {@attach facets}>
   {#each Array(64) as _, k (k)}<path fill={k%2===0 ? 'currentColor':'var(--hot)'} stroke="#eee8dd" stroke-width="5"/>{/each}
  </svg></figure>
  <footer><label for="dial">Dispersion</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #1e231e l c h);background:oklch(from #eee8dd l c h);--hot:oklch(from #9e3828 l c h)}
 h1 {font:730 clamp(2rem,13.57vw,13rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:5dvh 6vw;gap:20px}
 @media(min-width:890px){main{grid-template-columns:45% 53%;grid-template-rows:auto 1fr auto;align-items:center;padding:6vh 4vw}header{grid-area:1/1}h1{grid-area:2/1;font-size:6.86vw}footer{grid-area:3/1}figure{grid-area:1/2/4/3;height:88dvh}}
 svg{height:92%;width:97%;position:absolute;clip-path:inset(0 round 42% 42% 0 0);rotate:0deg}
</style>
