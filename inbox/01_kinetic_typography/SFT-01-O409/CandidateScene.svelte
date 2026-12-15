<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  import type { Attachment } from 'svelte/attachments';

  let edition = $state(0);
  const perform: Attachment<HTMLElement> = stage => {
    gsap.registerPlugin(ScrambleTextPlugin);
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const score = gsap.context(() => {
      if (preference.matches) return;
      const line = gsap.timeline({repeat:-1,repeatDelay:1.2});
      line.to('h1',{scrambleText:{text:'SCAN',chars:'SCAN·/–+',speed:.48},duration:1.04})
        .fromTo('i',{scaleY:.07},{scaleY:1,duration:.87,ease:'back.out(1.3)',stagger:{from:'center',amount:.56}},0)
        .to('i',{scaleY:.12,duration:.8,stagger:.022,ease:'power3.inOut'},'+=1.55')
        .to('h1',{scrambleText:{text:'····',chars:'01/+',speed:.55},duration:.83},'<');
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
  <header><strong>SCAN Signal</strong><small>Receiver</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <article>
    <div aria-hidden="true">
      {#each Array.from({length:49},(_,j)=>j) as j (j)}
        <i style:height={(12+82*Math.abs(Math.cos(j*0.11)*Math.sin(j*.23)))+'%'}></i>
      {/each}
    </div>
    <h1 aria-label="SCAN">SCAN</h1>
  </article>
    </div>
  {/key}
  <footer><p>An incoming trace</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(20.2% 0.046 253.5); --ink: oklch(92.9% 0.047 224.1); --spot: oklch(69.6% 0.201 39.9); --shade: oklch(59.1% 0.082 219.5);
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
  article {position:relative; display:grid;place-items:center}
  article div {position:absolute;inset:0 4%;display:flex;align-items:center;gap:.5vw}
  i { flex:1; background:var(--shade);border-radius:0px }
  i:nth-child(4n) { background:var(--spot) }
  h1 {z-index:1; font-size:min(30.6vw,36dvh);letter-spacing:-.06em; background:var(--paper); width:85%; text-align:center; white-space:nowrap; font-kerning:none }
  h1 {background:none;color:var(--ink); text-shadow:.04em .04em var(--paper)}
  article div {align-items:flex-end;inset:2% 4% 6%;opacity:.75}
  i {transform-origin:50% 100%}
  @media (prefers-reduced-motion:no-preference) { h1 {animation:emphasis 3.3s ease-in-out infinite alternate} }
  @keyframes emphasis {from {font-variation-settings:"wght" 300} to {font-variation-settings:"wght" 800}}
  article div { align-items:center; inset:4% 5%; border:1px solid var(--shade);background:repeating-linear-gradient(0deg,transparent 0 9.9%,var(--shade) 9.9% 10%),repeating-linear-gradient(90deg,transparent 0 9.9%,var(--shade) 9.9% 10%);clip-path:ellipse(48% 46%) }
  article div i {rotate:14deg;align-self:center;transform-origin:center}
  h1 {rotate:-8deg;background:var(--paper);line-height:1.1;width:auto;padding-inline:.1em}
</style>
