<script lang="ts">
  import '@fontsource-variable/unbounded';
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
      line.to('h1',{scrambleText:{text:'BANG',chars:'BANG·/–+',speed:.48},duration:1.04})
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
  <header><strong>BANG Club</strong><small>Live cut</small></header>
  {#key edition}
    <div class="stage" {@attach perform}>
      <article>
    <div aria-hidden="true">
      {#each Array.from({length:49},(_,j)=>j) as j (j)}
        <i style:height={(12+82*Math.abs(Math.cos(j*0.18)*Math.sin(j*.23)))+'%'}></i>
      {/each}
    </div>
    <h1 aria-label="BANG">BANG</h1>
  </article>
    </div>
  {/key}
  <footer><p>Sound into matter</p><button onclick={() => edition++}>Replay ↻</button></footer>
</main>

<style>
  main { --paper: oklch(14.9% 0.032 281.8); --ink: oklch(96.1% 0.029 109.0); --spot: oklch(70.1% 0.258 320.0); --shade: oklch(90.5% 0.249 131.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; display:grid; grid-template-rows:auto minmax(0,1fr) auto; overflow:clip }
  header,footer { display:flex; align-items:center; justify-content:space-between; margin-inline:5vw; min-height:12dvh }
  header {border-bottom:4px solid currentColor}
  strong {font-size:clamp(1.25rem,1.6vw,3rem); letter-spacing:-.035em }
  small {font:500 clamp(.62rem,.9vw,.9rem) ui-monospace,monospace; text-transform:uppercase; letter-spacing:.1em }
  p {max-width:55%;font-size:clamp(1.13rem,2.3vw,3.2rem);letter-spacing:-.025em}
  h1,p {margin:0;font-weight:inherit}
  .stage {display:grid;grid-template-columns:minmax(0,1fr);min-width:0;min-height:0}
  @media (min-width:768px) {header,footer {min-height:11dvh}}
  @media (min-width:1200px) {header,footer {margin-inline:4vw}}
  article {position:relative; display:grid;place-items:center}
  article div {position:absolute;inset:0 4%;display:flex;align-items:center;gap:.5vw}
  i { flex:1; background:var(--shade);border-radius:40px }
  i:nth-child(4n) { background:var(--spot) }
  h1 {z-index:1; font-size:min(20.3vw,36dvh);letter-spacing:-.06em; background:var(--paper); width:85%; text-align:center; white-space:nowrap; font-kerning:none }
  article div {align-items:flex-end} article h1{align-self:start;margin-block-start:7dvh}
</style>
