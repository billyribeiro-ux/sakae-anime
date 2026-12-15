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
        scaleY:1.25,rotationZ:6,ease:'sine.inOut',duration:1.56,stagger:0.121,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Final<br/>Reel</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*34)+')'}><circle cx="-261" cy="-222" r="10" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*34)+')'}><circle cx="261" cy="-222" r="10" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}<circle cx="0" cy="0" r="192" fill="var(--ink)" stroke="none" stroke-width="0"/><text x="0" y="114" text-anchor="middle" textLength="204" lengthAdjust="spacingAndGlyphs" font-size="324" fill="var(--paper)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 114)" >9</text>
    </svg>
  </figure>
  <aside><small>After hours</small><p>Cinema 9</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(88.6% 0.127 91.7); --paper: oklch(16.6% 0.047 17.9); --ink: oklch(87.6% 0.106 82.8); --spot: oklch(60.8% 0.224 41.2); --shade: oklch(40.8% 0.102 60.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"type type" "art art" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(15.6vw,14dvh);letter-spacing:-.046em;margin:0;font-style:italic}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--shade);border-block:26px solid var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-37deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"date btn" "art art" "type type";grid-template-columns:1fr 26vw;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(8.27vw,19dvh)}
    h1{display:flex;gap:3vw;justify-content:center;max-height:17dvh}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.99s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:1% -7%;rotate:-8deg}}
  }
  
</style>
