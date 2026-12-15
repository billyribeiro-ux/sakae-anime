<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let mix=$state(50);
  import { animate, stagger } from 'animejs';
  import type { Attachment } from 'svelte/attachments';
  const turn:Attachment<HTMLDivElement>=stage=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const spin=animate(stage.querySelectorAll('i'),{
      rotate: {from:-50,to:66},
      duration:2753, delay:stagger(61),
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
  <header><span>Optical engines</span><span>02 / 05</span></header>
  <figure style:--mix={mix}><div {@attach turn}>{#each Array(18) as _, k (k)}<i style:--k={k}></i>{/each}</div></figure>
  <h1>Foil</h1>
  <footer><label for="dial">Inclination</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #fff4e7 l c h);background:oklch(from #321358 l c h);--hot:oklch(from #efa1dc l c h)}
 h1 {font:730 clamp(2rem,22vw,13rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;position:relative;isolation:isolate;padding:5dvh 6vw;grid-template-rows:auto 1fr auto auto;gap:1rem}figure{height:53vh}h1{text-align:right}
 @media(min-width:860px){main{grid-template-columns:1fr auto;grid-template-rows:auto 1fr auto}header,figure{grid-column:1/3}figure{height:60dvh}h1{font-size:12.0vw;text-align:left}footer{gap:2rem}}
 figure {perspective:840px}div{position:relative;transform-style:preserve-3d;width:min(67vw,34dvh);aspect-ratio:1;transform:rotateX(calc(1.1deg * var(--mix) - 15deg)) rotateY(-23deg)}
 i{position:absolute;inset:0;border:clamp(2px,.48vw,8px) solid currentColor;border-radius:16%;translate:0 0 calc((var(--k) - 8) * 8px);scale:calc(1 - var(--k) * 0.041)}
 i:nth-child(4n+2){color:var(--hot)}
 @media(min-width:920px){div{width:min(30vw,46dvh)}}
</style>
