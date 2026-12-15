<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import Lenis from 'lenis';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["House lights", "Intermission", "Exit aisle"];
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
    <header><small>Cinema Journal</small>
      <h1>Cinema</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="a velvet cinema with floating dust in the light of the projector" role="img">
      <g class="layer back"><path d="M0 0H600V600H0Z" fill="var(--shade)"/><path d="M70 79L540 111V393L70 404Z" fill="var(--ink)"/></g>
      <g class="layer middle"><path d="M43 81L742 134L526 397H43Z" fill="var(--spot)" opacity=".37"/>{#each Array.from({length:96},(_,idx)=>idx) as j (j)}
          <circle cx={j*291%567} cy={j*131%423} r={1+j%4} fill="var(--ink)" opacity=".8"/>
        {/each}</g>
      <g class="layer near">{#each Array.from({length:44},(_,idx)=>idx) as j (j)}
          <path d="M-47 46V-5Q0 -27 47 -5V46Z" fill={j%3?'var(--paper)':'var(--spot)'} stroke="var(--shade)" stroke-width="4" transform={'translate('+(j%11*92-200)+' '+(385+Math.floor(j/11)*65)+')'}/>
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
  main { --paper: oklch(18.6% 0.047 302.1); --ink: oklch(90.7% 0.036 49.2); --spot: oklch(61.3% 0.204 17.4); --shade: oklch(44.3% 0.115 299.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:340dvh }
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
    section {grid-template-areas:"h s" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:14.44vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:3deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    .back {transform:scale(calc(1 + var(--p)*0.16))}
    .middle {transform:translate(calc(var(--p)*2%),calc(var(--p)*8%)) rotate(calc(var(--p)*-5deg))}
    .near {transform:translate(calc(var(--p)*4%),calc(var(--p)*16%)) scale(calc(1 + var(--p)*0.18))}
  }
  @media(min-width:1200px) { header { align-self:end;text-align:left;padding-block:6dvh } }
  svg {clip-path:inset(0 round 4%)}
</style>
