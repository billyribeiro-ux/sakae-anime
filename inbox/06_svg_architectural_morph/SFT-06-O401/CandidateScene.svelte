<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(MorphSVGPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      line.to('.stroke',{morphSVG:'M0 -243Q207 -215 201 -88L25 0Q36 -77 0 -243Z',duration:2.00,ease:'sine.inOut',stagger:{amount:.76,from:'center'}})
        .from('.drawing',{rotation:-9,scale:.91,transformOrigin:'50% 50%',duration:2.1,ease:'power3.out'},0);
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
      <small>Camera iris</small>
      <h1>Parameter</h1>
    </header>
  <figure>
      <svg role="img" aria-label="a twelve-blade film aperture" viewBox="-300 -300 600 600">
        <circle r="280" stroke-dasharray="1 7"/>
        <g class="drawing">
          {#each Array.from({length:12},(_,j)=>j) as j (j)}
          <g transform={'rotate('+(j*30.0000)+')'}>
            <path class="stroke" d="M0 -243Q154 -208 223 -94L96 0Q60 -108 0 -243Z"/>
          </g>
        {/each}<circle class="hub" r="24" fill="var(--spot)"/><circle r="70" stroke-dasharray="2 6"/>
        </g>
      </svg>
    </figure>
  <footer>
    <p>A twelve-blade film aperture</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(16.7% 0.021 24.8); --ink: oklch(90.9% 0.046 63.0); --spot: oklch(67.9% 0.211 34.0); --shade: oklch(49.3% 0.164 15.5);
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
  h1 {margin:.14em 0 0;letter-spacing:-.062em;font:inherit;font-size:min(11.0vw,14dvh);line-height:1}
  figure {grid-area:s; margin:0; width:100%;height:100%;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(-4deg)}
  .stroke { fill:var(--paper); stroke-width:3;stroke-linejoin:round;stroke-linecap:round }
  g:nth-child(3n) > .stroke {stroke:var(--spot)}
  footer {grid-area:b; display:flex; align-items:center; justify-content:space-between; gap:1em}
  p {font:400 clamp(.87rem,1.2vw,1.31rem)/1.3 system-ui;max-width:21ch;margin:0}
  @media(min-width:768px) {
    main {padding:6dvh 6vw}
    footer {justify-content:space-between}
  }
  @media(min-width:1200px) {
    main {grid-template-areas:"h s" "b s"; grid-template-columns:37fr 63fr; grid-template-rows:1fr 1fr; gap:4vw }
    footer {align-self:start;flex-direction:column;align-items:flex-start;}
    h1 {font-size:4.06vw}
  }
</style>
