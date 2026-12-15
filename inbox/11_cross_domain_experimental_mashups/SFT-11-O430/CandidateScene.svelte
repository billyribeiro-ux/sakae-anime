<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let mix=$state(50);
  import type { Attachment } from 'svelte/attachments';
  const orbit:Attachment<HTMLDivElement>=object=>{
    const idle=matchMedia('(prefers-reduced-motion: reduce)');
    const motion=object.animate(
      [{transform:'rotateX(-11deg) rotateY(-.22turn)'},{transform:'rotateX(12deg) rotateY(.28turn)'},{transform:'rotateX(-11deg) rotateY(.78turn)'}],
      {duration:33200,iterations:Infinity,easing:'linear'}
    );
    const update=()=>{if(idle.matches||document.hidden)motion.pause();else motion.play()};
    update();
    idle.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{motion.cancel();idle.removeEventListener('change',update);
      document.removeEventListener('visibilitychange',update)};
  };
  const name='Aether　 •　 Aether　 •　 ';
</script>
<main>
  <header><span>Object studies</span><span>05 / 05</span></header>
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
  <h1>Aether</h1>
  <footer><label for="dial">Bank angle</label><input id="dial" type="range" min="0" max="100" bind:value={mix}/></footer>
</main>
<style>
 main {font:500 13px/1.35 system-ui;min-height:100dvh;overflow:clip;color:oklch(from #f4efd7 l c h);background:oklch(from #111513 l c h);--hot:oklch(from #ff803a l c h)}
 h1 {font:400 clamp(2rem,17.5vw,13rem)/1 'Instrument Serif',serif;letter-spacing:-.062em;margin:0}
 header,footer {display:flex;align-items:center;justify-content:space-between;gap:1em}
 header {font:500 11px/1.4 monospace;letter-spacing:.096em;text-transform:uppercase}
 figure {position:relative;isolation:isolate;display:grid;place-items:center;margin:0;height:47dvh;min-width:0}
 input {min-height:48px;min-width:48px;width:min(42vw,225px);accent-color:currentColor;cursor:pointer}
 input:focus-visible {outline:3px solid currentColor;outline-offset:3px}
 @media(hover: hover) and (pointer: fine){ input:hover{accent-color:var(--hot)} }
main{display:grid;position:relative;isolation:isolate;padding:5dvh 6vw;grid-template-rows:auto 1fr auto auto;gap:1rem}figure{height:53vh}h1{text-align:right}
 @media(min-width:860px){main{grid-template-columns:1fr auto;grid-template-rows:auto 1fr auto}header,figure{grid-column:1/3}figure{height:60dvh}h1{font-size:9.67vw;text-align:left}footer{gap:2rem}}
 figure{perspective:900px;container-type:size}
 .rig{--r:min(22cqw,20cqh);transform:rotate(calc((var(--mix) - 40)*.8deg))}
 .drum,.rig{width:calc(2 * var(--r));height:calc(3 * var(--r));transform-style:preserve-3d}
 .facet,.lid{position:absolute;inset:0;margin:auto}
 .facet{width:calc(var(--r) * .1335);transform:rotateY(calc(var(--a)*1deg)) translateZ(var(--r));overflow:hidden;
 background:linear-gradient(#b43014 0 26%,#151315 26% 65%,#fd6821 65% 77%,#923611 77%);filter:brightness(calc(.73 + .29 * cos(var(--a)*1deg)))}
 .lid{background:var(--hot);aspect-ratio:1;border-radius:50%;border:6px double currentColor;transform:translateY(-50%) rotateX(90deg);top:0;bottom:auto}
 .bottom{top:100%}
 .facet span{position:absolute;top:34%;white-space:pre;font:400 calc(.55 * var(--r))/1 "Instrument Serif";letter-spacing:-.05em;color:#f4efd7}
  .rig{--r:min(28cqw,24cqh);transform:rotate(calc(var(--mix)*1deg - 16deg))}
</style>
