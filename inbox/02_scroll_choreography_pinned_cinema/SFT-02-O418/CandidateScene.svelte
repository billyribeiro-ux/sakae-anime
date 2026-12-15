<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Flowering", "Orchard", "First fruit"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    const poses=["translate(0%,0%) rotate(0deg) scale(1.05)", "translate(0%,0%) rotate(-7deg) scale(1.1)", "translate(0%,2%) rotate(-3deg) scale(1.04)"];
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
    <header><small>Ripen Journal</small>
      <h1>Ripen</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="citrus fruit suspended from a branching stem" role="img">
      <g class="layer back"><path d="M38 26Q161 202 631 172M323 177L262 354M463 176L431 434" fill="none" stroke="var(--ink)" stroke-width="12"/></g>
      <g class="layer middle">{#each Array.from({length:6},(_,idx)=>idx) as j (j)}
          <path d="M0 0Q-79 -161 95 -114Q139 -6 0 0Z" fill={j%2?'var(--shade)':'var(--spot)'} transform={'translate('+(86+j*74)+' '+(82+j*24)+') rotate('+(j%2?173:28)+')'}/>
        {/each}</g>
      <g class="layer near"><circle cx="222" cy="339" r="131" fill="var(--ink)"/><circle cx="423" cy="425" r="129" fill="var(--spot)"/><ellipse cx="466" cy="388" rx="25" ry="47" fill="var(--paper)" opacity=".6"/></g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(88.0% 0.054 117.8); --ink: oklch(32.3% 0.055 144.2); --spot: oklch(53.5% 0.157 34.7); --shade: oklch(60.9% 0.113 132.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:355dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"h" "s" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:auto minmax(0,1fr) auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  header { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(24.00vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"h h" "s s" "f f";grid-template-columns:1fr 1fr; grid-template-rows:auto minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:13.45vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:3deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}

  @media(min-width:1200px) { header {display:flex;align-items:baseline;justify-content:space-between;gap:1em} header h1 {font-size:9dvh} }
  svg {clip-path:polygon(0 19%,100% 0,100% 81%,0 100%)}
  h1 {font-style:italic}
</style>
