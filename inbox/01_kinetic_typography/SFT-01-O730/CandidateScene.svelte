<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/bricolage-grotesque';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'scale(.89,1.03)'},{transform:'none'}],{
        easing:'cubic-bezier(.6,.05,.2,1)', duration:180000/165, iterations:Infinity,
        direction:'alternate', delay:-index*30000/165
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/165; }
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
  <header>Lens workshop</header>
  <strong>07 Aug</strong>
  <h1 aria-label="Light Slip">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(164+j*25)+' '+(355+j*7)+') rotate(-10)'}>
          <text class="word" fill={j%2?'var(--spot)':'var(--ink)'} font-size="385" lengthAdjust="spacingAndGlyphs" textLength="596">Light</text>
        </g>
        {/each}<g transform="translate(54 679) rotate(-6)">
          <text class="word" font-size="288" text-anchor="start" textLength="731" lengthAdjust="spacingAndGlyphs" fill="var(--shade)" stroke="none" stroke-width="0" font-style="italic">Slip</text>
        </g>
    </svg>
  </h1>
  <span>Lamp Hall</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Light Slip</h2>
    <p>19:30　Split spectrum</p>
    <p>20:45　Glass at dusk</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(22.7% 0.067 288.9); --ink: oklch(97.2% 0.019 196.8); --spot: oklch(92.4% 0.106 197.7); --shade: oklch(70.4% 0.167 314.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
h1 g:nth-child(9) text {fill:var(--paper);stroke:var(--ink);stroke-width:5px} h1{background:linear-gradient(45deg,var(--shade),transparent 52%)}
</style>
