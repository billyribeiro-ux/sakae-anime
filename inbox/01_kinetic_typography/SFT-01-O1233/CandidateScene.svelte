<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['Italic','Roman']) {
        reveal.to(type,{scrambleText:{text,chars:'+○□◈',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Gesso</h1>
    <small>Type Foundry　/　08</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="Roman alternating with Italic" {@attach engrave}>
      <g class="plate"><path d="M-307 224V-71A263 197 0 0 1 220 -71V224Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g><g class="gauge"><g transform="translate(178 97)">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--spot)" stroke-width="7" fill="none"/>
        {/each}</g></g><text x="-12" y="-21" text-anchor="middle" textLength="606" lengthAdjust="spacingAndGlyphs" font-size="168" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 -12 -21)" class="run" paint-order="stroke fill">Roman</text>
    </svg>
  </figure>
  <footer>
    <span>Roman → Italic</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(97.0% 0.066 120.4); --paper: oklch(93.7% 0.017 93.7); --ink: oklch(28.4% 0.016 322.4); --spot: oklch(49.6% 0.137 44.6); --shade: oklch(47.1% 0.075 271.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column-reverse;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(109deg)}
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
    .plate {animation:tick 4.98s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translateY(-61px)}}
  }
  figure{border-block:5px double var(--ink)}.run{font-style:italic}

</style>
