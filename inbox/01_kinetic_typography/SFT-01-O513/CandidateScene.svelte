<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/newsreader';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"-9deg", scale:".87 1" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1634, delay:-n*77, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Clay biennial</span><span>18 Apr</span></header>
  <section aria-label="Terra Viva">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <path d="M45 188L141 16H442L558 190L461 504L241 586L81 461Z" fill="var(--shade)"/><path d="M300 93V366L404 334L300 93" fill="var(--paper)"/><path d="M187 408H398Q327 525 187 408" fill="var(--spot)"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(185+j*229)+' 177)'}><path class="pulse" d="M-85 0Q12 -90 81 0Q-12 90 -85 0" fill="var(--ink)"/><circle r="27" fill="var(--paper)"/></g>
        {/each}
    </svg>
    <h1 aria-label="Terra Viva">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Terra') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Viva') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Cour des Arts</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>18 Apr · Cour des Arts</strong>
    <h2>Terra Viva</h2>
    <p>17:00　Doors</p>
    <p>18:30　Clay biennial</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.7% 0.016 73.7); --ink: oklch(25.4% 0.015 302.4); --spot: oklch(46.6% 0.127 24.6); --shade: oklch(44.1% 0.069 251.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
    tspan { animation:lift 1.6s ease-in-out infinite alternate }
    @keyframes lift { to { rotate:5deg } }
  }
</style>
