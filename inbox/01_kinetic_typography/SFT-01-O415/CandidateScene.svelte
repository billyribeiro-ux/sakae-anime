<script lang="ts">
  import '@fontsource-variable/space-grotesk';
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
  <header><strong>Glint Letterworks</strong><small>Silver type</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <h1 aria-label="GLINT">
    {#each Array.from({length:16},(_,j)=>j) as j (j)}
      <span aria-hidden="true" style:z-index={16-j}>GLINT</span>
    {/each}
  </h1>
    </div>
  {/key}
  <footer><p>Mirror at noon</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(19.9% 0.043 264.6); --ink: oklch(95.3% 0.022 260.7); --spot: oklch(88.8% 0.150 174.8); --shade: oklch(52.3% 0.140 275.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
    font-size:min(19.8vw,36dvh); letter-spacing:-.066em }
  span {grid-area:1/1; color:var(--paper); -webkit-text-stroke:max(1px,.006em) var(--spot)}
  span:first-child {color:var(--ink); -webkit-text-stroke:0}
  .stage {margin:0 4vw;background:linear-gradient(112deg,var(--ink) 0 34%,var(--paper) 34% 70%,var(--spot) 70%)}
  h1 {rotate:-19deg;perspective:700px}
  span:first-child {text-shadow: .01em .01em var(--paper),-.01em -.01em var(--paper)}
  @media(max-width:767px){.stage{background:linear-gradient(144deg,var(--ink) 0 30%,var(--paper) 30% 69%,var(--spot) 69%)}}
</style>
