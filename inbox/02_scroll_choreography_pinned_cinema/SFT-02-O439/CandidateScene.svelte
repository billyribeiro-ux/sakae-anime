<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Beacon", "Response", "Lock"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {

    function measure() {
      const bounds=node.getBoundingClientRect();
      progress=Math.min(1,Math.max(0,-bounds.top/Math.max(1,bounds.height-innerHeight)));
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
      button?.removeEventListener('click',advance);
      window.removeEventListener('scroll',measure);
      window.removeEventListener('resize',measure);
    };
  };
</script>

<main {@attach travel}>
  <section style:--p={progress}>
    <header><small>Uplink Journal</small>
      <h1>UPLINK</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="an angled radio telescope with three concentric pulses" role="img">
      <g class="layer back">{#each Array.from({length:23},(_,idx)=>idx) as j (j)}
          <path d="M0 0H600" stroke="var(--shade)" transform={'translate(0 '+(j*25+25)+')'}/>
        {/each}</g>
      <g class="layer middle">{#each Array.from({length:5},(_,idx)=>idx) as j (j)}
          <path d="M33 178Q299 381 428 588" transform={'translate('+(29+j*55)+' '+(-42-j*48)+')'} fill="none" stroke={j%2?'var(--ink)':'var(--spot)'} stroke-width="7"/>
        {/each}</g>
      <g class="layer near"><path d="M65 165Q56 548 433 490ZM214 452L120 600H309Z" fill="var(--ink)"/><path d="M229 338L360 184" stroke="var(--ink)" stroke-width="16"/><circle cx="360" cy="184" r="23" fill="var(--spot)"/></g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(18.4% 0.052 270.5); --ink: oklch(92.7% 0.035 273.3); --spot: oklch(72.2% 0.145 275.2); --shade: oklch(58.8% 0.175 274.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:310dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"h" "s" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:auto minmax(0,1fr) auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  header { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(23.33vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"h s" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:10.83vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-9deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    @supports (animation-timeline:scroll()) {
      @keyframes backPan { to { transform:translate(0%,6%) rotate(0deg) scale(1.1) } }
      .back { animation:backPan linear both; animation-timeline:scroll(root); animation-range:0% 100% }
      @keyframes middlePan { to { transform:translate(8%,-8%) rotate(0deg) scale(1) } }
      .middle { animation:middlePan linear both; animation-timeline:scroll(root); animation-range:11% 100% }
      @keyframes nearPan { to { transform:translate(0%,0%) rotate(7deg) scale(1) } }
      .near { animation:nearPan linear both; animation-timeline:scroll(root); animation-range:22% 100% }
    }
  }
  svg {clip-path:inset(0 round 4%)}
</style>
