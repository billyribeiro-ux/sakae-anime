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
        rotationX:57,yPercent:16,ease:'sine.inOut',duration:1.88,stagger:0.045,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Mono<br/>Box</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <rect x="-218" y="-149" width="427" height="321" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><text x="0" y="156" text-anchor="middle" textLength="248" lengthAdjust="spacingAndGlyphs" font-size="413" fill="var(--shade)" stroke="var(--shade)" stroke-width="6" transform="rotate(0 0 156)" >1</text>
    </svg>
  </figure>
  <aside><small>Talk series</small><p>Club One</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(84.4% 0.072 337.0); --paper: oklch(93.0% 0.037 70.7); --ink: oklch(19.9% 0.007 57.4); --spot: oklch(49.5% 0.104 119.8); --shade: oklch(76.7% 0.132 13.9);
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
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(19.5vw,14dvh);letter-spacing:-.046em;margin:0;font-style:italic}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--spot);rotate:5deg}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-33deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type art" "date art" "btn art";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(9.25vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 4.97s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:5% -7%;rotate:2deg}}
  }
  
</style>
