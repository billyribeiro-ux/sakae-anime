<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        scaleX:.66,rotationY:-25,ease:'sine.inOut',duration:1.88,stagger:0.083,repeat:-1,yoyo:true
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
  <h1 {@attach print}>High<br/>Tide</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*130)+')'}><path d="M-300 -300L300 -179H-300Z" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}
    <circle cx="104" cy="76" r="123" fill="var(--spot)" stroke="none" stroke-width="0"/></svg>
  </figure>
  <aside><small>Book fair</small><p>Pier Hall</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(86.4% 0.086 13.0); --paper: oklch(95.0% 0.044 106.7); --ink: oklch(21.9% 0.009 93.4); --spot: oklch(51.5% 0.125 155.8); --shade: oklch(78.7% 0.159 49.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"type type" "art art" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(19.5vw,14dvh);letter-spacing:-.046em;margin:0;text-transform:uppercase}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--ink);border-right:8vw solid var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-45deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"art type" "art date" "btn date";grid-template-columns:47fr 53fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(10.5vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 4.97s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:5% -7%;rotate:0deg}}
  }
  
main{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px) var(--paper)}figure{border-right:none;border-radius:50% 0 0 50%;rotate:-12deg} svg{scale:.8}
</style>
