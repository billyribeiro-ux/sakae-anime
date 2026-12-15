<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const line = gsap.timeline({repeat:-1,yoyo:true});
      line.from('h1', {rotationX:78,opacity:.34,duration:1.1, ease:'power4.out'})
        .from('.rail', {scaleX:.12,duration:1.3,ease:'expo.out'}, 0)
        .to('.rail',{xPercent:(j:number)=>j?18:-18, duration:4, ease:'sine.inOut'}, .18)
        .to('h1',{skewX:7,scale:.88,duration:1.8,ease:'power2.inOut'}, 1.3);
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
  <header><strong>Lucid Pictures</strong><small>Screen test</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <section aria-label="Rotary print">
    <div class="rail" aria-hidden="true">Lucid ✳ Lucid ✳ Lucid ✳ Lucid ✳ Lucid ✳ </div>
    <h1>Lucid</h1>
    <div class="rail" aria-hidden="true">Lucid ✳ Lucid ✳ Lucid ✳ Lucid ✳ Lucid ✳ </div>
  </section>
    </div>
  {/key}
  <footer><p>A dream in six reels</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(18.6% 0.047 302.1); --ink: oklch(90.7% 0.036 49.2); --spot: oklch(61.3% 0.204 17.4); --shade: oklch(44.3% 0.115 299.2);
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
  section { width:100%; display:grid; align-content:center; justify-items:center; perspective:800px;
    rotate:6deg; }
  .rail { white-space:nowrap; font-size:min(33.60vw,22dvh); line-height:.95; color:transparent;
    -webkit-text-stroke:max(1px,.013em) var(--spot); }
  h1 { width:100%;text-align:center;line-height:1; font-size:min(40.0vw,25dvh); letter-spacing:-.07em }
  section {grid-template-columns:minmax(0,1fr)}
  .rail { width:400%;text-align:left;white-space:nowrap; transform-origin:40% 50%; text-indent:-15%;font-family:Georgia,serif;font-size:min(20vw,18dvh)}
  h1 { font-family:Georgia,serif;font-size:min(31vw,22dvh);font-style:italic }
  .stage {background:linear-gradient(45deg,transparent 45%,var(--shade) 45% 50%,transparent 50% 55%,var(--shade) 55% 60%,transparent 60%)}
  .rail {width:100%;text-indent:-8%;overflow:visible;transform-origin:center}
</style>
