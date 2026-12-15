<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/newsreader';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'rotate(-3deg)'},{transform:'none'}],{
        easing:'steps(6,end)', duration:180000/70, iterations:Infinity,
        direction:'alternate', delay:-index*30000/70
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/70; }
        else bar.play();
      }
    }
    sync();
    preference.addEventListener('change',sync);
    return () => {
      preference.removeEventListener('change',sync);
      bars.forEach(bar => bar.cancel());
    };
  };
</script>

<main>
  <header>Opera scenes</header>
  <strong>10 Oct</strong>
  <h1 aria-label="Rosso Vivo">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <circle cx="241" cy="451" r="211" fill="var(--spot)"/><circle cx="784" cy="209" r="201" fill="var(--shade)"/><g transform="translate(41 319) rotate(-2)">
          <text class="word" font-size="343" text-anchor="start" textLength="878" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Rosso</text>
        </g><g transform="translate(223 598) rotate(0)">
          <text class="word" font-size="321" text-anchor="start" textLength="724" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Vivo</text>
        </g>
    </svg>
  </h1>
  <span>Teatro Mina</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Rosso Vivo</h2>
    <p>19:30　Red silk</p>
    <p>20:45　Lovers at dawn</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.7% 0.016 73.7); --ink: oklch(25.4% 0.015 302.4); --spot: oklch(46.6% 0.127 24.6); --shade: oklch(44.1% 0.069 251.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; padding:5dvh 5vw; box-sizing:border-box; display:grid; align-items:center; gap:2.5dvh 3vw; overflow:clip;
    grid-template-areas:"date date" "bill bill" "event venue" "action action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; font-style:italic; background:var(--ink); color:var(--paper); padding:.3em }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:left }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"bill event" "bill venue" "bill date" "bill action"; grid-template-columns:76fr 24fr; grid-template-rows:auto 1fr auto auto }
    strong { text-align:left }
  }
h1 {background:repeating-radial-gradient(ellipse at 73% 15%,transparent 0 8%,var(--spot) 8% 9%);rotate:7deg} .word{stroke:var(--paper);stroke-width:14px;paint-order:stroke fill} main{background:linear-gradient(75deg,var(--paper) 63%,color-mix(in oklch,var(--shade) 55%,var(--paper)) 63%)}
</style>
