<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let mix=$state(50);
  import { gsap } from 'gsap';
  import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
  import type { Attachment } from 'svelte/attachments';
  const route='M-200 0C-200-220 175-216 186-74C202 98-101 253-128 34C-182-248 212-94 212 96C212 255-200 270-200 0Z';
  const convoy:Attachment<SVGSVGElement>=node=>{
    gsap.registerPlugin(MotionPathPlugin);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const ctx=gsap.context(()=>{
      node.querySelectorAll('g').forEach((target,k)=>{
        gsap.to(target,{motionPath:{path:route,autoRotate:true},duration:8,
          repeat:-1,ease:'none'}).progress(k/16);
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
  <header><span>Trajectory charts</span><span>01 / 05</span></header>
  <h1>Bowline</h1>
  <figure style:--mix={mix}><svg viewBox="-320 -320 640 640" role="img" aria-label="Bowline flight chart" {@attach convoy}>
     {#each Array(9) as _, j (j)}
       <path d={route} opacity=".38" stroke="currentColor" stroke-width="1.6" fill="none" transform={'rotate('+j*3+') scale('+(1-j*.06)+')'}/>
     {/each}
     {#each Array(16) as _, k (k)}
       <g fill={k%4?'currentColor':'var(--hot)'}><circle r={k%3?7:17}/></g>
     {/each}
  </svg></figure>
  <footer><label for="dial">Bearing</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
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
main{padding:3vh 6vw 4vh;display:flex;flex-direction:column;justify-content:space-between;gap:2vh}figure{order:-1}header{order:-2;border-bottom:1px solid;padding-block:8px}
 @media(min-width:890px){figure{height:56dvh}h1{font-size:min(17vh,15vw);font-style:italic}}
 svg{position:absolute;width:100%;height:100%;rotate:calc((var(--mix) - 50)* 2deg)}
</style>
