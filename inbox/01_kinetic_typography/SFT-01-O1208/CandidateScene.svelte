<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        rotation:16,scaleY:.68,ease:'sine.inOut',duration:1.40,stagger:0.083,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Violet<br/>Drift</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*27)+')'}><ellipse cx="0" cy="-223" rx="293" ry="67" fill="none" stroke="var(--paper)" stroke-width="13"/></g>
        {/each}
    </svg>
  </figure>
  <aside><small>Light show</small><p>High Garden</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.113 221.3); --paper: oklch(26.7% 0.072 319.9); --ink: oklch(97.0% 0.021 227.8); --spot: oklch(96.4% 0.114 228.7); --shade: oklch(74.4% 0.180 345.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "art art" "type type";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(13.0vw,14dvh);letter-spacing:-.046em;margin:0;text-shadow:.055em 0 var(--shade)}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:linear-gradient(165deg,var(--spot),var(--light),var(--shade));border-radius:150px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-30deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"date btn" "art art" "type type";grid-template-columns:1fr 26vw;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7.0vw,19dvh)}
    h1{display:flex;gap:3vw;justify-content:center;max-height:17dvh}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.50s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:5% -8%;rotate:-1deg}}
  }
  
</style>
