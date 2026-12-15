<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/cormorant-garamond/latin-400.css';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'skewY(4deg)'},{transform:'none'}],{
        easing:'ease-in-out', duration:180000/81, iterations:Infinity,
        direction:'alternate', delay:-index*30000/81
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/81; }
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
  <header>Family theatre</header>
  <strong>04 Aug</strong>
  <h1 aria-label="Paper Boat">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <path d="M41 434L991 332L722 622L227 608Z" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M346 435L633 81L709 356Z" fill="var(--shade)" stroke="none" stroke-width="3" /><g transform="translate(17 226) rotate(-1)">
          <text class="word" font-size="286" text-anchor="start" textLength="836" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Paper</text>
        </g><g transform="translate(227 575) rotate(1)">
          <text class="word" font-size="271" text-anchor="start" textLength="596" lengthAdjust="spacingAndGlyphs" fill="var(--paper)" stroke="none" stroke-width="0" font-style="italic">Boat</text>
        </g>
    </svg>
  </h1>
  <span>Ori Stage</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Paper Boat</h2>
    <p>19:30　The river begins</p>
    <p>20:45　Return by sea</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(91.7% 0.032 73.5); --ink: oklch(27.9% 0.021 196.0); --spot: oklch(47.9% 0.184 30.5); --shade: oklch(59.4% 0.038 170.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; padding:5dvh 5vw; box-sizing:border-box; display:grid; align-items:center; gap:2.5dvh 3vw; overflow:clip;
    grid-template-areas:"event venue" "bill bill" "date action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; text-transform:uppercase; border-bottom:.15em solid }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:left }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"date bill" "venue bill" "action bill" "event bill"; grid-template-columns:23fr 77fr; grid-template-rows:auto 1fr auto auto }
    strong { text-align:left }
  }
</style>
