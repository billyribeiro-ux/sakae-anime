<script lang="ts">
  import '@fontsource-variable/archivo';
  import Lenis from 'lenis';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Offset", "Impression", "Postmarked"];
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
    <header><small>Post Journal</small>
      <h1>POST</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="a sheet of limited-edition stamps beneath a circular cancellation" role="img">
      <g class="layer back"><path d="M42 42H558V558H42Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="18" stroke-dasharray="18 9"/></g>
      <g class="layer middle">{#each Array.from({length:9},(_,idx)=>idx) as j (j)}
          <rect x={62+(j%3)*167} y={62+Math.floor(j/3)*167} width="146" height="146" fill={j%2?'var(--ink)':'var(--spot)'}/>
        {/each}</g>
      <g class="layer near"><circle cx="367" cy="298" r="168" fill="none" stroke="var(--paper)" stroke-width="15"/><path d="M5 397L587 138M5 444L587 186M5 491L587 233" stroke="var(--paper)" stroke-width="13"/></g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:325dvh }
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
    h1 {font-size:13.18vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:7deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    .back {transform:rotate(calc(var(--p)*13deg)) scale(calc(1 + var(--p)*0.04))}
    .middle {transform:rotate(calc(var(--p)*13deg)) scale(calc(1 + var(--p)*0.04))}
    .near {transform:translate(calc(var(--p)*-15%),calc(var(--p)*7%)) rotate(calc(var(--p)*-36deg)) scale(calc(1 + var(--p)*-0.09))}
  }
  @media(min-width:1200px) { header { align-self:end;text-align:left;padding-block:6dvh } }
  svg {clip-path:inset(2%)}
</style>
