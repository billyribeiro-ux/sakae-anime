<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/space-grotesk';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'rotate(-3deg)'},{transform:'none'}],{
        easing:'cubic-bezier(.4,0,.6,1)', duration:180000/90, iterations:Infinity,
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
  <header>Ambient performance</header>
  <strong>05 Feb</strong>
  <h1 aria-label="Slow Melt">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(308+j*-13)+' '+(433+j*14)+') rotate(-7)'}>
          <text class="word" fill={j%2?'var(--spot)':'var(--ink)'} font-size="281" lengthAdjust="spacingAndGlyphs" textLength="640">Melt</text>
        </g>
        {/each}<g transform="translate(37 156) rotate(2)">
          <text class="word" font-size="217" text-anchor="start" textLength="933" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Slow</text>
        </g>
    </svg>
  </h1>
  <span>Iceworks</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Slow Melt</h2>
    <p>19:30　Winter light</p>
    <p>20:45　Thaw in blue</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.4% 0.041 214.1); --ink: oklch(27.2% 0.071 281.8); --spot: oklch(45.2% 0.203 307.0); --shade: oklch(54.4% 0.072 257.8);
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
h1 g:nth-last-child(2) text{fill:var(--paper);stroke:var(--ink);stroke-width:5px} h1 {background:linear-gradient(132deg,var(--paper) 59%,var(--shade) 59%)}
main {background:repeating-linear-gradient(-22deg,transparent 0 8px,color-mix(in oklch,var(--spot) 19%,transparent) 8px 11px),var(--paper)}
    h1{background:repeating-linear-gradient(105deg,var(--paper) 0 32px,var(--shade) 32px 36px); rotate:-7deg;clip-path:polygon(0 8%,100% 0,98% 92%,5% 100%)}
    h1 g:last-child text{paint-order:stroke;stroke:var(--paper);stroke-width:18px}
    </style>
