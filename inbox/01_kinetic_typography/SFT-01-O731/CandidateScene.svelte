<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'translateY(-24px)'},{transform:'none'}],{
        easing:'cubic-bezier(.4,0,.6,1)', duration:180000/94, iterations:Infinity,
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
  <header>Film with live score</header>
  <strong>08 Oct</strong>
  <h1 aria-label="After Image">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <rect width="14" height="1027" x={j*40} transform={'rotate('+(j*15)+' 476 320)'} fill={j%2?'var(--spot)':'var(--shade)'} opacity=".49"/>
        {/each}<g transform="translate(36 192) rotate(7)">
          <text class="word" font-size="324" text-anchor="start" textLength="670" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">After</text>
        </g><g transform="translate(243 605) rotate(-8)">
          <text class="word" font-size="355" text-anchor="start" textLength="698" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="italic">Image</text>
        </g>
    </svg>
  </h1>
  <span>Palace Screen</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>After Image</h2>
    <p>19:30　A city remembers</p>
    <p>20:45　Last exposure</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.6% 0.047 302.1); --ink: oklch(90.7% 0.036 49.2); --spot: oklch(61.3% 0.204 17.4); --shade: oklch(44.3% 0.115 299.2);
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
main{background:radial-gradient(ellipse at 26% 76%,var(--shade),var(--paper))} h1 {clip-path:polygon(0 8%,100% 0,94% 91%,2% 100%);background:var(--spot)} h1 rect{fill:var(--paper);opacity:.55;scale:.7 1;transform-origin:center;transform-box:fill-box} .word{font-style:italic;stroke:var(--paper);paint-order:stroke;stroke-width:10px}
main {background:linear-gradient(140deg,var(--paper) 40%,var(--shade) 40% 63%,var(--paper) 63% 80%,var(--shade) 80%)}
    h1 {clip-path:none;background:radial-gradient(circle at 47% 47%,var(--spot) 42%,transparent 42.4%);rotate:8deg}
    h1 rect{opacity:1;fill:var(--ink)}
    .word{stroke-width:18px}
    </style>
