<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/archivo';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'scale(.89,1.03)'},{transform:'none'}],{
        easing:'steps(6,end)', duration:180000/124, iterations:Infinity,
        direction:'alternate', delay:-index*30000/124
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/124; }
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
  <header>Design lectures</header>
  <strong>02 Feb</strong>
  <h1 aria-label="Total Form">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <path d="M50 337L301 26L535 320L847 29L965 338L782 669L476 482L282 656Z" fill="var(--paper)"/>
      <circle cx="236" cy="518" r="154" fill="var(--shade)"/>
      <circle cx="236" cy="518" r="94" fill="var(--spot)"/>
      <path d="M9 19H258V219H9Z" fill="var(--ink)"/><g transform="translate(286 183) rotate(8)">
          <text class="word" font-size="257" text-anchor="start" textLength="632" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">TOTAL</text>
        </g><g transform="translate(425 601) rotate(-6)">
          <text class="word" font-size="312" text-anchor="start" textLength="562" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">FORM</text>
        </g>
    </svg>
  </h1>
  <span>Modul Hall</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Total Form</h2>
    <p>19:30　Surface and weight</p>
    <p>20:45　The honest edge</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
main {background:var(--spot);color:var(--ink)}
  h1 {background:var(--shade);clip-path:polygon(0 0,100% 10%,100% 100%,0 90%)}
  .word {fill:var(--ink);stroke:var(--spot);stroke-width:13px;paint-order:stroke fill}
  main > button {background:var(--ink);color:var(--spot)}
</style>
