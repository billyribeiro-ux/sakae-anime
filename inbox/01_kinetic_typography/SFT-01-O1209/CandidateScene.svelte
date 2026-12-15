<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        scaleY:1.25,rotationZ:6,ease:'sine.inOut',duration:1.56,stagger:0.102,repeat:-1,yoyo:true
      });
      return ()=>{run.kill();split.revert();};
    });
    return ()=>{
      media.revert();
      if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  }
</script>

<main class={{back}}>
  <h1 {@attach print}>Axial<br/>Mode</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*100)+')'}><rect x="-299" y="-244" width="600" height="42" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><rect x="-17" y="-266" width="34" height="175" rx="2" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--ink)" stroke-width="3" fill="none"/>
        {/each}
    </svg>
  </figure>
  <aside><small>Simulation</small><p>Unit 08</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(75.4% 0.168 56.8); --paper: oklch(84.6% 0.042 63.3); --ink: oklch(25.0% 0.023 48.9); --spot: oklch(48.3% 0.109 56.9); --shade: oklch(56.3% 0.042 53.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "type type" "art art";grid-template-columns:1fr 30vw;grid-template-rows:auto auto 1fr;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(15.6vw,14dvh);letter-spacing:-.046em;margin:0;text-transform:uppercase}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--paper);outline:1px solid}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-31deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type date" "type art" "type btn";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(8.4vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.99s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:1% -5%;rotate:0deg}}
  }
  
</style>
