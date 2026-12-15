<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['gas','ice']) {
        reveal.to(type,{scrambleText:{text,chars:'♡♢♧♤',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Vapour Soft</h1>
    <small>Type Foundry　/　04</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="ice alternating with gas" {@attach engrave}>
      <g class="plate">{#each Array.from({length:31},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*11.613)+' 0 0)'}><ellipse cx="0" cy="0" rx="315" ry="57" fill="none" stroke="var(--spot)" stroke-width="3"/></g>
        {/each}</g><text x="0" y="89" text-anchor="middle" textLength="505" lengthAdjust="spacingAndGlyphs" font-size="316" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-11 0 89)" class="run" paint-order="stroke fill">ice</text><g class="gauge"><circle cx="207" cy="-166" r="97" fill="var(--light)" stroke="var(--ink)" stroke-width="3"/><path transform="translate(-234 136) scale(.39)" d="M0 -242 55 -96 210 -121 111 0 210 121 55 96 0 242 -55 96 -210 121 -111 0 -210 -121 -56 -96Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
    </svg>
  </figure>
  <footer>
    <span>ice → gas</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(89.1% 0.113 176.3); --paper: oklch(87.2% 0.054 286.6); --ink: oklch(19.6% 0.069 285.1); --spot: oklch(51.0% 0.226 312.9); --shade: oklch(48.6% 0.200 261.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-between;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column-reverse;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(201deg)}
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
    .gauge {animation:tick 3.35s ease-in-out alternate infinite}
    .plate {animation:tick 5.40s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translate(33px,-28px)}}
  }
  h1{font-style:italic} figure{background:radial-gradient(var(--shade),transparent 68%)}
</style>
