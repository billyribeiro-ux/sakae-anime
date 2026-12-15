<script lang="ts">
  import '@fontsource-variable/unbounded';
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
  <figure>
      <svg role="img" aria-label="two finely toothed counter-rotating wheels" viewBox="-300 -300 600 600">
        <rect x="-282" y="-282" width="564" height="564" stroke-dasharray="1 6" />
        <g class="drawing">
          <g transform="translate(-100,-95) scale(.64)"><g class="gear"><circle r="208" stroke-width="10"/><circle r="175" stroke-dasharray="5 8"/>{#each Array.from({length:40},(_,j)=>j) as j (j)}
          <path class="stroke" transform={'rotate('+(j*9.0)+')'} d="M0 -238L27 -208L-3 -199Z"/>
        {/each}<circle r="62" stroke-width="12"/><circle r="17" fill="var(--spot)"/></g></g><g transform="translate(113,110) scale(.64)"><g class="gear"><circle r="208" stroke-width="10"/><circle r="175" stroke-dasharray="5 8"/>{#each Array.from({length:40},(_,j)=>j) as j (j)}
          <path class="stroke" transform={'rotate('+(j*9.0)+')'} d="M0 -238L27 -208L-3 -199Z"/>
        {/each}<circle r="62" stroke-width="12"/><circle r="17" fill="var(--spot)"/></g></g>
        </g>
      </svg>
    </figure>
  <header>
      <small>Clockwork</small>
      <h1>Rotor</h1>
    </header>
  <footer>
    <p>A mechanical escapement with a split dial</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(14.9% 0.032 281.8); --ink: oklch(96.1% 0.029 109.0); --spot: oklch(70.1% 0.258 320.0); --shade: oklch(90.5% 0.249 131.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
  .stroke { fill:var(--paper); stroke-width:3;stroke-linejoin:round;stroke-linecap:round }
  .stroke:nth-child(3n) {stroke:var(--spot)}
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
