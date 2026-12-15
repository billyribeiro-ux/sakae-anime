<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/newsreader';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'skewY(4deg)'},{transform:'none'}],{
        easing:'cubic-bezier(.6,.05,.2,1)', duration:180000/70, iterations:Infinity,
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
  <header>Court ballet</header>
  <strong>13 May</strong>
  <h1 aria-label="Velvet Rope">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <path d="M12 107Q386 657 975 40" fill="none" stroke="var(--spot)" stroke-width="69" /><path d="M41 157Q728 662 967 385" fill="none" stroke="var(--shade)" stroke-width="51" /><g transform="translate(120 228) rotate(-4)">
          <text class="word" font-size="282" text-anchor="start" textLength="805" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Velvet</text>
        </g><g transform="translate(37 649) rotate(0)">
          <text class="word" font-size="373" text-anchor="start" textLength="858" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Rope</text>
        </g>
    </svg>
  </h1>
  <span>Grand Salon</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Velvet Rope</h2>
    <p>19:30　The masque</p>
    <p>20:45　A last bow</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(85.0% 0.020 72.5); --ink: oklch(27.9% 0.027 359.7); --spot: oklch(42.3% 0.100 34.4); --shade: oklch(50.6% 0.041 68.1);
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
