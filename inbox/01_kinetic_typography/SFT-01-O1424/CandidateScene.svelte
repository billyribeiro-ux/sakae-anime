<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["I hear", "the heat", "before it", "arrives."], ["One note", "dries out", "a field", "of grass."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        xPercent:7,yPercent:15,duration:2.51,ease:'sine.inOut',
        stagger:{amount:1.94,from:'start'},repeat:-1,yoyo:true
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
    <h1>Cicada</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*59)+' '+(j*0)+')'}><rect x="-450" y="-340" width="29" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="gloss"><ellipse cx="0" cy="0" rx="77" ry="159" fill="var(--ink)" stroke="none" stroke-width="0"/><ellipse cx="-92" cy="-41" rx="71" ry="153" fill="var(--spot)" stroke="none" stroke-width="0"/><ellipse cx="92" cy="-41" rx="71" ry="153" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(75.0% 0.093 348.6); --paper: oklch(85.7% 0.013 29.1); --ink: oklch(23.3% 0.041 337.6); --spot: oklch(40.4% 0.135 4.1); --shade: oklch(64.1% 0.079 31.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"poem poem" "knot knot" "caption toggle";grid-template-rows:auto 1fr auto;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;border-top:.5rem solid var(--ink)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(11vw,11.2dvh);text-align:right}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"knot caption" "knot poem" "knot toggle";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr auto;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(5.5vw,16.0dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 3.14s ease-in-out alternate infinite}
    @keyframes pause {to{transform:rotate(66deg)}}
  }
  
</style>
