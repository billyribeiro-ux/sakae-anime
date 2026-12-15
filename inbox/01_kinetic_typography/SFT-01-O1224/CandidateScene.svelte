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
        yPercent:-23,rotation:-11,ease:'sine.inOut',duration:2.04,stagger:0.102,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Mirror<br/>Man</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*91)+' '+(j*0)+')'}><rect x="-291" y="-235" width="46" height="462" rx="23" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}<ellipse cx="11" cy="-63" rx="148" ry="143" fill="var(--shade)" stroke="var(--spot)" stroke-width="24"/><ellipse cx="10" cy="183" rx="177" ry="99" fill="var(--spot)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <aside><small>Optics</small><p>Studio 1</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.062 127.4); --paper: oklch(95.3% 0.032 308.3); --ink: oklch(23.2% 0.053 310.5); --spot: oklch(58.5% 0.215 290.7); --shade: oklch(82.0% 0.063 328.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "art art" "type type";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(13.0vw,14dvh);letter-spacing:-.046em;margin:0;text-shadow:-.04em 0 var(--shade)}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:linear-gradient(to right,var(--shade),var(--ink),var(--spot));border-radius:60% 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-46deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type art" "date art" "btn art";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.17vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 5.46s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:1% -8%;rotate:1deg}}
  }
  
</style>
