<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        xPercent:12,skewY:19,ease:'sine.inOut',duration:1.72,stagger:0.064,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Acid<br/>Cat</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <path d="M-232 1L-231 -266L-112 -127L101 -143L266 -260L224 2Q242 274 0 257Q-231 239 -232 1Z" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="-107" cy="2" r="62" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="107" cy="2" r="62" fill="var(--ink)" stroke="none" stroke-width="0"/><text x="0" y="172" text-anchor="middle" textLength="101" lengthAdjust="spacingAndGlyphs" font-size="107" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 172)" >X</text>
    </svg>
  </figure>
  <aside><small>Punk matinee</small><p>Door 7</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(73.9% 0.150 202.0); --paper: oklch(43.2% 0.244 255.2); --ink: oklch(97.0% 0.020 75.8); --spot: oklch(95.6% 0.192 80.1); --shade: oklch(62.6% 0.234 330.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"art art" "type type" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:1fr auto auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(18.25vw,14dvh);letter-spacing:-.046em;margin:0;rotate:-7deg}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--spot);rotate:7deg}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-44deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type date" "type art" "type btn";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(10.5vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 4.48s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -6%;rotate:-1deg}}
  }
  
</style>
