<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["Soft fruit", "learns", "to fall."], ["The grass", "turns into", "a cradle."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        skewX:-21,scaleY:.84,duration:2.21,ease:'sine.inOut',
        stagger:{amount:1.68,from:'end'},repeat:-1,yoyo:true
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
    <h1>Windfall</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      <path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g class="gloss"><circle cx="1" cy="-33" r="128" fill="var(--spot)" stroke="none" stroke-width="0"/><ellipse cx="76" cy="-163" rx="84" ry="35" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(80.4% 0.156 61.8); --paper: oklch(21.1% 0.004 151.7); --ink: oklch(94.4% 0.018 86.6); --spot: oklch(58.6% 0.152 24.8); --shade: oklch(67.6% 0.024 132.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;border-radius:50%;background:radial-gradient(ellipse at top,var(--shade),transparent 58%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(11vw,15.0dvh);font-style:italic}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"knot poem" "caption poem" "toggle poem";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(6.49vw,21.3dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 6.44s ease-in-out alternate infinite}
    @keyframes pause {to{transform:skewX(-16deg)}}
  }
  
</style>
