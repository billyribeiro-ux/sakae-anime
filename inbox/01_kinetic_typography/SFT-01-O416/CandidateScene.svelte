<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
  <header><strong>Arch Atelier</strong><small>Specimen</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <div class="sheet">
    <div class="disc" aria-hidden="true"></div>
    <h1>ARCH</h1>
  </div>
    </div>
  {/key}
  <footer><p>Held in tension</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(89.6% 0.036 81.3); --ink: oklch(30.0% 0.020 66.9); --spot: oklch(53.3% 0.093 74.9); --shade: oklch(61.3% 0.036 71.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    background:repeating-conic-gradient(from 16deg,var(--spot) 0 3deg,transparent 3.2deg 6deg);
    mask:radial-gradient(transparent 31%,#000 31%,#000 69%,transparent 70%); }
  h1 { font-size:min(29.9vw,43dvh); letter-spacing:-.055em; white-space:nowrap; text-shadow:.014em .014em var(--paper) }
</style>
