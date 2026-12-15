<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/newsreader';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'translateY(-24px)'},{transform:'none'}],{
        easing:'ease-in-out', duration:180000/70, iterations:Infinity,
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
  <header>Chamber opera</header>
  <strong>03 Feb</strong>
  <h1 aria-label="Aria Alta">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(24.0*j-0)+' 500 337)'}><path d="M500 337V48" fill="none" stroke="var(--shade)" stroke-width="13" /></g>
        {/each}<g transform="translate(20 333) rotate(0)">
          <text class="word" font-size="437" text-anchor="start" textLength="940" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Aria</text>
        </g><g transform="translate(95 608) rotate(2)">
          <text class="word" font-size="317" text-anchor="start" textLength="785" lengthAdjust="spacingAndGlyphs" fill="var(--spot)" stroke="none" stroke-width="0" font-style="normal">Alta</text>
        </g>
    </svg>
  </h1>
  <span>Sala Blu</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Aria Alta</h2>
    <p>19:30　Prelude for two</p>
    <p>20:45　The upper room</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(22.3% 0.029 60.8); --ink: oklch(93.7% 0.040 80.9); --spot: oklch(78.9% 0.112 69.2); --shade: oklch(57.7% 0.149 40.1);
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
