<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['rose','fern']) {
        reveal.to(type,{scrambleText:{text,chars:'♡♢♧♤',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Petite</h1>
    <small>Type Foundry　/　24</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="fern alternating with rose" {@attach engrave}>
      <g class="plate"><g transform="translate(-178 -55)">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*27.692)+' 0 0)'}><ellipse cx="0" cy="-124" rx="22" ry="108" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g></g><g class="gauge"><g transform="translate(177 96)">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><ellipse cx="0" cy="-83" rx="28" ry="88" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g></g><text x="0" y="114" text-anchor="middle" textLength="563" lengthAdjust="spacingAndGlyphs" font-size="297" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(8 0 114)" class="run" paint-order="stroke fill">fern</text>
    </svg>
  </figure>
  <footer>
    <span>fern → rose</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(80.9% 0.104 59.2); --paper: oklch(22.6% 0.019 214.9); --ink: oklch(86.8% 0.038 112.5); --spot: oklch(70.0% 0.189 30.9); --shade: oklch(61.9% 0.042 151.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-evenly;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column-reverse;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(101deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"copy bar" "type type";grid-template-columns:43% 57%;grid-template-rows:auto 1fr;gap:2dvh 0}
    header {grid-area:copy;flex-direction:row;align-items:center}
    h1 {font-size:min(3.4vw,10dvh)}
    footer {grid-area:bar;margin-left:4vw}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 4.67s ease-in-out alternate infinite}
    .plate {animation:tick 5.40s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translate(33px,-28px)}}
  }
  

</style>
