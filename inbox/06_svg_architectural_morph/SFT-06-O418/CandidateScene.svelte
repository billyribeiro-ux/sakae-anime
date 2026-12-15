<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(MorphSVGPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      line.to('.stroke',{morphSVG:'M0 -51C-190 -101 -65 -199 0 -199C65 -199 190 -101 0 -51Z',duration:2.60,ease:'sine.inOut',stagger:{amount:.76,from:'center'}})
        .from('.drawing',{rotation:1,scale:.91,transformOrigin:'50% 50%',duration:2.1,ease:'power3.out'},0);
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
      <small>Flower study</small>
      <h1>Filament</h1>
    </header>
  <figure>
      <svg role="img" aria-label="a double corolla with long stamens" viewBox="-300 -300 600 600">
        <path d="M-284 0H284M0 -284V284" stroke-dasharray="2 6"/>
        <g class="drawing">
          {#each Array.from({length:18},(_,j)=>j) as j (j)}
          <g transform={'rotate('+(j*20.0000)+')'}>
            <path class="stroke" d="M0 -18C-129 -139 -25 -250 0 -250C25 -250 129 -139 0 -18Z"/>
          </g>
        {/each}<circle class="hub" r="24" fill="var(--spot)"/><circle r="70" stroke-dasharray="2 6"/>
        </g>
      </svg>
    </figure>
  <footer>
    <p>A double corolla with long stamens</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(88.0% 0.054 117.8); --ink: oklch(32.3% 0.055 144.2); --spot: oklch(53.5% 0.157 34.7); --shade: oklch(60.9% 0.113 132.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(0deg)}
  .stroke { fill:var(--paper); stroke-width:2;stroke-linejoin:round;stroke-linecap:round }
  g:nth-child(3n) > .stroke {stroke:var(--spot)}
  footer {grid-area:b; display:flex; align-items:center; justify-content:space-between; gap:1em}
  p {font:400 clamp(.87rem,1.2vw,1.31rem)/1.3 system-ui;max-width:21ch;margin:0}
  @media(min-width:768px) {
    main {padding:6dvh 6vw}
    footer {justify-content:center}
  }
  @media(min-width:1200px) {
    main {grid-template-areas:"h h" "s s" "b b"; grid-template-columns:1fr; grid-template-rows:auto minmax(0,1fr) auto; text-align:center }
    footer {align-self:start;}
    h1 {font-size:min(7vw,9dvh)}
  }
</style>
