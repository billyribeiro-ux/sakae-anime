<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'skewX(-8deg)'},{transform:'none'}],{
        easing:'cubic-bezier(.6,.05,.2,1)', duration:180000/94, iterations:Infinity,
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
  <header>Drama in two acts</header>
  <strong>01 Feb</strong>
  <h1 aria-label="Night Shift">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <circle cx="725" cy="307" r="274" fill="var(--shade)"/><path d="M11 219L975 552V263Z" fill="var(--spot)" stroke="none" stroke-width="3" /><g transform="translate(56 313) rotate(0)">
          <text class="word" font-size="321" text-anchor="start" textLength="734" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Night</text>
        </g><g transform="translate(192 612) rotate(-6)">
          <text class="word" font-size="351" text-anchor="start" textLength="739" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Shift</text>
        </g>
    </svg>
  </h1>
  <span>Castle Theatre</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Night Shift</h2>
    <p>19:30　A light in the stairwell</p>
    <p>20:45　The first train</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.9% 0.024 181.4); --ink: oklch(94.0% 0.042 87.4); --spot: oklch(78.1% 0.124 70.2); --shade: oklch(46.7% 0.055 190.4);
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
    grid-template-areas:"event date" "bill bill" "venue action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; border-left:.65em solid var(--spot); padding-left:.7em }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:right }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"event bill" "date bill" "venue bill" "action bill"; grid-template-columns:21fr 79fr; grid-template-rows:auto 1fr auto auto }
    strong { text-align:left }
  }
</style>
