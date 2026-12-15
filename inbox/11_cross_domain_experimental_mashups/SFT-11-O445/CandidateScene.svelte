<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let mix=$state(50);
  import type { Attachment } from 'svelte/attachments';
  import { animate } from 'motion';
  const print:Attachment<HTMLElement>=stack=>{
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const layers=Array.from(stack.querySelectorAll('span'));
    const effects=layers.map((el,j)=>animate(el,{
      rotate:[0,24*Math.sin(j*.3+1),0],
      x:[0,Math.cos(j*.17)*37,0]
    },{duration:5.92,delay:j*.055,repeat:Infinity,ease:'easeInOut'}));
    const sync=()=>effects.forEach(e=>{if(reduce.matches||document.hidden)e.pause();else e.play()});
    sync();
    reduce.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    return ()=>{effects.forEach(e=>e.cancel());reduce.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync)};
  };
</script>
<main>
  <header><span>Overprinting</span><span>05 / 05</span></header>
  <h1>Wavelet</h1>
  <figure style:--mix={mix}><div {@attach print} aria-hidden="true">
      {#each Array(14) as _, k (k)}
        <span style:--j={k}>~</span>
      {/each}
    </div></figure>
  <footer><label for="dial">Registration</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #fff4e7 l c h);background:oklch(from #321358 l c h);--hot:oklch(from #efa1dc l c h)}
 h1 {font:730 clamp(2rem,12.57vw,13rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:flex;flex-direction:column;gap:3vh;justify-content:space-between;padding:4vh 6vw}h1{text-transform:uppercase}footer{border-top:2px solid;padding-top:2vh}
 @media(min-width:900px){main{display:grid;grid-template-columns:46% 50%;grid-template-rows:auto 1fr auto;align-items:center;justify-content:space-between}figure{grid-area:1/2/4/3;height:90dvh;border-left:1px solid}h1{font-size:5.86vw}}
 figure{container-type:size}div{display:grid;place-items:center;width:100%;height:100%;rotate:27deg}
 figure span {grid-area:1/1;color:var(--hot);font:730 min(61cqw,44cqh)/.9 "Rethink Sans Variable",serif;
 letter-spacing:-.077em;translate:0 calc((var(--j) - 6.5) * (.8cqh + var(--mix) * .031cqh));
 -webkit-text-stroke:1px currentColor}
 figure span:nth-child(3n){color:#fff4e7}
 figure span:nth-child(3n+1){color:#321358;-webkit-text-stroke-color:#fff4e7}
</style>
