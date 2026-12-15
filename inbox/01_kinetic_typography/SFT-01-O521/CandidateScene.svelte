<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:"1 .61" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1770, delay:-n*77, direction:'alternate', easing:'ease-in-out', iterations:Infinity
      }));
    const sync = () => tracks.forEach(t => quiet.matches ? t.pause() : t.play());
    sync();
    quiet.addEventListener('change',sync);
    return () => {
      quiet.removeEventListener('change',sync);
      tracks.forEach(t => t.cancel());
    };
  };
</script>

<main>
  <header><span>Short films</span><span>14 May</span></header>
  <section aria-label="End Credits">
    <svg class="art" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {@attach animate}>
        <path d="M-104 237Q226 -140 300 300T735 205" stroke="var(--spot)" stroke-width="112" fill="none"/>{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <rect class="pulse" width="42" height="26" x={j*43-46} y={314-138*Math.sin(j*.55)} fill="var(--ink)"/>
        {/each}
    </svg>
    <h1 aria-label="End Credits">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('End') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Credits') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Atlas Hall</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>14 May · Atlas Hall</strong>
    <h2>End Credits</h2>
    <p>17:00　Doors</p>
    <p>18:30　Short films</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.9% 0.024 181.4); --ink: oklch(94.0% 0.042 87.4); --spot: oklch(78.1% 0.124 70.2); --shade: oklch(46.7% 0.055 190.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; box-sizing:border-box; display:grid; grid-template-rows:auto 1fr auto; padding:0 4vw; overflow:clip }
  header,footer { display:flex; align-items:center; justify-content:space-between; gap:1em; min-height:max(64px,10dvh) }
  header { font:600 clamp(.8rem,1.55vw,1.8rem) system-ui; letter-spacing:.04em; text-transform:uppercase; border-bottom:1px solid }
  footer { border-top:1px solid; font-size:clamp(1rem,2.2vw,2.6rem) }
  section { position:relative; margin:3dvh 0 }
  svg { position:absolute; overflow:visible }
  .pulse,tspan { transform-origin:center; transform-box:fill-box }
  aside { width:min(66vw,20rem); padding:2rem; color:var(--ink); background:var(--paper); border:2px solid; font:1rem system-ui }
  aside::backdrop { background:oklch(10% 0 0/.7) }
  h2 { font-size:2.3rem }
    .first { left:0%; top:0%; width:100%; height:16%; }
    .last { left:0%; top:75%; width:100%; height:25%; }
    .art { left:0%; top:17%; width:100%; height:57%; }
  @media (min-width:900px) {
    .first { left:47%; top:0%; width:53%; height:70%; }
    .last { left:0%; top:70%; width:100%; height:30%; }
    .art { left:0%; top:0%; width:46%; height:68%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.6s ease-in-out infinite alternate }
    @keyframes lift { to { rotate:-6deg } }
  }
  .last {color:var(--paper);background:var(--spot);font-style:italic;} .first {color:var(--spot);filter:drop-shadow(-.6vw .5vw var(--shade))} .art { overflow:hidden; background:repeating-linear-gradient(0deg,var(--shade) 0 2px,transparent 2px 8px) }
.first{background:var(--shade);rotate:-10deg;color:var(--ink)} .last{rotate:-6deg;filter:drop-shadow(0 1.5dvh var(--shade));background:var(--ink)} section{background:repeating-linear-gradient(-15deg,transparent 0 8%,var(--spot) 8% 14%)}
section{scale:.91;pointer-events:none} .last{scale:.9 1} footer{position:relative;z-index:1}
</style>
