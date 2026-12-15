<script lang="ts">
  import '@fontsource-variable/fraunces';
  import Lenis from 'lenis';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Dormancy", "The first root", "Unfolding"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    const smooth=new Lenis({ autoRaf:false,lerp:.11,smoothWheel:!rest.matches });
    let cancel: (()=>void) | undefined;
    let live=true;
    void import('tempus').then(({default:clock})=>{
      if(!live){
        if(!clock.inspect().length)clock.pause();
        return;
      }
      clock.play();
      const off=clock.add(({time})=>{if(!document.hidden)smooth.raf(time)});
      cancel=()=>{
        off?.();
        if(!clock.inspect().length) clock.pause();
      };
    });
    function measure() {
      const bounds=node.getBoundingClientRect();
      progress=Math.min(1,Math.max(0,-bounds.top/Math.max(1,bounds.height-innerHeight)));
    }
    const button=node.querySelector('button');
    function advance() {
      const next=act===0?.5:act===1?1:0;
      const top=scrollY+node.getBoundingClientRect().top+next*(node.clientHeight-innerHeight);
      smooth.scrollTo(top,{immediate:rest.matches});
    }
    button?.addEventListener('click',advance);
    window.addEventListener('scroll',measure,{passive:true});
    window.addEventListener('resize',measure);
    measure();
    return ()=>{
      live=false;
      cancel?.();
      smooth.destroy();
      button?.removeEventListener('click',advance);
      window.removeEventListener('scroll',measure);
      window.removeEventListener('resize',measure);
    };
  };
</script>

<main {@attach travel}>
  <section style:--p={progress}>
    <svg viewBox="0 0 600 600" aria-label="a sprouting seed sending roots into a field of moss" role="img">
      <g class="layer back"><circle cx="300" cy="300" r="245" stroke="var(--ink)" fill="none" stroke-width="1.4"/><circle cx="300" cy="300" r="201" fill="var(--shade)" opacity=".32"/></g>
      <g class="layer middle">{#each Array.from({length:23},(_,idx)=>idx) as j (j)}
          <path d="M300 330C210 434 410 448 280 619" stroke="var(--spot)" stroke-width="2.5" fill="none" transform={'rotate('+(j*4-44)+' 300 300)'}/>
        {/each}</g>
      <g class="layer near"><path d="M300 315Q96 314 87 109Q270 126 300 315Z" fill="var(--spot)"/><path d="M300 315Q523 269 530 64Q311 164 300 315Z" fill="var(--ink)"/><circle cx="300" cy="314" r="36" fill="var(--shade)"/></g>
    </svg>
    <article><small>Germinal Journal</small>
      <h1>Germinal</h1>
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
  main { --paper: oklch(21.1% 0.030 176.3); --ink: oklch(94.7% 0.050 125.8); --spot: oklch(82.2% 0.154 129.6); --shade: oklch(59.4% 0.086 169.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:295dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"s" "h" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:minmax(0,1fr) auto auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  article { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(18.10vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"s h" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:8.41vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-5deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    .back {transform:translate(calc(var(--p)*4%),calc(var(--p)*3%)) rotate(calc(var(--p)*10deg)) scale(calc(1 + var(--p)*0.15))}
    .middle {transform:rotate(calc(var(--p)*2deg)) scale(calc(1 + var(--p)*0.17))}
    .near {transform:rotate(calc(var(--p)*-3deg)) scale(calc(1 + var(--p)*0.08))}
  }
  @media(min-width:1200px) { article { align-self:start;text-align:right;padding-block:6dvh } }
  svg {clip-path:circle(49%)}
  h1 {font-style:italic}
</style>
