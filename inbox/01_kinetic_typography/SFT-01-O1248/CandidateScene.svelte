<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['Pool','Drop']) {
        reveal.to(type,{scrambleText:{text,chars:'-+:=|!',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Ripple</h1>
    <small>Type Foundry　/　23</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="Drop alternating with Pool" {@attach engrave}>
      <g class="plate"><path d="M-321 198L117 -247L312 151Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*33)+')'}><ellipse cx="0" cy="-20" rx="325" ry="59" fill="none" stroke="var(--spot)" stroke-width="8"/></g>
        {/each}</g><text x="0" y="41" text-anchor="middle" textLength="466" lengthAdjust="spacingAndGlyphs" font-size="242" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-15 0 41)" class="run" paint-order="stroke fill">Drop</text><g class="gauge"><circle cx="134" cy="-175" r="93" fill="var(--light)" stroke="none" stroke-width="0"/></g>
    </svg>
  </figure>
  <footer>
    <span>Drop → Pool</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(79.0% 0.111 3.6); --paper: oklch(26.0% 0.055 155.9); --ink: oklch(93.7% 0.112 116.3); --spot: oklch(82.5% 0.149 84.3); --shade: oklch(56.9% 0.097 160.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(34deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"type type" "copy bar";grid-template-columns:54% 46%;grid-template-rows:1fr auto;gap:2dvh 0}
    header {grid-area:copy;flex-direction:row;align-items:center}
    h1 {font-size:min(4vw,10dvh)}
    footer {grid-area:bar;margin-left:4vw}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 4.34s ease-in-out alternate infinite}
    .plate {animation:tick 4.98s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translate(-15px,47px) scale(.81)}}
  }
  main{background:linear-gradient(143deg,var(--shade),transparent 54%) var(--paper)}
figure{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border-radius:0 50%;border:3px solid var(--shade)}svg{rotate:20deg}header{border-inline-start:1.1rem solid var(--spot);padding-inline-start:1rem}
</style>
