<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(DrawSVGPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      line.from('.stroke',{drawSVG:'0% 25%',duration:1,stagger:{amount:.6},ease:'power2.out'})
        .to('.gear',{rotation:(j:number)=>j?-145:145,svgOrigin:'0 0',duration:6,ease:'sine.inOut'},0);
      const pause=()=>{line.paused(document.hidden)};
      document.addEventListener('visibilitychange',pause);
      return ()=>document.removeEventListener('visibilitychange',pause);
    },node);
    return ()=>{
      stage.revert();
      if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main class={{print}} {@attach trace}>
  <header>
      <small>Film transport</small>
      <h1>Cassette</h1>
    </header>
  <figure>
      <svg role="img" aria-label="two counter-rotating reels" viewBox="-300 -300 600 600">
        <circle r="280" stroke-dasharray="1 7"/>
        <g class="drawing">
          <g transform="translate(-100,-95) scale(.64)"><g class="gear"><circle r="208" stroke-width="10"/><circle r="175" stroke-dasharray="5 8"/>{#each Array.from({length:10},(_,j)=>j) as j (j)}
          <path class="stroke" transform={'rotate('+(j*36.0)+')'} d="M0 -191C95 -166 28 -54 0 -66Q-64 -122 0 -191Z"/>
        {/each}<circle r="62" stroke-width="12"/><circle r="17" fill="var(--spot)"/></g></g><g transform="translate(113,110) scale(.64)"><g class="gear"><circle r="208" stroke-width="10"/><circle r="175" stroke-dasharray="5 8"/>{#each Array.from({length:10},(_,j)=>j) as j (j)}
          <path class="stroke" transform={'rotate('+(j*36.0)+')'} d="M0 -191C95 -166 28 -54 0 -66Q-64 -122 0 -191Z"/>
        {/each}<circle r="62" stroke-width="12"/><circle r="17" fill="var(--spot)"/></g></g><path d="M-202 -183L209 19M-193 -6L23 215"/>
        </g>
      </svg>
    </figure>
  <footer>
    <p>Two counter-rotating reels</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(21.9% 0.024 181.4); --ink: oklch(94.0% 0.042 87.4); --spot: oklch(78.1% 0.124 70.2); --shade: oklch(46.7% 0.055 190.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; align-items:center;
    grid-template-areas:"h" "s" "b";grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;gap:2dvh;overflow:clip }
  .print {filter:invert(1)}
  header {grid-area:h; align-self:end}
  small {font:500 clamp(.73rem,1vw,1rem)/1.3 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1 {margin:.14em 0 0;letter-spacing:-.062em;font:inherit;font-size:min(12.4vw,14dvh);line-height:1}
  figure {grid-area:s; margin:0; width:100%;height:100%;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(-4deg)}
  .stroke { fill:var(--paper); stroke-width:4;stroke-linejoin:round;stroke-linecap:round }
  .stroke:nth-child(3n) {stroke:var(--spot)}
  footer {grid-area:b; display:flex; align-items:center; justify-content:space-between; gap:1em}
  p {font:400 clamp(.87rem,1.2vw,1.31rem)/1.3 system-ui;max-width:21ch;margin:0}
  @media(min-width:768px) {
    main {padding:6dvh 6vw}
    footer {justify-content:space-between}
  }
  @media(min-width:1200px) {
    main {grid-template-areas:"h s" "b s"; grid-template-columns:37fr 63fr; grid-template-rows:1fr 1fr; gap:4vw }
    footer {align-self:start;flex-direction:column;align-items:flex-start;}
    h1 {font-size:4.57vw}
  }
</style>
