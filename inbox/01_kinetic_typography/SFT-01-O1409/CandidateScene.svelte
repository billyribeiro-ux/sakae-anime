<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["KICK", "THE", "FLOOR"], ["LIFT", "THE", "ROOF"]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        scale:.8,rotation:7,duration:2.51,ease:'sine.inOut',
        stagger:{amount:1.94,from:'edges'},repeat:-1,yoyo:true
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
    <h1>Crate Song</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      <rect x="-181" y="-263" width="362" height="526" rx="36" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*239)+')'}><circle cx="0" cy="-122" r="109" fill="var(--paper)" stroke="var(--ink)" stroke-width="11"/></g>
        {/each}
      <g class="gloss">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*239)+')'}><circle cx="0" cy="-122" r="75" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="0" cy="-122" r="35" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(78.9% 0.137 250.0); --paper: oklch(48.2% 0.221 303.2); --ink: oklch(97.0% 0.018 123.8); --spot: oklch(97.0% 0.175 128.1); --shade: oklch(67.6% 0.212 18.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"caption toggle" "poem poem" "knot knot";grid-template-rows:auto auto 1fr;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;background:var(--ink);rotate:-6deg}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(8.25vw,15.0dvh);text-shadow:.05em .03em var(--shade)}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"knot poem" "caption poem" "toggle poem";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(4.87vw,21.3dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 5.12s ease-in-out alternate infinite}
    @keyframes pause {to{transform:scale(1.3)}}
  }
  
figure{rotate:-3deg;scale:.96}
figure{background:repeating-linear-gradient(90deg,var(--paper) 0 26px,var(--ink) 26px 34px);border-radius:8rem 0} svg{rotate:11deg}
</style>
