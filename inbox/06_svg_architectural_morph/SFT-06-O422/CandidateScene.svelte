<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';
  import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(MorphSVGPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      line.to('.stroke',{morphSVG:'M-185 -142L26 -102L19 104L-185 141Z',duration:2.36,ease:'sine.inOut',stagger:{amount:.76,from:'center'}})
        .from('.drawing',{rotation:-4,scale:.91,transformOrigin:'50% 50%',duration:2.1,ease:'power3.out'},0);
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
      <svg role="img" aria-label="a six-panel geometric folding leaflet" viewBox="-300 -300 600 600">
        <path d="M-265 -248V-265H-248M248 265H265V248M248 -265H265V-248M-265 248V265H-248" stroke-width="4"/>
        <g class="drawing">
          {#each Array.from({length:6},(_,j)=>j) as j (j)}
          <g transform={'rotate('+(j*20-50)+') scale('+(1-j*.123)+')'}><path class="stroke" d="M-185 -142L176 -206L186 196L-185 141Z"/></g>
        {/each}
        </g>
      </svg>
    </figure>
  <header>
      <small>Layout plan</small>
      <h1>Foldout</h1>
    </header>
  <footer>
    <p>A six-panel geometric folding leaflet</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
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
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; align-items:center;
    grid-template-areas:"h" "s" "b";grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;gap:2dvh;overflow:clip }
  .print {filter:invert(1)}
  header {grid-area:h; align-self:end}
  small {font:500 clamp(.73rem,1vw,1rem)/1.3 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1 {margin:.14em 0 0;letter-spacing:-.062em;font:inherit;font-size:min(14.1vw,14dvh);line-height:1}
  figure {grid-area:s; margin:0; width:100%;height:100%;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(-2deg)}
  .stroke { fill:var(--paper); stroke-width:4;stroke-linejoin:round;stroke-linecap:round }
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
    h1 {font-size:5.23vw}
  }
</style>
