<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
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
        .from('.disc', {scale:.66, rotate:13, duration:1.4, ease:'power3.out'}, 0)
        .to(letters.chars, {yPercent:(j:number)=>j%2?11:-11, stagger:.09, ease:'sine.inOut', duration:1}, '+=.34')
        .to('.disc', {xPercent:7, rotate:3, duration:1.5}, '<');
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
  <header><strong>Relay Signal</strong><small>Receiver</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <div class="sheet">
    <div class="disc" aria-hidden="true">
        {#each Array.from({length:63},(_,i)=>i) as j (j)}
          <i style:--lit={Math.sin(j*7.3)>0?'var(--paper)':'var(--shade)'}></i>
        {/each}
      </div>
    <h1>RELAY</h1>
  </div>
    </div>
  {/key}
  <footer><p>Return to earth</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(20.2% 0.026 204.0); --ink: oklch(92.4% 0.063 168.1); --spot: oklch(88.2% 0.225 130.6); --shade: oklch(56.1% 0.065 203.7);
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
  .stage {overflow:clip;background:var(--ink);margin:0 5vw}
  .sheet {display:grid;grid-template-rows:minmax(0,1fr) auto;align-items:center;justify-items:center;gap:3dvh; padding:4dvh 4vw}
  .disc {width:95%;height:94%;display:grid;gap:.7vw;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(7,1fr);transform:skewX(-6deg)}
  i {background:var(--lit); clip-path:polygon(0 0,100% 0,100% 100%)}
  i:nth-child(3n) {rotate:180deg}
  i:nth-child(5n) {background:oklch(61% .22 35);clip-path:inset(0)}
  i:nth-child(7n) {clip-path:ellipse(48% 48% at center)}
  h1 {line-height:.97;font-size:min(25vw,24dvh);color:var(--paper);letter-spacing:-.08em}
  @media(min-width:1000px) {
    .sheet {grid-template-columns:1fr 1fr;grid-template-rows:1fr}
    h1 {font-size:13vw; rotate:-90deg}
    .disc {width:119%; height:86%}
  }
</style>
