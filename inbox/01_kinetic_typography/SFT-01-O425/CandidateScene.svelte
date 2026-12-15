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
  <header><strong>Alloy Letterworks</strong><small>Silver type</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <h1 aria-label="ALLOY">
    <svg viewBox="-300 -300 600 600" aria-hidden="true">
      <defs>
        <path id="outer24" d="M-236 0a236 236 0 1 1 472 0a236 236 0 1 1 -472 0"/>
        <path id="inner24" d="M-161 0a161 161 0 1 1 322 0a161 161 0 1 1 -322 0"/>
      </defs>
      <g class="track"><circle r="295"/><text font-size="62"><textPath href="#outer24" textLength="1476">ALLOY · ALLOY · ALLOY · ALLOY · ALLOY · ALLOY · </textPath></text></g>
      <g class="track"><circle r="220"/><text font-size="38" fill="var(--spot)"><textPath href="#inner24" textLength="1009">Silver won from dust · Silver won from dust · Silver won from dust · </textPath></text></g>
      <g class="core"><circle r="112" fill="var(--ink)" stroke="none"/>
        <text font-size="151" y="54" text-anchor="middle" fill="var(--paper)">A</text>
      </g>
    </svg>
  </h1>
    </div>
  {/key}
  <footer><p>Silver won from dust</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(90.4% 0.041 214.1); --ink: oklch(27.2% 0.071 281.8); --spot: oklch(45.2% 0.203 307.0); --shade: oklch(54.4% 0.072 257.8);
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
  h1 { display:grid;place-items:center }
  svg { width:min(96vw,74dvh); overflow:visible; fill:currentColor }
  .track circle { fill:none;stroke:currentColor; stroke-dasharray:2 9;stroke-width:3 }
  svg {transform:rotateX(48deg); width:min(104vw,86dvh);background:linear-gradient(48deg,var(--shade),var(--paper),var(--ink));border-radius:50%;box-shadow:0 3vw var(--ink),0 3.4vw var(--spot),0 6vw var(--ink)}
  h1 {perspective:87vw;background:linear-gradient(0deg,var(--shade),var(--paper) 36%)}
  svg {width:min(91vw,73dvh);height:min(91vw,73dvh)}
</style>
