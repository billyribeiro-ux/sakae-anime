<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const line = gsap.timeline({repeat:-1,yoyo:true});
      line.from('span',{xPercent:(j:number)=>j*-2.6,yPercent:(j:number)=>j*5,opacity:.2,duration:1.22,stagger:.025,ease:'expo.out'})
        .to('span',{xPercent:(j:number)=>j*1.2,yPercent:(j:number)=>j*-4,skewX:(j:number)=>j*.86,stagger:.04,duration:1.9,ease:'sine.inOut'},'+=.16')
        .to('span',{rotate:(j:number)=>j*1.2,transformOrigin:'0% 100%',duration:1.55},'<.4');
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
  <header><strong>Echo Signal</strong><small>Receiver</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <h1 aria-label="ECHO">
    {#each Array.from({length:16},(_,j)=>j) as j (j)}
      <span aria-hidden="true" style:z-index={16-j}>ECHO</span>
    {/each}
  </h1>
    </div>
  {/key}
  <footer><p>Return from orbit</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(94.4% 0.039 83.8); --ink: oklch(25.4% 0.075 260.2); --spot: oklch(47.2% 0.206 261.1); --shade: oklch(69.3% 0.205 41.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  h1 {align-self:center; display:grid; text-align:center; rotate:6deg;
    font-size:min(28.1vw,36dvh); letter-spacing:-.066em }
  span {grid-area:1/1; color:var(--paper); -webkit-text-stroke:max(1px,.006em) var(--spot)}
  span:first-child {color:var(--ink); -webkit-text-stroke:0}
</style>
