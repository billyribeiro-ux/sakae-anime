<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        skewX:-25,yPercent:-10,ease:'sine.inOut',duration:1.72,stagger:0.102,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Dark<br/>Halo</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      <circle cx="0" cy="0" r="245" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="-64" cy="-22" r="188" fill="var(--paper)" stroke="none" stroke-width="0"/>{#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
    </svg>
  </figure>
  <aside><small>Chamber music</small><p>Room Two</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(88.6% 0.118 84.7); --paper: oklch(17.8% 0.046 271.3); --ink: oklch(92.9% 0.043 81.5); --spot: oklch(61.9% 0.204 26.4); --shade: oklch(42.6% 0.119 345.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "art art" "type type";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(19.5vw,14dvh);letter-spacing:-.046em;margin:0;rotate:-6deg}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:radial-gradient(ellipse,var(--shade),transparent 69%);border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-26deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"art type" "art date" "btn date";grid-template-columns:47fr 53fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(12.49vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 4.48s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -8%;rotate:-5deg}}
  }
  
@media(max-width:969px){h1{font-size:min(18vw,11.5dvh);rotate:-4deg;transform-origin:left bottom;translate:1.5vw -1dvh}}
</style>
