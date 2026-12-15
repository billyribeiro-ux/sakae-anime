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
        scaleX:.66,rotationY:-25,ease:'sine.inOut',duration:1.24,stagger:0.083,repeat:-1,yoyo:true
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
  <h1 {@attach print}>Drum<br/>Lab</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><rect x="-77" y="-298" width="162" height="333" rx="0" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" /></g>
        {/each}<path d="M0 -242 25 -108 105 -218 69 -87 189 -151 100 -48 236 -54 111 0 236 54 100 48 189 151 69 87 105 218 25 108 0 242 -25 108 -105 218 -69 87 -189 151 -100 48 -236 54 -111 0 -236 -54 -100 -48 -189 -151 -69 -87 -105 -218 -25 -108Z" fill="var(--shade)" stroke="none" stroke-width="0" />
    </svg>
  </figure>
  <aside><small>Beat session</small><p>The Pit</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(77.9% 0.164 253.0); --paper: oklch(17.9% 0.035 301.8); --ink: oklch(97.0% 0.031 129.0); --spot: oklch(73.1% 0.279 340.0); --shade: oklch(93.5% 0.269 151.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"date btn" "type type" "art art";grid-template-columns:1fr 30vw;grid-template-rows:auto auto 1fr;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(18.25vw,14dvh);letter-spacing:-.046em;margin:0;text-align:right;rotate:4deg}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--spot);border-radius:32%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-35deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"art type" "art date" "art btn";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(9.25vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 3.01s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -5%;rotate:4deg}}
  }
  
</style>
