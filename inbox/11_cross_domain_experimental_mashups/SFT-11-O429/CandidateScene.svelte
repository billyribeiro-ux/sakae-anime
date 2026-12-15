<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let mix=$state(50);
  import type { Attachment } from 'svelte/attachments';
  const orbit:Attachment<HTMLDivElement>=object=>{
    const idle=matchMedia('(prefers-reduced-motion: reduce)');
    const motion=object.animate(
      [{transform:'rotateX(-11deg) rotateY(-.22turn)'},{transform:'rotateX(12deg) rotateY(.28turn)'},{transform:'rotateX(-11deg) rotateY(.78turn)'}],
      {duration:30900,iterations:Infinity,easing:'linear'}
    );
    const update=()=>{if(idle.matches||document.hidden)motion.pause();else motion.play()};
    update();
    idle.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{motion.cancel();idle.removeEventListener('change',update);
      document.removeEventListener('visibilitychange',update)};
  };
  const name='Taiga　 •　 Taiga　 •　 ';
</script>
<main>
  <header><span>Object studies</span><span>04 / 05</span></header>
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
  <h1>Taiga</h1>
  <footer><label for="dial">Bank angle</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f4f3cf l c h);background:oklch(from #132824 l c h);--hot:oklch(from #d7ef67 l c h)}
 h1 {font:730 clamp(2rem,19.0vw,13rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;align-content:space-between;padding:4vh 5vw;gap:1rem}figure{border:1px solid color-mix(in oklch,currentColor 23%,transparent);border-radius:50% 50% 0 0}
 @media(min-width:890px){main{padding:5vh 5vw;grid-template-columns:50% 44%;grid-template-rows:auto 1fr auto;justify-content:space-between;align-items:center}figure{grid-area:1/1/4/2;height:90dvh}h1{font-size:9.6vw}}
 figure{perspective:900px;container-type:size}
 .rig{--r:min(22cqw,21cqh);transform:rotate(calc((var(--mix) - 40)*.8deg))}
 .drum,.rig{width:calc(2 * var(--r));height:calc(3.6 * var(--r));transform-style:preserve-3d}
 .facet,.lid{position:absolute;inset:0;margin:auto}
 .facet{width:calc(var(--r) * .1335);transform:rotateY(calc(var(--a)*1deg)) translateZ(var(--r));overflow:hidden;
 background:repeating-linear-gradient(#135143 0 10%, #31963d 10% 13%);filter:brightness(calc(.73 + .29 * cos(var(--a)*1deg)))}
 .lid{background:var(--hot);aspect-ratio:1;border-radius:50%;border:6px double currentColor;transform:translateY(-50%) rotateX(90deg);top:0;bottom:auto}
 .bottom{top:100%}
 .facet span{position:absolute;top:34%;white-space:pre;font:730 calc(.55 * var(--r))/1 "Bricolage Grotesque Variable";letter-spacing:-.05em;color:#f4f3cf}
 
</style>
