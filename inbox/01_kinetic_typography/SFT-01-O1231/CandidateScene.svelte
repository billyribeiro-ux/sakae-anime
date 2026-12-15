<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['BAM','ZAP']) {
        reveal.to(type,{scrambleText:{text,chars:'aeiou',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Blunt Caps</h1>
    <small>Type Foundry　/　06</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="ZAP alternating with BAM" {@attach engrave}>
      <g class="plate"><path d="M0 -242 25 -108 105 -218 69 -87 189 -151 100 -48 236 -54 111 0 236 54 100 48 189 151 69 87 105 218 25 108 0 242 -25 108 -105 218 -69 87 -189 151 -100 48 -236 54 -111 0 -236 -54 -100 -48 -189 -151 -69 -87 -105 -218 -25 -108Z" fill="var(--spot)" stroke="none" stroke-width="0" /><text x="267" y="-98" text-anchor="middle" textLength="123" lengthAdjust="spacingAndGlyphs" font-size="231" fill="var(--shade)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 267 -98)" >!</text></g><text x="0" y="93" text-anchor="middle" textLength="612" lengthAdjust="spacingAndGlyphs" font-size="261" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-7 0 93)" class="run" paint-order="stroke fill">ZAP</text><g class="gauge"><text x="-266" y="213" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs" font-size="243" fill="var(--shade)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 -266 213)" >!</text></g>
    </svg>
  </figure>
  <footer>
    <span>ZAP → BAM</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(79.9% 0.164 197.0); --paper: oklch(72.3% 0.234 358.5); --ink: oklch(23.5% 0.022 257.5); --spot: oklch(97.0% 0.035 51.3); --shade: oklch(35.1% 0.112 277.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-evenly;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row-reverse;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(335deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"type copy" "type bar";grid-template-columns:68% 32%;grid-template-rows:1fr auto;gap:2dvh 0}
    header {grid-area:copy;flex-direction:column-reverse;align-items:start}
    h1 {font-size:min(5.3vw,10dvh)}
    footer {grid-area:bar;flex-direction:column;align-items:stretch}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 4.01s ease-in-out alternate infinite}
    .plate {animation:tick 4.14s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:rotate(31deg) skewX(7deg)}}
  }
  figure{background:linear-gradient(40deg,var(--shade) 22%,transparent 22%);outline:2px solid;rotate:-3deg} h1{text-transform:uppercase}
figure{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border:0;border-radius:0 60% 0 0}main{border-left:4vw solid var(--shade)} header{border-bottom:.5rem solid var(--ink);padding-bottom:2rem}
</style>
