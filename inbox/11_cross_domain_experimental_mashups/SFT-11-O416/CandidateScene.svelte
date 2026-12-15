<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let mix=$state(50);
  import { line, curveBasis } from 'd3-shape';
  import { createNoise3D } from 'simplex-noise';
  import type { Attachment } from 'svelte/attachments';
  const trace:Attachment<SVGSVGElement>=sheet=>{
    const lines=Array.from(sheet.querySelectorAll('path'));
    let seed=731;
    const noise=createNoise3D(()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
    const path=line().curve(curveBasis);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0, drift=50;
    const draw=(now:number)=>{
      const t=media.matches?0:now*.00068;
      drift+= (mix-drift)*(media.matches?1:.09);
      lines.forEach((node,j)=>{
        const dots:[number,number][]=[];
        for(let x=-320;x<=320;x+=16){
          const hill=Math.sin(x*.025+j*.17+t)*Math.cos(j*.21+t*.5);
          const grain=noise(x*.008,j*.08,t*.33);
          dots.push([x,(j-13)*16+(hill+grain*.71)*(14+drift*.68)]);
        }
        node.setAttribute('d',path(dots)??'');
      });
      if(!media.matches&&!document.hidden)frame=requestAnimationFrame(draw);
    };
    const refresh=()=>{cancelAnimationFrame(frame);draw(performance.now())};
    const dial=sheet.closest('main')?.querySelector('input');
    dial?.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    media.addEventListener('change',refresh);
    frame=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(frame);media.removeEventListener('change',refresh);
      dial?.removeEventListener('change',refresh);document.removeEventListener('visibilitychange',refresh)};
  };
</script>
<main>
  <header><span>Field recordings</span><span>01 / 05</span></header>
  <h1>Breakwater</h1>
  <figure style:--mix={mix}><svg {@attach trace} role="img" aria-label="Layered elevation study" viewBox="-280 -280 560 560">
    <circle r="185" cy="0" cx="0" fill="var(--hot)"/>
    {#each Array(21) as _, j (j)}<path fill="none" stroke={j%4?"currentColor":"#111513"} stroke-width={j%4?3.4:6.5}/>{/each}
  </svg></figure>
  <footer><label for="dial">Relief</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f4efd7 l c h);background:oklch(from #111513 l c h);--hot:oklch(from #ff803a l c h)}
 h1 {font:400 clamp(2rem,10.5vw,13rem)/1 'Instrument Serif',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:5dvh 6vw;gap:20px}
 @media(min-width:890px){main{grid-template-columns:45% 53%;grid-template-rows:auto 1fr auto;align-items:center;padding:6vh 4vw}header{grid-area:1/1}h1{grid-area:2/1;font-size:5.8vw}footer{grid-area:3/1}figure{grid-area:1/2/4/3;height:88dvh}}
 svg{position:absolute;width:100%;height:100%;rotate:72deg}
</style>
