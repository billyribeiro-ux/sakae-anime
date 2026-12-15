<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["Dip twice", "in the", "same sky."], ["One hand", "is violet", "at dusk."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        scale:.8,rotation:7,duration:1.91,ease:'sine.inOut',
        stagger:{amount:1.42,from:'edges'},repeat:-1,yoyo:true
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
    <h1>Colour Bath</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      {#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}
      <g class="gloss"><circle cx="23" cy="-11" r="167" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--light)" stroke-width="7" fill="none"/>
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
  main { --light:oklch(79.9% 0.121 70.2); --paper: oklch(87.2% 0.028 106.3); --ink: oklch(23.1% 0.008 145.9); --spot: oklch(44.2% 0.034 71.7); --shade: oklch(49.1% 0.173 47.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"caption toggle" "poem poem" "knot knot";grid-template-rows:auto auto 1fr;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;border-radius:50%;background:radial-gradient(var(--shade),var(--paper))}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(11.77vw,15.0dvh);text-shadow:.054em .04em var(--spot)}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"caption knot" "poem knot" "toggle knot";grid-template-columns:53fr 47fr;grid-template-rows:auto 1fr auto;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(6.36vw,21.3dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 6.44s ease-in-out alternate infinite}
    @keyframes pause {to{transform:translate(-15px,47px) scale(.81)}}
  }
  
</style>
