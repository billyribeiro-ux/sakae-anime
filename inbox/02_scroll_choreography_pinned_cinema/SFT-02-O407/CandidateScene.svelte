<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Mist", "Snow line", "Wind from shore"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    const poses=["translate(-12.2%,27%) scale(1.23)", "translateX(-28%)", "translate(14%,12%)"];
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
    <header><small>Sora Journal</small>
      <h1>Sora</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="three distant mountain ridges under a vermilion moon" role="img">
      <g class="layer back"><circle cx="412" cy="228" r="94" fill="var(--spot)"/><path fill="var(--shade)" opacity=".5" d="M-190 418L333 162L577 284L840 160V700H-190Z"/></g>
      <g class="layer middle"><path fill="var(--shade)" d="M-120 384L105 302L178 333L306 229L471 342L705 311V800H-120Z"/>{#each Array.from({length:20},(_,idx)=>idx) as j (j)}
          <path stroke="var(--paper)" opacity=".47" d="M0 0H266" transform={'translate('+(j*57%529-133)+' '+(j*7+290)+')'}/>
        {/each}</g>
      <g class="layer near"><path fill="var(--ink)" d="M-110 299Q180 540 328 442Q520 365 790 312V790H-110Z"/>{#each Array.from({length:5},(_,idx)=>idx) as j (j)}
          <path d="M-23 -8Q-14 -8 0 0Q8 -12 18 -11" fill="none" stroke="var(--ink)" stroke-width="2" transform={'translate('+(186+j*47)+' '+(83+j*20)+')'}/>
        {/each}</g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(94.2% 0.022 95.3); --ink: oklch(26.1% 0.008 31.1); --spot: oklch(52.7% 0.184 30.8); --shade: oklch(60.5% 0.042 150.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:280dvh }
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
    h1 {font-size:15.40vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-5deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}

  @media(min-width:1200px) { header {display:flex;align-items:baseline;justify-content:space-between;gap:1em} header h1 {font-size:9dvh} }
  svg {clip-path:circle(49%)}
</style>
