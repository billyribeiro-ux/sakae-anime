<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ translate:"0 25px" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1940, delay:-n*223, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Foley concert</span><span>03 Sep</span></header>
  <section aria-label="Final Cut">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <rect y="258" width="600" height="84" fill="var(--spot)"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j?36:-36)+' 300 300)'}><circle cx="300" cy="102" r="74" fill="none" stroke="var(--ink)" stroke-width="28"/><path class="pulse" d="M284 176H317L299 593Z" fill="var(--ink)"/></g>
        {/each}
    </svg>
    <h1 aria-label="Final Cut">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Final') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Cut') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Pearl Cinema</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>03 Sep · Pearl Cinema</strong>
    <h2>Final Cut</h2>
    <p>17:00　Doors</p>
    <p>18:30　Foley concert</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(20.6% 0.037 17.9); --ink: oklch(91.6% 0.084 82.8); --spot: oklch(64.8% 0.178 41.2); --shade: oklch(44.8% 0.081 60.5);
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
    .first { left:0%; top:60%; width:90%; height:21%; }
    .last { left:10%; top:81%; width:90%; height:19%; }
    .art { left:0%; top:0%; width:100%; height:60%; }
  @media (min-width:900px) {
    .first { left:50%; top:3%; width:50%; height:45%; }
    .last { left:50%; top:50%; width:50%; height:45%; }
    .art { left:0%; top:0%; width:49%; height:100%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 2.2s ease-in-out infinite alternate }
    @keyframes lift { to { rotate:5deg } }
  }
  .art { scale:.84 } .first {background:var(--ink); color:var(--paper); rotate:6deg;} .last {font-style:italic} section { background:linear-gradient(15deg,transparent 52%,var(--spot) 52% 55%,transparent 55%),linear-gradient(-37deg,transparent 39%,var(--shade) 39% 44%,transparent 44%)}
.art{background:var(--ink);border-radius:50%;rotate:-37deg} .art circle,.pulse{stroke:var(--paper);stroke-width:17px} .pulse{fill:var(--paper)} .first{rotate:-5deg} .last{rotate:-14deg;text-shadow:4px 7px var(--shade)}
.last{scale:.86;translate:-4% 0}.first{scale:.93}
</style>
