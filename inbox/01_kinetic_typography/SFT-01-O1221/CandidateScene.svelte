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
        yPercent:23,scale:.8,ease:'sine.inOut',duration:1.56,stagger:0.045,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Still<br/>Clay</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <ellipse cx="0" cy="180" rx="257" ry="64" fill="var(--shade)" stroke="none" stroke-width="0"/><path d="M-129 -211H129Q73 -124 154 -41Q221 87 116 181H-116Q-221 87 -154 -41Q-73 -124 -129 -211Z" fill="var(--ink)" stroke="none" stroke-width="0" /><ellipse cx="0" cy="-211" rx="129" ry="33" fill="var(--spot)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <aside><small>Porcelain</small><p>Bench 6</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(94.3% 0.055 118.4); --paper: oklch(87.7% 0.014 91.7); --ink: oklch(22.4% 0.013 320.4); --spot: oklch(43.6% 0.114 42.6); --shade: oklch(41.1% 0.062 269.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "type type" "art art";grid-template-columns:1fr 30vw;grid-template-rows:auto auto 1fr;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(15.6vw,14dvh);letter-spacing:-.046em;margin:0;font-style:italic}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--paper);border:1px solid;border-radius:0 50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-43deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"date art" "type art" "btn art";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(8.4vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.99s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:1% -5%;rotate:-2deg}}
  }
  
</style>
