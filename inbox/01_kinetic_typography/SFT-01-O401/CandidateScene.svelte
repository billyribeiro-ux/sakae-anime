<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    gsap.registerPlugin(SplitText);
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const letters = SplitText.create('h1', { type:'chars', tag:'span' });
      const line = gsap.timeline({ repeat:-1, repeatDelay:.6, yoyo:true });
      line.from(letters.chars, { yPercent:-48, rotate:-24, opacity:.65, stagger:.05, duration:.74, ease:'back.out(1.6)' })
        .from('.disc', {scale:.4, rotate:-100, duration:1.4, ease:'power3.out'}, 0)
        .to(letters.chars, {yPercent:(j:number)=>j%2?11:-11, stagger:.09, ease:'sine.inOut', duration:1}, '+=.34')
        .to('.disc', {xPercent:20, rotate:68, duration:1.5}, '<');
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
  <header><strong>Cinder Pictures</strong><small>Screen test</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <div class="sheet">
    <div class="disc" aria-hidden="true"></div>
    <h1>Cinder</h1>
  </div>
    </div>
  {/key}
  <footer><p>Night burns in reverse</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(16.7% 0.021 24.8); --ink: oklch(90.9% 0.046 63.0); --spot: oklch(67.9% 0.211 34.0); --shade: oklch(49.3% 0.164 15.5);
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
  .sheet { display:grid;place-items:center; position:relative; isolation:isolate }
  .disc { position:absolute; width:min(74vw,63dvh);aspect-ratio:1; border-radius:50%;z-index:-1;
    background:repeating-conic-gradient(from 16deg,var(--spot) 0 2deg,transparent 2.2deg 5deg);
    mask:radial-gradient(transparent 22%,#000 31%,#000 69%,transparent 70%); }
  h1 { font-size:min(33.3vw,43dvh); letter-spacing:-.055em; white-space:nowrap; text-shadow:.014em .014em var(--paper) }
</style>
