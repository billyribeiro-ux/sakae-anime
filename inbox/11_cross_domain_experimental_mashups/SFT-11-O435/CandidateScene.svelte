<script lang="ts">
  import '@fontsource-variable/unbounded';
  let mix=$state(50);
  import { gsap } from 'gsap';
  import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
  import type { Attachment } from 'svelte/attachments';
  const route='M-203 0Q-138-254-73 0T57 0T187 0Q243 251 20 166T-203 0Z';
  const convoy:Attachment<SVGSVGElement>=node=>{
    gsap.registerPlugin(MotionPathPlugin);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const ctx=gsap.context(()=>{
      node.querySelectorAll('g').forEach((target,k)=>{
        gsap.to(target,{motionPath:{path:route,autoRotate:true},duration:16,
          repeat:-1,ease:'none'}).progress(k/32);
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
  <header><span>Trajectory charts</span><span>05 / 05</span></header>
  <h1>Whiplash</h1>
  <figure style:--mix={mix}><svg viewBox="-320 -320 640 640" role="img" aria-label="Whiplash flight chart" {@attach convoy}>
     {#each Array(9) as _, j (j)}
       <path d={route} opacity=".38" stroke="currentColor" stroke-width="1.6" fill="none" transform={'rotate('+j*-3+') scale('+(1-j*.06)+')'}/>
     {/each}
     {#each Array(32) as _, k (k)}
       <g fill={k%4?'currentColor':'var(--hot)'}><text x="0" y="4" font-size="23">{k%2?"✦":"+"}</text></g>
     {/each}
  </svg></figure>
  <footer><label for="dial">Bearing</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #18100d l c h);background:oklch(from #fa5122 l c h);--hot:oklch(from #fff4a3 l c h)}
 h1 {font:730 clamp(2rem,10.75vw,13rem)/1 'Unbounded Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:5dvh 6vw;gap:20px}
 @media(min-width:890px){main{grid-template-columns:45% 53%;grid-template-rows:auto 1fr auto;align-items:center;padding:6vh 4vw}header{grid-area:1/1}h1{grid-area:2/1;font-size:4.88vw}footer{grid-area:3/1}figure{grid-area:1/2/4/3;height:88dvh}}
 svg{position:absolute;width:100%;height:100%;rotate:calc((var(--mix) - 50)* 2deg)}
</style>
