<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Closing time", "Footsteps", "Almost dawn"];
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
    <svg viewBox="0 0 600 600" aria-label="a lone figure under the warm glow of a street lamp" role="img">
      <g class="layer back"><rect width="600" height="600" fill="var(--shade)"/>{#each Array.from({length:18},(_,idx)=>idx) as j (j)}
          <rect x={j*38} y={74+79*Math.cos(j*4.84)} width="40" height="533" fill="var(--paper)"/>
        {/each}</g>
      <g class="layer middle"><path d="M217 82L113 524H520L289 82Z" fill="var(--spot)" opacity=".68"/><rect x="175" y="52" width="150" height="31" rx="8" fill="var(--ink)"/><path d="M250 0V55" stroke="var(--paper)" stroke-width="14"/></g>
      <g class="layer near"><ellipse cx="334" cy="511" rx="133" ry="8" fill="var(--paper)"/><circle cx="327" cy="334" r="24" fill="var(--paper)"/><path d="M295 368Q332 329 351 372L375 454H280Z" fill="var(--paper)"/><path d="M315 448L293 513M338 448L367 513" stroke="var(--paper)" stroke-width="16"/></g>
    </svg>
    <article><small>Midnight Journal</small>
      <h1>Midnight</h1>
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
  main { --paper: oklch(20.6% 0.037 17.9); --ink: oklch(91.6% 0.084 82.8); --spot: oklch(64.8% 0.178 41.2); --shade: oklch(44.8% 0.081 60.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
  h1 {font:inherit; font-size:min(23.33vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"s h" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:10.83vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-9deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    @supports (animation-timeline:scroll()) {
      @keyframes backPan { to { transform:translate(4%,0%) rotate(0deg) scale(1.12) } }
      .back { animation:backPan linear both; animation-timeline:scroll(root); animation-range:0% 100% }
      @keyframes middlePan { to { transform:translate(2%,4%) rotate(-2deg) scale(1) } }
      .middle { animation:middlePan linear both; animation-timeline:scroll(root); animation-range:11% 100% }
      @keyframes nearPan { to { transform:translate(7%,0%) rotate(0deg) scale(1) } }
      .near { animation:nearPan linear both; animation-timeline:scroll(root); animation-range:22% 100% }
    }
  }
  @media(min-width:1200px) { article { align-self:start;text-align:right;padding-block:6dvh } }
  svg {clip-path:circle(49%)}
</style>
