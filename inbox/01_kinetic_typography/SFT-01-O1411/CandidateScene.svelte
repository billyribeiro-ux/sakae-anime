<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';

  const stanzas=[["A wall", "remembers", "the door."], ["A hand", "remembers", "the brass."]];
  let turn=$state(false);
  function read(node:HTMLElement){
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(node,{type:'words',tag:'span'});
      gsap.to(split.words,{
        yPercent:25,rotation:4,duration:1.61,ease:'sine.inOut',
        stagger:{amount:1.16,from:'end'},repeat:-1,yoyo:true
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
    <h1>Threshold</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*61)+' '+(j*0)+')'}><rect x="-450" y="-340" width="30" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <path d="M-201 214V-31A201 205 0 0 1 201 -31V214Z" fill="var(--spot)" stroke="none" stroke-width="0" /><g class="gloss"><rect x="-107" y="-182" width="251" height="412" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="85" cy="33" r="23" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
    {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*34)+')'}><rect x="-246" y="173" width="524" height="17" rx="2" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</svg>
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
  main { --light:oklch(97.0% 0.104 225.3); --paper: oklch(27.7% 0.066 323.9); --ink: oklch(97.0% 0.019 231.8); --spot: oklch(97.0% 0.105 232.7); --shade: oklch(75.4% 0.165 349.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"knot knot" "poem poem" "caption toggle";grid-template-rows:1fr auto auto;grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}
  header {grid-area:caption;align-self:center}
  small {font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}
  h1 {font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}
  figure {position:relative;grid-area:knot;margin:0;overflow:hidden;border-bottom:2rem solid var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  section {grid-area:poem;align-self:center}
  .line {display:block}
  p {letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min(11vw,15.0dvh);}
  button {grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media(min-width:960px){
    main {grid-template-areas:"caption knot" "poem knot" "poem toggle";grid-template-columns:55fr 45fr;grid-template-rows:auto 1fr auto;padding:5dvh 5vw;gap:3dvh 4vw}
    h1 {font-size:min(3.1vw,6.4dvh)}
    p {font-size:min(6.16vw,21.3dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .gloss {animation:pause 6.44s ease-in-out alternate infinite}
    @keyframes pause {to{transform:scaleX(.73)}}
  }
  
figure{border-radius:50% 50% 0 0;background:linear-gradient(143deg,var(--shade),transparent 54%)}main{background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px var(--paper)}svg{rotate:9deg}header{padding-left:1rem;border-left:1rem solid var(--spot)}
</style>
