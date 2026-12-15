<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["A point", "of light", "takes aim."], ["I wait", "inside", "its arc."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        rotationX:51,skewY:5,duration:1.61,ease:'sine.inOut',
        stagger:{amount:1.16,from:'center'},repeat:-1,yoyo:true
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
    <h1>Radar</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <circle r={18+j*21} stroke="var(--shade)" stroke-width="4" fill="none"/>
        {/each}
      <g class="gloss"><path d="M0 0L-188 -221L102 -276Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="0" cy="0" r="21" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(54.7% 0.203 291.4); --paper: oklch(90.4% 0.039 97.8); --ink: oklch(21.4% 0.074 274.2); --spot: oklch(43.2% 0.204 275.1); --shade: oklch(65.3% 0.203 55.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"caption toggle" "knot knot" "poem poem";grid-template-rows:auto 1fr auto;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;border-radius:50%;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px}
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
    .gloss {animation:pause 4.46s ease-in-out alternate infinite}
    @keyframes pause {to{transform:rotate(-19deg)}}
  }
  
</style>
