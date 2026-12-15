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
        xPercent:12,skewY:19,ease:'sine.inOut',duration:1.40,stagger:0.102,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Past<br/>Lives</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <rect x="-210" y="-261" width="377" height="480" rx="14" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="-132" y="-197" width="358" height="450" rx="12" fill="var(--spot)" stroke="none" stroke-width="0" /><ellipse cx="44" cy="35" rx="116" ry="153" fill="var(--paper)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <aside><small>Archive</small><p>Foundry</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.071 71.4); --paper: oklch(27.3% 0.034 31.8); --ink: oklch(97.0% 0.047 51.9); --spot: oklch(83.9% 0.131 40.2); --shade: oklch(62.7% 0.174 11.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"art art" "type type" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:1fr auto auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(15.6vw,14dvh);letter-spacing:-.046em;margin:0;font-style:italic;letter-spacing:.01em}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--shade);border:8px double var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-36deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type date" "type art" "type btn";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(8.4vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.50s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:5% -6%;rotate:5deg}}
  }
  
</style>
