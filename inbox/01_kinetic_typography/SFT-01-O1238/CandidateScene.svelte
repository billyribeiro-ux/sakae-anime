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
      for (const text of ['mist','hill']) {
        reveal.to(type,{scrambleText:{text,chars:'-+:=|!',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Two Hills</h1>
    <small>Type Foundry　/　13</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="hill alternating with mist" {@attach engrave}>
      <g class="plate"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="120" cy="-81" r="120" fill="var(--spot)" stroke="none" stroke-width="0"/></g><text x="-17" y="101" text-anchor="middle" textLength="428" lengthAdjust="spacingAndGlyphs" font-size="329" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 -17 101)" class="run" paint-order="stroke fill">hill</text><g class="gauge">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 169)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>hill → mist</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(80.9% 0.104 24.2); --paper: oklch(88.2% 0.024 60.3); --ink: oklch(24.1% 0.006 99.9); --spot: oklch(45.2% 0.029 25.7); --shade: oklch(50.1% 0.148 1.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-between;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(84deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"copy type" "bar type";grid-template-columns:30% 70%;grid-template-rows:1fr auto;gap:2dvh 0}
    header {grid-area:copy;flex-direction:column-reverse;align-items:start}
    h1 {font-size:min(5.7vw,10dvh)}
    footer {grid-area:bar;flex-direction:column;align-items:stretch}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 3.68s ease-in-out alternate infinite}
    .plate {animation:tick 4.98s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translate(-15px,47px) scale(.81)}}
  }
  
</style>
