<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/jetbrains-mono';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'rotate(-3deg)'},{transform:'none'}],{
        easing:'steps(6,end)', duration:180000/138, iterations:Infinity,
        direction:'alternate', delay:-index*30000/138
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/138; }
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
  <header>Planetarium performance</header>
  <strong>19 May</strong>
  <h1 aria-label="Sky Code">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <g transform="translate(15 419) rotate(0)">
          <text class="word" font-size="410" text-anchor="start" textLength="445" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">SKY</text>
        </g><g transform="translate(914 653) rotate(-90)">
          <text class="word" font-size="433" text-anchor="start" textLength="596" lengthAdjust="spacingAndGlyphs" fill="var(--spot)" stroke="none" stroke-width="0" font-style="normal">CODE</text>
        </g>{#each Array.from({length:24},(_,index)=>index) as j (j)}
          <rect x={35+j*21} y="497" width={j%3?8:15} height="117" fill="var(--shade)"/>
        {/each}
    </svg>
  </h1>
  <span>Orbital Hall</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Sky Code</h2>
    <p>19:30　Beacons</p>
    <p>20:45　Solar wind</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.4% 0.052 270.5); --ink: oklch(92.7% 0.035 273.3); --spot: oklch(72.2% 0.145 275.2); --shade: oklch(58.8% 0.175 274.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
main{background:linear-gradient(110deg,var(--shade) 0 17%,var(--paper) 17% 90%,var(--spot) 90%)} h1 {border-block:3px solid var(--spot)} .word{font-style:italic}
</style>
