<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
  <header><strong>Angle Atelier</strong><small>Specimen</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <h1 aria-label="ANGLE">
    {#each Array.from({length:16},(_,j)=>j) as j (j)}
      <span aria-hidden="true" style:z-index={16-j}>ANGLE</span>
    {/each}
  </h1>
    </div>
  {/key}
  <footer><p>Drawn out of stone</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(26.7% 0.008 169.7); --ink: oklch(91.0% 0.049 77.2); --spot: oklch(70.9% 0.097 81.4); --shade: oklch(52.1% 0.032 75.9);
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
  h1 {align-self:center; display:grid; text-align:center; rotate:-9deg;
    font-size:min(18.4vw,36dvh); letter-spacing:-.066em }
  span {grid-area:1/1; color:var(--paper); -webkit-text-stroke:max(1px,.006em) var(--spot)}
  span:first-child {color:var(--ink); -webkit-text-stroke:0}
  .stage { background:repeating-linear-gradient(118deg,transparent 0 6vw,var(--shade) 6.05vw 6.18vw) }
  h1 {align-self:end; margin-bottom:11dvh}
  .stage::before {content:""; position:absolute; inset:18dvh 17vw auto auto; width:min(39vw,32dvh); aspect-ratio:1; transform:skew(-30deg);background:linear-gradient(90deg,var(--spot),transparent)}
</style>
