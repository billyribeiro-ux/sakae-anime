<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["Red stops.", "Blue goes.", "We wait."], ["At noon", "the street", "says yes."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        skewX:-21,scaleY:.84,duration:1.91,ease:'sine.inOut',
        stagger:{amount:1.42,from:'end'},repeat:-1,yoyo:true
      });
      return ()=>split.revert();
    });
    return ()=>{
      media.revert();
      if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  }
</script>

<main>
  <header>
    <small>Verse 0{turn?2:1}</small>
    <h1>Rush Hour</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      <rect x="-119" y="-251" width="238" height="502" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" />
      <g class="gloss"><circle cx="0" cy="-115" r="82" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="0" cy="115" r="82" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
    </svg>
  </figure>
  <section aria-label="Poem" aria-live="polite">
    {#key turn}
      <p>
        {#each stanzas[turn?1:0] as phrase (phrase)}
          <span class="line" {@attach read}>{phrase}</span>
        {/each}
      </p>
    {/key}
  </section>
  <button aria-pressed={turn} onclick={()=>turn=!turn}>{turn?'First verse':'Next verse'}</button>
</main>

<style>
  main { --light:oklch(88.4% 0.101 14.0); --paper: oklch(94.8% 0.029 92.3); --ink: oklch(27.2% 0.008 55.1); --spot: oklch(51.2% 0.272 262.3); --shade: oklch(70.6% 0.270 33.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"knot knot" "poem poem" "caption toggle";grid-template-rows:1fr auto auto;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(9.02vw,15.0dvh);text-transform:uppercase}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"knot knot" "poem caption" "poem toggle";grid-template-columns:64fr 36fr;grid-template-rows:1fr auto auto;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(5.86vw,13.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 3.80s ease-in-out alternate infinite}
    @keyframes pause {to{transform:translate(-15px,47px) scale(.81)}}
  }
  
</style>
