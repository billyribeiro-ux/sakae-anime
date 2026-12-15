<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Gate seven", "Change lines", "Central station"];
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
    <header><small>Bahn Journal</small>
      <h1>BAHN</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="a train map with three turning points and an express lane" role="img">
      <g class="layer back">{#each Array.from({length:23},(_,idx)=>idx) as j (j)}
          <path d="M0 0H600" stroke="var(--shade)" transform={'translate(0 '+(j*25+25)+')'}/>
        {/each}{#each Array.from({length:18},(_,idx)=>idx) as j (j)}
          <path d="M0 0V600" stroke="var(--shade)" transform={'translate('+(j*35)+' 0)'} />
        {/each}</g>
      <g class="layer middle">{#each Array.from({length:5},(_,idx)=>idx) as j (j)}
          <path stroke={['var(--paper)','var(--spot)','var(--ink)','var(--spot)','var(--ink)'][j]} stroke-width="24" fill="none" transform={'translate('+(j*27-50)+' '+(j*23-43)+')'} d="M-95 454H161Q221 454 221 388V205Q221 130 308 130H700"/>
        {/each}</g>
      <g class="layer near">{#each Array.from({length:3},(_,idx)=>idx) as j (j)}
          <circle cx={101+j*208} cy={j?130:454} r="38" fill="var(--paper)" stroke="var(--ink)" stroke-width="14"/>
        {/each}<path d="M295 317H535L453 245M535 317L453 389" fill="none" stroke="var(--spot)" stroke-width="18"/></g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(96.1% 0.026 92.4); --ink: oklch(19.1% 0.004 264.5); --spot: oklch(59.9% 0.206 31.6); --shade: oklch(47.9% 0.182 265.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:295dvh }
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
    h1 {font-size:13.18vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-5deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    @supports (animation-timeline:scroll()) {
      @keyframes backPan { to { transform:translate(3%,2%) rotate(-4deg) scale(1.1) } }
      .back { animation:backPan linear both; animation-timeline:scroll(root); animation-range:0% 100% }
      @keyframes middlePan { to { transform:translate(-8%,0%) rotate(0deg) scale(1) } }
      .middle { animation:middlePan linear both; animation-timeline:scroll(root); animation-range:11% 100% }
      @keyframes nearPan { to { transform:translate(-8%,0%) rotate(0deg) scale(1) } }
      .near { animation:nearPan linear both; animation-timeline:scroll(root); animation-range:22% 100% }
    }
  }
  @media(min-width:1200px) { header {display:flex;align-items:baseline;justify-content:space-between;gap:1em} header h1 {font-size:9dvh} }
  svg {clip-path:inset(2%)}
</style>
