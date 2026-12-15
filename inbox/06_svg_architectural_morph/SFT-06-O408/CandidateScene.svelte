<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
  import type { Attachment } from 'svelte/attachments';

  let print = $state(false);
  const trace: Attachment<HTMLElement> = node => {
    gsap.registerPlugin(DrawSVGPlugin);
    const stage=gsap.matchMedia();
    stage.add('(prefers-reduced-motion: no-preference)', () => {
      const line=gsap.timeline({repeat:-1,yoyo:true,repeatDelay:.2});
      line.fromTo('.stroke',{drawSVG:'0% 65%'},{drawSVG:'0% 100%',duration:1.6,stagger:{amount:.72},ease:'power3.out'})
        .to('.stroke',{y:(j:number)=>j%2?11:-11,duration:2.5,ease:'sine.inOut',stagger:{amount:.58}},1.3);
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
      <small>Leaf section</small>
      <h1>Tendril</h1>
    </header>
  <figure>
      <svg role="img" aria-label="the central vein and ribs of a fern" viewBox="-300 -300 600 600">
        <path d="M-284 0H284M0 -284V284" stroke-dasharray="2 6"/>
        <g class="drawing">
          <path d="M-56 260Q0 185 0 -251" stroke-width="6"/>{#each Array.from({length:20},(_,j)=>j) as j (j)}
          <g transform={'translate('+(-Math.pow(j/20,3)*30)+' '+(-204+j*21)+') scale('+Math.sin((j+2)/23*3.14)+')'}>
            <path class="stroke" d="M0 0Q-162 -30 -182 -108Q-24 -72 0 0ZM0 0Q122 -18 182 -105Q30 -54 0 0Z"/>
          </g>
        {/each}
        </g>
      </svg>
    </figure>
  <footer>
    <p>The central vein and ribs of a fern</p>
    <button aria-pressed={print} onclick={()=>print=!print}>Invert print</button>
  </footer>
</main>

<style>
  main { --paper: oklch(21.1% 0.030 176.3); --ink: oklch(94.7% 0.050 125.8); --spot: oklch(82.2% 0.154 129.6); --shade: oklch(59.4% 0.086 169.5);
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
  h1 {margin:.14em 0 0;letter-spacing:-.062em;font:inherit;font-size:min(14.1vw,14dvh);line-height:1}
  figure {grid-area:s; margin:0; width:100%;height:100%;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}
  svg {width:100%;height:100%;fill:none;stroke:var(--ink);overflow:visible;transform:rotate(0deg)}
  .stroke { fill:var(--paper); stroke-width:2;stroke-linejoin:round;stroke-linecap:round }
  g:nth-child(3n) .stroke {stroke:var(--spot)}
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
