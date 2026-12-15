<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const line = gsap.timeline({repeat:-1,yoyo:true});
      line.from('.track', {scale:.6,opacity:.3,stagger:.14,duration:1,ease:'power4.out',transformOrigin:'50% 50%'})
        .to('.track',{rotation:(j:number)=>j?-146:135,transformOrigin:'50% 50%',duration:15,ease:'sine.inOut'},0)
        .fromTo('.core',{scale:.8},{scale:1.12,repeat:5,yoyo:true,duration:2.5,transformOrigin:'50% 50%',ease:'sine.inOut'},0);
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
  <header><strong>Akut Druck</strong><small>Letterpress</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <h1 aria-label="AKUT">
    <svg viewBox="-300 -300 600 600" aria-hidden="true">
      <defs>
        <path id="outer21" d="M-236 0a236 236 0 1 1 472 0a236 236 0 1 1 -472 0"/>
        <path id="inner21" d="M-161 0a161 161 0 1 1 322 0a161 161 0 1 1 -322 0"/>
      </defs>
      <g class="track"><circle r="295"/><text font-size="62"><textPath href="#outer21" textLength="1476">AKUT · AKUT · AKUT · AKUT · AKUT · AKUT · </textPath></text></g>
      <g class="track"><circle r="220"/><text font-size="38" fill="var(--spot)"><textPath href="#inner21" textLength="1009">Letters on the move · Letters on the move · Letters on the move · </textPath></text></g>
      <g class="core"><circle r="112" fill="var(--ink)" stroke="none"/>
        <text font-size="151" y="54" text-anchor="middle" fill="var(--paper)">A</text>
      </g>
    </svg>
  </h1>
    </div>
  {/key}
  <footer><p>Letters on the move</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; display:grid; grid-template-rows:auto minmax(0,1fr) auto; overflow:clip }
  header,footer { display:flex; align-items:center; justify-content:space-between; margin-inline:5vw; min-height:12dvh }
  header {border-bottom:2px solid currentColor}
  strong {font-size:clamp(1.25rem,2vw,3rem); letter-spacing:-.035em }
  small {font:500 clamp(.62rem,.9vw,.9rem) ui-monospace,monospace; text-transform:uppercase; letter-spacing:.1em }
  p {max-width:55%;font-size:clamp(1.13rem,2.3vw,3.2rem);letter-spacing:-.025em}
  h1,p {margin:0;font-weight:inherit}
  .stage {display:grid;grid-template-columns:minmax(0,1fr);min-width:0;min-height:0}
  @media (min-width:768px) {header,footer {min-height:11dvh}}
  @media (min-width:1200px) {header,footer {margin-inline:4vw}}
  h1 { display:grid;place-items:center }
  svg { width:min(96vw,74dvh); overflow:visible; fill:currentColor }
  .track circle { fill:none;stroke:currentColor; stroke-dasharray:2 9;stroke-width:3 }
</style>
