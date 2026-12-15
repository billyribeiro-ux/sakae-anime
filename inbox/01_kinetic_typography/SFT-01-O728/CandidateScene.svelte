<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/fraunces';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'translateX(-19px)'},{transform:'none'}],{
        easing:'cubic-bezier(.27,.92,.32,1)', duration:180000/106, iterations:Infinity,
        direction:'alternate', delay:-index*30000/106
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/106; }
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
  <header>Folk matinée</header>
  <strong>05 Aug</strong>
  <h1 aria-label="Sun Seed">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:25},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(14.4*j-0)+' 514 334)'}><path d="M521 165L482 41L561 41Z" fill="var(--spot)" stroke="none" stroke-width="3" /></g>
        {/each}<g transform="translate(216 321) rotate(0)">
          <text class="word" font-size="279" text-anchor="start" textLength="648" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Sun</text>
        </g><g transform="translate(187 524) rotate(-2)">
          <text class="word" font-size="263" text-anchor="start" textLength="571" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Seed</text>
        </g>
    </svg>
  </h1>
  <span>Farmhouse</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Sun Seed</h2>
    <p>19:30　Under the oak</p>
    <p>20:45　The lantern walk</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(27.0% 0.051 144.9); --ink: oklch(94.7% 0.104 105.3); --spot: oklch(83.5% 0.138 73.3); --shade: oklch(57.9% 0.090 149.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; padding:5dvh 5vw; box-sizing:border-box; display:grid; align-items:center; gap:2.5dvh 3vw; overflow:clip;
    grid-template-areas:"date event" "bill bill" "venue action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; background:var(--shade); padding:.3em; color:var(--paper) }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:left }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"event event date" "bill bill bill" "venue action action"; grid-template-columns:1fr 1fr 1fr; grid-template-rows:auto 1fr auto }
    strong { text-align:left }
  }
</style>
