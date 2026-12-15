<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'translateX(-19px)'},{transform:'none'}],{
        easing:'steps(6,end)', duration:180000/94, iterations:Infinity,
        direction:'alternate', delay:-index*30000/94
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/94; }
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
  <header>Poetry reading</header>
  <strong>21 Aug</strong>
  <h1 aria-label="Lost Lines">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <g transform="translate(50 175) rotate(0)">
          <text class="word" font-size="199" text-anchor="start" textLength="894" lengthAdjust="spacingAndGlyphs" fill="var(--spot)" stroke="none" stroke-width="0" font-style="normal">Lost</text>
        </g><g transform="translate(50 332) rotate(0)">
          <text class="word" font-size="199" text-anchor="start" textLength="894" lengthAdjust="spacingAndGlyphs" fill="var(--paper)" stroke="var(--ink)" stroke-width="3" font-style="normal">Lost</text>
        </g><g transform="translate(24 579) rotate(0)">
          <text class="word" font-size="264" text-anchor="start" textLength="940" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Lines</text>
        </g><path d="M61 629H944" fill="none" stroke="var(--shade)" stroke-width="29" />
    </svg>
  </h1>
  <span>Low Bar</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Lost Lines</h2>
    <p>19:30　Postcards</p>
    <p>20:45　Across the bridge</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.8% 0.039 278.3); --ink: oklch(96.9% 0.037 88.5); --spot: oklch(65.9% 0.174 33.4); --shade: oklch(46.6% 0.102 352.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
main {background:linear-gradient(-18deg,var(--spot) 0 22%,var(--paper) 22%)} h1{background:radial-gradient(circle at 67% 35%,var(--shade) 31%,transparent 31.3%);rotate:-4deg} .word{font-style:italic;paint-order:stroke;stroke:var(--paper);stroke-width:8px;fill:var(--ink)}
</style>
