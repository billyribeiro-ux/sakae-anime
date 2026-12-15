<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/bricolage-grotesque';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'translateY(-24px)'},{transform:'none'}],{
        easing:'cubic-bezier(.4,0,.6,1)', duration:180000/165, iterations:Infinity,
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
  <header>Colour and brass</header>
  <strong>10 Feb</strong>
  <h1 aria-label="Chroma Jazz">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:24},(_,index)=>index) as j (j)}
          <path d="M0 0V673" stroke={'oklch(74% .2 '+(280+j*5)+')'} stroke-width="27" transform={'translate('+(j*41+37)+' 0)'}/>
        {/each}<g transform="translate(4 240) rotate(0)">
          <text class="word" font-size="226" text-anchor="start" textLength="968" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">Chroma</text>
        </g><g transform="translate(63 602) rotate(-5)">
          <text class="word" font-size="451" text-anchor="start" textLength="883" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Jazz</text>
        </g>
    </svg>
  </h1>
  <span>Prism Bar</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Chroma Jazz</h2>
    <p>19:30　Cadmium</p>
    <p>20:45　Cobalt</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.7% 0.072 289.8); --ink: oklch(93.2% 0.033 256.8); --spot: oklch(91.6% 0.108 183.1); --shade: oklch(70.8% 0.185 18.9);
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
    grid-template-areas:"venue date" "bill bill" "event action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; text-align:right; border-top:3px solid; padding-top:1rem }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:right }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"bill bill date" "bill bill event" "bill bill venue" "bill bill action"; grid-template-columns:37fr 37fr 26fr; grid-template-rows:auto 1fr auto auto }
    strong { text-align:left }
  }
</style>
