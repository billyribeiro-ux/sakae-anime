<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/space-grotesk';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'skewX(-8deg)'},{transform:'none'}],{
        easing:'ease-in-out', duration:180000/90, iterations:Infinity,
        direction:'alternate', delay:-index*30000/90
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/90; }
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
  <header>Hydrophone set</header>
  <strong>15 May</strong>
  <h1 aria-label="Stereo Glass">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(53+j*10)+' '+(187+j*13)+') rotate(3)'}>
          <text class="word" fill={j%2?'var(--spot)':'var(--ink)'} font-size="251" lengthAdjust="spacingAndGlyphs" textLength="827">Stereo</text>
        </g>
        {/each}{#each Array.from({length:23},(_,index)=>index) as j (j)}
          <circle cx={j*79%1003} cy={j*119%365+300} r={19+j} fill="var(--shade)" stroke="var(--ink)" stroke-width="2"/>
        {/each}<g transform="translate(9 638) rotate(-4)">
          <text class="word" font-size="327" text-anchor="start" textLength="924" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Glass</text>
        </g>
    </svg>
  </h1>
  <span>Blue Vault</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Stereo Glass</h2>
    <p>19:30　Air bubbles</p>
    <p>20:45　Layered currents</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(25.7% 0.036 265.6); --ink: oklch(98.3% 0.010 228.9); --spot: oklch(79.3% 0.106 256.6); --shade: oklch(68.2% 0.126 312.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
h1 g:nth-child(10) text{fill:var(--shade);stroke:var(--paper);stroke-width:4px}
</style>
