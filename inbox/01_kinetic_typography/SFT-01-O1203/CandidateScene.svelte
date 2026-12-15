<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        scaleX:.66,rotationY:-25,ease:'sine.inOut',duration:1.56,stagger:0.083,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Quiet<br/>Table</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <ellipse cx="-24" cy="-19" rx="249" ry="228" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="61" cy="-68" r="132" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-71" cy="86" r="101" fill="var(--shade)" stroke="none" stroke-width="0"/>
    {#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*42)+' '+(j*0)+')'}><circle cx="-184" cy="183" r="11" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}</svg>
  </figure>
  <aside><small>Clay club</small><p>Workshop</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.066 64.4); --paper: oklch(90.0% 0.022 36.5); --ink: oklch(32.9% 0.029 323.7); --spot: oklch(47.3% 0.108 358.4); --shade: oklch(55.6% 0.044 32.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"type type" "art art" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(15.6vw,14dvh);letter-spacing:-.046em;margin:0;text-align:right}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--paper);border-block:7px double var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-25deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type art" "date art" "btn art";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(7.4vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.99s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:1% -7%;rotate:-6deg}}
  }
  
figure{background:repeating-linear-gradient(127deg,var(--shade) 0 36px,var(--paper) 36px 42px);border-radius:48% 0;rotate:-5deg}h1{font-style:italic}
</style>
