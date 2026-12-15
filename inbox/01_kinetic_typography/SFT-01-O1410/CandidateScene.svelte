<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["Under ice", "a key", "still turns."], ["Under us", "a door", "opens."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        rotationX:51,skewY:5,duration:2.81,ease:'sine.inOut',
        stagger:{amount:2.20,from:'center'},repeat:-1,yoyo:true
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
    <h1>Lake Metal</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--shade)" stroke-width="7" fill="none"/>
        {/each}
      <path d="M-323 -304L-242 -147L-276 -39L-167 88L-209 299M97 -309L87 -201L189 -119L112 -82L278 218L223 278" fill="none" stroke="var(--light)" stroke-width="24" /><g class="gloss"><circle cx="-61" cy="0" r="87" fill="none" stroke="var(--spot)" stroke-width="34"/><path d="M7 0H223V89M167 0V63" fill="none" stroke="var(--ink)" stroke-width="27" /></g>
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
  main { --light:oklch(96.6% 0.062 126.4); --paper: oklch(18.9% 0.050 290.6); --ink: oklch(94.3% 0.026 286.7); --spot: oklch(87.8% 0.175 200.8); --shade: oklch(51.3% 0.164 301.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"caption toggle" "knot knot" "poem poem";grid-template-rows:auto 1fr auto;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;background:linear-gradient(41deg,var(--paper),var(--light),var(--shade));border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(11vw,15.0dvh);text-align:right}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"caption poem" "toggle poem" "knot knot";grid-template-columns:28fr 72fr;grid-template-rows:auto auto 1fr;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(6.93vw,13.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 5.78s ease-in-out alternate infinite}
    @keyframes pause {to{transform:rotate(31deg) skewX(7deg)}}
  }
  
figure{border-radius:0 5rem 0 0;background:linear-gradient(110deg,var(--shade),var(--paper),var(--shade));border-block:6px double var(--spot)}svg{rotate:-31deg;scale:.9}
</style>
