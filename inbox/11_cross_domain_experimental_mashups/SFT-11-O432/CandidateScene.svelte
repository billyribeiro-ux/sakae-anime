<script lang="ts">
  import '@fontsource-variable/archivo';
  let mix=$state(50);
  import { gsap } from 'gsap';
  import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
  import type { Attachment } from 'svelte/attachments';
  const route='M-240 169L-138-186Q-30-276 60-126T218 33L109 173L-27-28L-130 88Z';
  const convoy:Attachment<SVGSVGElement>=node=>{
    gsap.registerPlugin(MotionPathPlugin);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const ctx=gsap.context(()=>{
      node.querySelectorAll('g').forEach((target,k)=>{
        gsap.to(target,{motionPath:{path:route,autoRotate:true},duration:10,
          repeat:-1,ease:'none'}).progress(k/20);
      });
    },node);
    const sync=()=>ctx.getTweens().forEach((tween:gsap.core.Tween)=>tween.paused(media.matches||document.hidden));
    sync();
    media.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    return ()=>{ctx.revert();media.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
      if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep()};
  };
</script>
<main>
  <header><span>Trajectory charts</span><span>02 / 05</span></header>
  <figure style:--mix={mix}><svg viewBox="-320 -320 640 640" role="img" aria-label="Contour flight chart" {@attach convoy}>
     {#each Array(9) as _, j (j)}
       <path d={route} opacity=".38" stroke="currentColor" stroke-width="1.6" fill="none" transform={'rotate('+j*-9+') scale('+(1-j*.06)+')'}/>
     {/each}
     {#each Array(20) as _, k (k)}
       <g fill={k%4?'currentColor':'var(--hot)'}><rect x="-6" width="12" y="-31" height="62"/></g>
     {/each}
  </svg></figure>
  <h1>Contour</h1>
  <footer><label for="dial">Bearing</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #191b1d l c h);background:oklch(from #eeeade l c h);--hot:oklch(from #df3114 l c h)}
 h1 {font:730 clamp(2rem,13.57vw,13rem)/1 'Archivo Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:4vh 5vw;gap:1rem}figure{border:1px solid color-mix(in oklch,currentColor 23%,transparent);border-radius:50% 50% 0 0}
 @media(min-width:890px){main{padding:5vh 5vw;grid-template-columns:50% 44%;grid-template-rows:auto 1fr auto;justify-content:space-between;align-items:center}figure{grid-area:1/1/4/2;height:90dvh}h1{font-size:6.86vw}}
 svg{position:absolute;width:100%;height:100%;rotate:calc((var(--mix) - 50)* 2deg)}
</style>
