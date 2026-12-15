<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const line = gsap.timeline({repeat:-1,yoyo:true});
      line.from('h1', {rotationX:78,opacity:.34,duration:1.1, ease:'power4.out'})
        .from('.rail', {scaleY:.22,duration:1.3,ease:'expo.out'}, 0)
        .to('.rail',{yPercent:(j:number)=>j?18:-18, duration:4, ease:'sine.inOut'}, .18)
        .to('h1',{letterSpacing:'.04em',scale:.84,duration:1.8,ease:'power2.inOut'}, 1.3);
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
  <header><strong>Mizu Press</strong><small>Letterform</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <section aria-label="Rotary print">
    <div class="rail" aria-hidden="true">Mizu ✳ Mizu ✳ Mizu ✳ Mizu ✳ Mizu ✳ </div>
    <h1>Mizu</h1>
    <div class="rail" aria-hidden="true">Mizu ✳ Mizu ✳ Mizu ✳ Mizu ✳ Mizu ✳ </div>
  </section>
    </div>
  {/key}
  <footer><p>After the rain</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(24.6% 0.018 214.9); --ink: oklch(88.8% 0.035 112.5); --spot: oklch(72.0% 0.175 30.9); --shade: oklch(63.9% 0.039 151.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  section { width:100%; display:grid; align-content:center; justify-items:center; perspective:800px;
    rotate:6deg; }
  .rail { white-space:nowrap; font-size:min(37.80vw,22dvh); line-height:.95; color:transparent;
    -webkit-text-stroke:max(1px,.013em) var(--spot); }
  h1 { line-height:1; font-size:min(45.0vw,25dvh); letter-spacing:-.07em }
  section {grid-template-columns:minmax(0,1fr)}
  .stage {overflow:clip}
  section {rotate:0deg;grid-template-columns:17% 66% 17%;align-content:stretch;align-items:center;
    background:radial-gradient(circle at 57% 43%,var(--spot) 0 min(23vw,23dvh),transparent min(23.1vw,23.1dvh))}
  .rail { writing-mode:vertical-rl; width:100%;height:78dvh;overflow:hidden;
    text-indent:-.5em;font-size:min(16vw,14dvh);font-family:Georgia,serif;-webkit-text-stroke:1px var(--ink)}
  .rail:last-child {rotate:180deg}
  h1 {width:100%;font-size:min(29vw,33dvh);text-align:center; text-shadow:0 .02em var(--paper)}
  @media(min-width:768px){h1 {font-size:min(27vw,34dvh)}}
</style>
