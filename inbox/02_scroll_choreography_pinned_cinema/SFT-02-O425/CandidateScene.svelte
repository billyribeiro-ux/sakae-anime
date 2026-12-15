<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Raw plate", "Roll", "Polish"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    const poses=["translate(0%,0%) rotate(0deg) scale(1.14)", "translate(0%,0%) rotate(165deg) scale(0.92)", "translate(0%,0%) rotate(165deg) scale(0.92)"];
    const layers=Array.from(node.querySelectorAll('.layer'), (el,j)=>{
      const track=el.animate([{ transform:'none' },{transform:poses[j]}],{
        duration:1000,fill:'both',easing:'cubic-bezier(.34,.12,.61,.95)'
      });
      track.pause();
      return track;
    });
    const render=()=>layers.forEach((layer,j)=>{
      layer.currentTime=rest.matches?0:Math.max(0,(progress-j*.09)/(1-j*.09))*1000;
    });
    rest.addEventListener('change',render);
    function measure() {
      const bounds=node.getBoundingClientRect();
      progress=Math.min(1,Math.max(0,-bounds.top/Math.max(1,bounds.height-innerHeight)));
      render();
    }
    const button=node.querySelector('button');
    function advance() {
      const next=act===0?.5:act===1?1:0;
      const top=scrollY+node.getBoundingClientRect().top+next*(node.clientHeight-innerHeight);
      window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    button?.addEventListener('click',advance);
    window.addEventListener('scroll',measure,{passive:true});
    window.addEventListener('resize',measure);
    measure();
    return ()=>{
      rest.removeEventListener('change',render);
      layers.forEach(layer=>layer.cancel());
      button?.removeEventListener('click',advance);
      window.removeEventListener('scroll',measure);
      window.removeEventListener('resize',measure);
    };
  };
</script>

<main {@attach travel}>
  <section style:--p={progress}>
    <svg viewBox="0 0 600 600" aria-label="a coiled metal ribbon with a traveling highlight" role="img">
      <g class="layer back"><rect x="67" y="42" width="466" height="516" rx="242" fill="var(--shade)"/></g>
      <g class="layer middle">{#each Array.from({length:24},(_,idx)=>idx) as j (j)}
          <ellipse cx={300+128*Math.sin(j*.31)} cy={82+j*19} rx="115" ry="61" stroke="var(--paper)" fill="var(--ink)" stroke-width="5"/>
        {/each}</g>
      <g class="layer near">{#each Array.from({length:12},(_,idx)=>idx) as j (j)}
          <ellipse cx={298+128*Math.sin(j*.62)} cy={82+j*38} rx="57" ry="29" stroke="var(--spot)" stroke-width="7" fill="none"/>
        {/each}</g>
    </svg>
    <article><small>Reflex Journal</small>
      <h1>Reflex</h1>
      <p>{acts[act]}</p>
    </article>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(90.4% 0.041 214.1); --ink: oklch(27.2% 0.071 281.8); --spot: oklch(45.2% 0.203 307.0); --shade: oklch(54.4% 0.072 257.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:280dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"s" "h" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:minmax(0,1fr) auto auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  article { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(21.54vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"s h" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:10.00vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:7deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}

  @media(min-width:1200px) { article { align-self:start;text-align:right;padding-block:6dvh } }
  svg {clip-path:inset(0 round 4%)}
</style>
