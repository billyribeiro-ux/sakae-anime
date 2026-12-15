<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Terminal", "Overload", "Reset"];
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
    <header><small>Blitz Journal</small>
      <h1>BLITZ</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="a fractured voltage insignia on an industrial grille" role="img">
      <g class="layer back">{#each Array.from({length:19},(_,idx)=>idx) as j (j)}
          <path d="M-240 0L812 266" transform={'translate(0 '+(j*48-248)+')'} stroke="var(--ink)" stroke-width="26"/>
        {/each}</g>
      <g class="layer middle"><path d="M450 -20L42 334H269L114 660L567 215H321Z" stroke="var(--paper)" stroke-width="12" fill="var(--spot)"/></g>
      <g class="layer near"><path d="M-21 329L649 289" stroke="var(--shade)" stroke-width="32"/></g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(44.2% 0.246 286.2); --ink: oklch(99.6% 0.020 106.8); --spot: oklch(96.6% 0.194 111.1); --shade: oklch(63.6% 0.236 1.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
  h1 {font:inherit; font-size:min(18.26vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"h h" "s s" "f f";grid-template-columns:1fr 1fr; grid-template-rows:auto minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:8.48vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:7deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    @supports (animation-timeline:scroll()) {
      @keyframes backPan { to { transform:translate(31.3%,8%) scale(1.23) } }
      .back { animation:backPan linear both; animation-timeline:scroll(root); animation-range:0% 100% }
      @keyframes middlePan { to { transform:translate(8%,29.9%) rotate(-26deg) } }
      .middle { animation:middlePan linear both; animation-timeline:scroll(root); animation-range:11% 100% }
      @keyframes nearPan { to { transform:translate(-8%,-33%) scale(1.48) } }
      .near { animation:nearPan linear both; animation-timeline:scroll(root); animation-range:22% 100% }
    }
  }
  @media(min-width:1200px) { header {display:flex;align-items:baseline;justify-content:space-between;gap:1em} header h1 {font-size:9dvh} }
  svg {clip-path:polygon(0 19%,100% 0,100% 81%,0 100%)}
</style>
