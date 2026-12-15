<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let mix=$state(50);
  import { animate, stagger } from 'animejs';
  import type { Attachment } from 'svelte/attachments';
  const turn:Attachment<HTMLDivElement>=stage=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const spin=animate(stage.querySelectorAll('i'),{
      rotate: {from:-68,to:85},
      duration:3206, delay:stagger(77),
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
  <header><span>Optical engines</span><span>03 / 05</span></header>
  <h1>Horizon</h1>
  <figure style:--mix={mix}><div {@attach turn}>{#each Array(21) as _, k (k)}<i style:--k={k}></i>{/each}</div></figure>
  <footer><label for="dial">Inclination</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f4efd7 l c h);background:oklch(from #111513 l c h);--hot:oklch(from #ff803a l c h)}
 h1 {font:400 clamp(2rem,14.0vw,13rem)/1 'Instrument Serif',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:flex;flex-direction:column;gap:3vh;justify-content:space-between;padding:4vh 6vw}h1{text-transform:uppercase}footer{border-top:2px solid;padding-top:2vh}
 @media(min-width:900px){main{display:grid;grid-template-columns:46% 50%;grid-template-rows:auto 1fr auto;align-items:center;justify-content:space-between}figure{grid-area:1/2/4/3;height:90dvh;border-left:1px solid}h1{font-size:7.29vw}}
 figure {perspective:840px}div{position:relative;transform-style:preserve-3d;width:min(67vw,34dvh);aspect-ratio:1;transform:rotateX(calc(1.1deg * var(--mix) - 15deg)) rotateY(8deg)}
 i{position:absolute;inset:0;border:clamp(2px,.48vw,8px) solid currentColor;border-radius:50% 50% 0 0;translate:0 0 calc((var(--k) - 9) * 8px);scale:calc(1 - var(--k) * 0.022)}
 i:nth-child(4n+2){color:var(--hot)}
 @media(min-width:920px){div{width:min(30vw,46dvh)}}
</style>
