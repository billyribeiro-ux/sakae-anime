<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        rotation:16,scaleY:.68,ease:'sine.inOut',duration:1.24,stagger:0.102,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Soft<br/>Bell</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <path d="M-222 102Q-155 59 -139 -121Q0 -371 139 -121Q155 59 222 102Z" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="0" cy="123" r="73" fill="var(--spot)" stroke="none" stroke-width="0"/><ellipse cx="0" cy="254" rx="228" ry="22" fill="none" stroke="var(--shade)" stroke-width="5"/>
    </svg>
  </figure>
  <aside><small>Sound bath</small><p>Still Hall</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(86.9% 0.112 97.2); --paper: oklch(34.0% 0.060 58.5); --ink: oklch(97.0% 0.033 124.6); --spot: oklch(77.8% 0.160 75.6); --shade: oklch(63.8% 0.039 180.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"type type" "art art" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(19.5vw,14dvh);letter-spacing:-.046em;margin:0;text-align:center}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--paper);border-radius:50%;outline:1px solid}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-41deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"type art" "date art" "btn art";grid-template-columns:43fr 57fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(11.01vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.01s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -7%;rotate:-4deg}}
  }
  
</style>
