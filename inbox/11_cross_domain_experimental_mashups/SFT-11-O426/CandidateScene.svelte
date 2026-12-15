<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let mix=$state(50);
  import type { Attachment } from 'svelte/attachments';
  const orbit:Attachment<HTMLDivElement>=object=>{
    const idle=matchMedia('(prefers-reduced-motion: reduce)');
    const motion=object.animate(
      [{transform:'rotateX(-11deg) rotateY(-.22turn)'},{transform:'rotateX(12deg) rotateY(.28turn)'},{transform:'rotateX(-11deg) rotateY(.78turn)'}],
      {duration:24000,iterations:Infinity,easing:'linear'}
    );
    const update=()=>{if(idle.matches||document.hidden)motion.pause();else motion.play()};
    update();
    idle.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{motion.cancel();idle.removeEventListener('change',update);
      document.removeEventListener('visibilitychange',update)};
  };
  const name='Opaline　 •　 Opaline　 •　 ';
</script>
<main>
  <header><span>Object studies</span><span>01 / 05</span></header>
  <h1>Opaline</h1>
  <figure style:--mix={mix}><div class="rig">
      <div class="drum" {@attach orbit}>
        {#each Array(48) as _, k (k)}
          <div class="facet" style:--a={k*7.5}>
            <span style:left={-k*100+'%'}>{name}</span>
          </div>
        {/each}
        <div class="lid"></div><div class="lid bottom"></div>
      </div>
    </div></figure>
  <footer><label for="dial">Bank angle</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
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
 figure{perspective:900px;container-type:size}
 .rig{--r:min(22cqw,25cqh);transform:rotate(calc((var(--mix) - 40)*.8deg))}
 .drum,.rig{width:calc(2 * var(--r));height:calc(2.4 * var(--r));transform-style:preserve-3d}
 .facet,.lid{position:absolute;inset:0;margin:auto}
 .facet{width:calc(var(--r) * .1335);transform:rotateY(calc(var(--a)*1deg)) translateZ(var(--r));overflow:hidden;
 background:linear-gradient(#e3b7fd,#782fd7 32%,#4637bb 60%,#fa3434);filter:brightness(calc(.73 + .29 * cos(var(--a)*1deg)))}
 .lid{background:var(--hot);aspect-ratio:1;border-radius:50%;border:6px double currentColor;transform:translateY(-50%) rotateX(90deg);top:0;bottom:auto}
 .bottom{top:100%}
 .facet span{position:absolute;top:34%;white-space:pre;font:730 calc(.55 * var(--r))/1 "Rethink Sans Variable";letter-spacing:-.05em;color:#fff4e7}
  .rig{--r:min(28cqw,25cqh);transform:rotate(calc(var(--mix)*1deg - 70deg))} .facet{background:linear-gradient(#e3b7fd 4%,#d53f55 20%,#812747 52%,#7636d5 84%,#d1c5ff)}
</style>
