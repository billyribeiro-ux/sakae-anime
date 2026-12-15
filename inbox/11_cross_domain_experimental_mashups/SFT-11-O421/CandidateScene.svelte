<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let mix=$state(50);
  import { animate, stagger } from 'animejs';
  import type { Attachment } from 'svelte/attachments';
  const turn:Attachment<HTMLDivElement>=stage=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const spin=animate(stage.querySelectorAll('i'),{
      rotate: {from:-32,to:47},
      duration:2300, delay:stagger(45),
      alternate:true,loop:true,autoplay:false,ease:'inOutSine'
    });
    const sync=()=>{if(media.matches||document.hidden)spin.pause();else spin.play()};
    sync();
    media.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    return ()=>{spin.revert();media.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync)};
  };
</script>
<main>
  <header><span>Optical engines</span><span>01 / 05</span></header>
  <figure style:--mix={mix}><div {@attach turn}>{#each Array(15) as _, k (k)}<i style:--k={k}></i>{/each}</div></figure>
  <h1>Kelp</h1>
  <footer><label for="dial">Inclination</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f4f3cf l c h);background:oklch(from #132824 l c h);--hot:oklch(from #d7ef67 l c h)}
 h1 {font:730 clamp(2rem,22vw,13rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:4vh 5vw;gap:1rem}figure{border:1px solid color-mix(in oklch,currentColor 23%,transparent);border-radius:50% 50% 0 0}
 @media(min-width:890px){main{padding:5vh 5vw;grid-template-columns:50% 44%;grid-template-rows:auto 1fr auto;justify-content:space-between;align-items:center}figure{grid-area:1/1/4/2;height:90dvh}h1{font-size:12.0vw}}
 figure {perspective:840px}div{position:relative;transform-style:preserve-3d;width:min(67vw,34dvh);aspect-ratio:1;transform:rotateX(calc(1.1deg * var(--mix) - 15deg)) rotateY(14deg)}
 i{position:absolute;inset:0;border:clamp(2px,.48vw,8px) solid currentColor;border-radius:100% 0;translate:0 0 calc((var(--k) - 7) * 8px);scale:calc(1 - var(--k) * 0.02)}
 i:nth-child(4n+2){color:var(--hot)}
 @media(min-width:920px){div{width:min(30vw,46dvh)}}
</style>
