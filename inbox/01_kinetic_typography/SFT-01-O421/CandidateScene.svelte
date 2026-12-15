<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const line = gsap.timeline({repeat:-1,repeatDelay:.25,yoyo:true});
      line.from('.slice',{xPercent:(j:number)=>j%2?24:-24,rotateX:34,opacity:.48,duration:.55,stagger:.021,ease:'power3.out'})
        .to('.slice',{xPercent:(j:number)=>10*Math.sin(j*.39),stagger:.056,duration:1.8,ease:'sine.inOut'},'+=.32')
        .to('.slice',{xPercent:0,rotateY:20,stagger:{from:'center',amount:.54},duration:1.3});
      function sync() {
        line.paused(document.hidden || preference.matches);
        if (preference.matches) line.seek(1.7);
      }
      preference.addEventListener('change', sync);
      document.addEventListener('visibilitychange', sync);
      return () => {
        preference.removeEventListener('change', sync);
        document.removeEventListener('visibilitychange', sync);
      };
    }, stage);
    return () => {
      score.revert();
      if (!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main>
  <header><strong>Rouge Pictures</strong><small>Screen test</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <h1 aria-label="Rouge">
    {#each Array.from({length:14},(_,j)=>j) as j (j)}
      <span class="slice" aria-hidden="true" style:clip-path={'inset('+j*7.14+'% 0 '+(13-j)*7.14+'% 0)'}>Rouge</span>
    {/each}
  </h1>
    </div>
  {/key}
  <footer><p>Run the reel twice</p><button onclick={() => edition++}>Replay ↻</button></footer>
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
  main { height:100dvh; display:grid; grid-template-rows:auto minmax(0,1fr) auto; overflow:clip }
  header,footer { display:flex; align-items:center; justify-content:space-between; margin-inline:5vw; min-height:12dvh }
  header {border-bottom:1px solid currentColor}
  strong {font-size:clamp(1.25rem,2vw,3rem); letter-spacing:-.035em }
  small {font:500 clamp(.62rem,.9vw,.9rem) ui-monospace,monospace; text-transform:uppercase; letter-spacing:.1em }
  p {max-width:55%;font-size:clamp(1.13rem,2.3vw,3.2rem);letter-spacing:-.025em}
  h1,p {margin:0;font-weight:inherit}
  .stage {display:grid;grid-template-columns:minmax(0,1fr);min-width:0;min-height:0}
  @media (min-width:768px) {header,footer {min-height:11dvh}}
  @media (min-width:1200px) {header,footer {margin-inline:4vw}}
  h1 {align-self:center; display:grid; perspective:1200px; font-size:min(36.8vw,34dvh); letter-spacing:-.06em;
    line-height:1.2; transform:scaleY(1.7); }
  .slice { grid-area:1/1; text-align:center; color:var(--ink) }
  .slice:nth-child(3n) {color:var(--spot)}
  .slice:nth-child(5n) {color:var(--shade)}
  .stage {background:repeating-linear-gradient(90deg,var(--paper) 0 4vw,var(--ink) 4vw 6vw);clip-path:polygon(0 70%,100% 12%,100% 60%,0 95%)}
  .slice {background:var(--paper);line-height:1.1}
  h1 {rotate:-15deg;transform:scaleY(1.4)}
  @media (max-width:767px){.stage{clip-path:polygon(0 44%,100% 24%,100% 62%,0 81%)}}
  .stage {clip-path:polygon(0 37%,100% 7%,100% 64%,0 94%);background:repeating-linear-gradient(90deg,var(--shade) 0 4vw,var(--ink) 4vw 6vw)}
  h1 {rotate:-8deg;transform:scaleY(1.18)}
  .slice {background:transparent;color:var(--paper);text-shadow:1px 1px var(--ink)}
  .slice:nth-child(3n){color:var(--spot)} .slice:nth-child(5n){color:var(--ink)}
</style>
