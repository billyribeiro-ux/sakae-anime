<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        xPercent:12,skewY:19,ease:'sine.inOut',duration:1.24,stagger:0.045,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Silver<br/>Coil</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:28},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*12.857)+' 0 0)'}><ellipse cx="0" cy="0" rx="258" ry="57" fill="none" stroke="var(--ink)" stroke-width="4"/></g>
        {/each}<circle cx="0" cy="0" r="76" fill="var(--light)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <aside><small>Sculpture</small><p>Glasshouse</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.048 84.4); --paper: oklch(20.9% 0.039 248.6); --ink: oklch(96.3% 0.020 244.7); --spot: oklch(89.8% 0.135 158.8); --shade: oklch(53.3% 0.126 259.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "type type" "art art";grid-template-columns:1fr 30vw;grid-template-rows:auto auto 1fr;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(13.0vw,14dvh);letter-spacing:-.046em;margin:0;font-style:italic}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:linear-gradient(26deg,var(--spot),transparent);border-radius:46%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-23deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"art type" "art date" "art btn";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.17vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.01s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -5%;rotate:-8deg}}
  }
  
</style>
