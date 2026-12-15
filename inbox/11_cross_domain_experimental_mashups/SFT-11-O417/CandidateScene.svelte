<script lang="ts">
  import '@fontsource-variable/archivo';
  let mix=$state(50);
  import { line, curveBasis } from 'd3-shape';
  import { createNoise3D } from 'simplex-noise';
  import type { Attachment } from 'svelte/attachments';
  const trace:Attachment<SVGSVGElement>=sheet=>{
    const lines=Array.from(sheet.querySelectorAll('path'));
    let seed=788;
    const noise=createNoise3D(()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
    const path=line().curve(curveBasis);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0, drift=50;
    const draw=(now:number)=>{
      const t=media.matches?0:now*.00068;
      drift+= (mix-drift)*(media.matches?1:.09);
      lines.forEach((node,j)=>{
        const dots:[number,number][]=[];
        for(let x=-320;x<=320;x+=10){
          const hill=Math.cos(Math.hypot(x*.032,j-13)-t*1.6);
          const grain=noise(x*.008,j*.08,t*.33);
          dots.push([x,(j-13)*13+(hill+grain*.71)*(18+drift*.84)]);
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
  <header><span>Field recordings</span><span>02 / 05</span></header>
  <h1>Ringside</h1>
  <figure style:--mix={mix}><svg {@attach trace} role="img" aria-label="Layered elevation study" viewBox="-280 -280 560 560">
    <circle r="87" cy="-163" cx="-62" fill="var(--hot)"/>
    {#each Array(27) as _, j (j)}<path fill="none" stroke={j%5?"currentColor":"var(--hot)"} stroke-width={j%5?1.7:4}/>{/each}
  </svg></figure>
  <footer><label for="dial">Relief</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #191b1d l c h);background:oklch(from #eeeade l c h);--hot:oklch(from #df3114 l c h)}
 h1 {font:730 clamp(2rem,11.88vw,13rem)/1 'Archivo Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{padding:3vh 6vw 4vh;display:flex;flex-direction:column;justify-content:space-between;gap:2vh}figure{order:-1}header{order:-2;border-bottom:1px solid;padding-block:8px}
 @media(min-width:890px){figure{height:56dvh}h1{font-size:min(17vh,15vw);font-style:italic}}
 svg{position:absolute;width:100%;height:100%;rotate:28deg}
</style>
