<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
  <header><strong>Opal Foundry</strong><small>Colour type</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <section aria-label="Rotary print">
    <div class="rail" aria-hidden="true">Opal ✳ Opal ✳ Opal ✳ Opal ✳ Opal ✳ </div>
    <h1>Opal</h1>
    <div class="rail" aria-hidden="true">Opal ✳ Opal ✳ Opal ✳ Opal ✳ Opal ✳ </div>
  </section>
    </div>
  {/key}
  <footer><p>Color over color</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(18.7% 0.072 289.8); --ink: oklch(93.2% 0.033 256.8); --spot: oklch(91.6% 0.108 183.1); --shade: oklch(70.8% 0.185 18.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
    rotate:0deg; }
  .rail { white-space:nowrap; font-size:min(32.25vw,22dvh); line-height:.95; color:transparent;
    -webkit-text-stroke:max(1px,.013em) var(--spot); }
  h1 { line-height:1; font-size:min(38.4vw,25dvh); letter-spacing:-.07em }
  section {grid-template-columns:minmax(0,1fr)}
  .rail { color:var(--spot); background:var(--shade); font-size:min(18vw,14dvh) }
  section {rotate:-28deg; row-gap:2dvh; background:linear-gradient(90deg,var(--shade),transparent)}
  @media(max-width:767px){section {rotate:21deg;row-gap:10dvh}}
  .stage {overflow:clip}
</style>
