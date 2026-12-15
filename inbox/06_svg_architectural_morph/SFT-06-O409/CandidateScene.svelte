<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(MotionPathPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      const routes=node.querySelectorAll<SVGPathElement>('.stroke');
      node.querySelectorAll('.marker').forEach((point,j)=>{
        const path=routes[j?routes.length-1:0];
        line.to(point,{motionPath:{path,align:path,alignOrigin:[.5,.5],start:j,end:1-j},duration:5,ease:'sine.inOut'},0);
      });
      line.from('.stroke',{opacity:.68,stagger:{amount:1.2},duration:1},0);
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
  <figure>
      <svg role="img" aria-label="a synchronised bundle of satellite orbits" viewBox="-300 -300 600 600">
        <rect x="-282" y="-282" width="564" height="564" stroke-dasharray="1 6" />
        <g class="drawing">
          {#each Array.from({length:7},(_,j)=>j) as j (j)}
          <g transform={'rotate('+(j*25.7143)+')'}>
            <path class="stroke" d="M-257 0A257 79 0 1 1 257 0A257 79 0 1 1 -257 0Z"/>
          </g>
        {/each}<circle class="marker" r="12" fill="var(--spot)" stroke-width="3"/><circle class="marker" r="7" fill="var(--ink)"/>
        </g>
      </svg>
    </figure>
  <header>
      <small>Orbital frame</small>
      <h1>Apsis</h1>
    </header>
  <footer>
    <p>A synchronised bundle of satellite orbits</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(20.2% 0.046 253.5); --ink: oklch(92.9% 0.047 224.1); --spot: oklch(69.6% 0.201 39.9); --shade: oklch(59.1% 0.082 219.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; align-items:center;
    grid-template-areas:"h" "s" "b";grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;gap:2dvh;overflow:clip }
  .print {filter:invert(1)}
  header {grid-area:h; align-self:end}
  small {font:500 clamp(.73rem,1vw,1rem)/1.3 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1 {margin:.14em 0 0;letter-spacing:-.062em;font:inherit;font-size:min(19.8vw,14dvh);line-height:1}
  figure {grid-area:s; margin:0; width:100%;height:100%;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(2deg)}
  .stroke { fill:none; stroke-width:2;stroke-linejoin:round;stroke-linecap:round }
  g:nth-child(3n) > .stroke {stroke:var(--spot)}
  footer {grid-area:b; display:flex; align-items:center; justify-content:space-between; gap:1em}
  p {font:400 clamp(.87rem,1.2vw,1.31rem)/1.3 system-ui;max-width:21ch;margin:0}
  @media(min-width:768px) {
    main {padding:6dvh 6vw}
    footer {justify-content:space-between}
  }
  @media(min-width:1200px) {
    main {grid-template-areas:"s h" "s b"; grid-template-columns:63fr 37fr; grid-template-rows:1fr 1fr; gap:4vw }
    footer {align-self:start;flex-direction:column;align-items:flex-start;}
    h1 {font-size:7.32vw}
  }
</style>
