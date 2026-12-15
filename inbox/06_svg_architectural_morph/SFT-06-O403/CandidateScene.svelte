<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { gsap } from 'gsap';
  import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(MorphSVGPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      line.to('.stroke',{morphSVG:'M123 -222Q59 -97 76 -75C93 21 43 164 52 184L114 222H-114L-52 184C-43 164 -93 21 -76 -75Q-59 -97 -123 -222Z',duration:2.24,ease:'sine.inOut',stagger:{amount:.76,from:'center'}})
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
      <small>Marble lathe</small>
      <h1>Lucerna</h1>
    </header>
  <figure>
      <svg role="img" aria-label="a revolving alabaster amphora" viewBox="-300 -300 600 600">
        <path d="M-284 0H284M0 -284V284" stroke-dasharray="2 6"/>
        <g class="drawing">
          {#each Array.from({length:18},(_,j)=>j) as j (j)}
          <g transform={'scale('+(1-j*.045)+' 1)'}><path class="stroke" d="M54 -222Q18 -101 117 -75C282 21 87 137 50 184L87 222H-87L-50 184C-87 137 -282 21 -117 -75Q-18 -101 -54 -222Z"/></g>
        {/each}
        </g>
      </svg>
    </figure>
  <footer>
    <p>A revolving alabaster amphora</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(95.2% 0.025 91.6); --ink: oklch(25.9% 0.041 15.4); --spot: oklch(52.2% 0.142 37.6); --shade: oklch(73.9% 0.098 60.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(0deg)}
  .stroke { fill:none; stroke-width:2;stroke-linejoin:round;stroke-linecap:round }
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
