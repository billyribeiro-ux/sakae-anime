<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/plus-jakarta-sans';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"-9deg", scale:".87 1" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1515, delay:-n*150, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Open architecture</span><span>27 Aug</span></header>
  <section aria-label="Solid State">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j%2?60:0)+' '+(501-60*j)+')'}><path class="pulse" d="M36 21L119 -30H486L405 21V72H36Z" fill={j%3?'var(--ink)':'var(--spot)'}/><path d="M405 21L486 -30V20L405 72Z" fill="var(--shade)"/></g>
        {/each}
    </svg>
    <h1 aria-label="Solid State">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('SOLID') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('STATE') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Pier Eleven</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>27 Aug · Pier Eleven</strong>
    <h2>Solid State</h2>
    <p>17:00　Doors</p>
    <p>18:30　Open architecture</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.1% 0.004 164.7); --ink: oklch(94.4% 0.017 99.6); --spot: oklch(58.6% 0.141 37.8); --shade: oklch(67.6% 0.022 145.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    .first { left:0%; top:0%; width:95%; height:18%; }
    .last { left:5%; top:18%; width:95%; height:18%; }
    .art { left:0%; top:38%; width:100%; height:62%; }
  @media (min-width:900px) {
    .first { left:0%; top:0%; width:100%; height:23%; }
    .last { left:48%; top:60%; width:52%; height:39%; }
    .art { left:0%; top:26%; width:46%; height:74%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.9s ease-in-out infinite alternate }
    @keyframes lift { to { scale:.96 1.14 } }
  }
</style>
