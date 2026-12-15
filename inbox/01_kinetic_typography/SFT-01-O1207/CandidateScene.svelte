<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        skewX:-25,yPercent:-10,ease:'sine.inOut',duration:1.24,stagger:0.064,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Wild<br/>Lime</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*32.727)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--spot)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}<circle cx="0" cy="0" r="98" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="41" fill="var(--light)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <aside><small>Flower market</small><p>North Gate</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(82.0% 0.102 354.6); --paper: oklch(92.7% 0.015 35.1); --ink: oklch(30.3% 0.046 343.6); --spot: oklch(47.4% 0.148 10.1); --shade: oklch(71.1% 0.087 37.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"type type" "art art" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(19.5vw,14dvh);letter-spacing:-.046em;margin:0;text-align:center}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--shade);border-radius:100% 0 100% 100%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-29deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type art" "date art" "btn art";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(9.25vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.01s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -7%;rotate:-2deg}}
  }
  
</style>
