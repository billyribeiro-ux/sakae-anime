<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["Pressed", "flat as", "a secret."], ["One leaf", "holds up", "the year."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        skewX:-21,scaleY:.84,duration:2.81,ease:'sine.inOut',
        stagger:{amount:2.20,from:'end'},repeat:-1,yoyo:true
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
    <h1>Herbarium</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      <path d="M-137 264L103 -278" fill="none" stroke="var(--shade)" stroke-width="11" />
      <g class="gloss">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*111)+')'}><ellipse cx="-131" cy="-181" rx="93" ry="48" fill="var(--spot)" stroke="none" stroke-width="0"/><ellipse cx="104" cy="-174" rx="102" ry="34" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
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
  main { --light:oklch(76.0% 0.121 345.6); --paper: oklch(23.0% 0.060 137.9); --ink: oklch(90.7% 0.122 98.3); --spot: oklch(79.5% 0.161 66.3); --shade: oklch(53.9% 0.105 142.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"knot knot" "poem poem" "caption toggle";grid-template-rows:1fr auto auto;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;background:var(--shade);border-radius:50% 0 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(11vw,15.0dvh);font-style:italic}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"caption poem" "toggle poem" "knot knot";grid-template-columns:28fr 72fr;grid-template-rows:auto auto 1fr;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(6.93vw,13.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 5.12s ease-in-out alternate infinite}
    @keyframes pause {to{transform:translateX(48px)}}
  }
  
</style>
