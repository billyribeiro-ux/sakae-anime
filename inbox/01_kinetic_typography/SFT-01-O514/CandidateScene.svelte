<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/unbounded';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:"1 .61" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1651, delay:-n*150, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Dance battle</span><span>04 Jul</span></header>
  <section aria-label="Fast Parts">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:72},(_,index)=>index) as j (j)}
          <g transform={'translate('+(55+j%9*61)+' '+(48+Math.floor(j/9)*68+42*Math.sin(j%9*.8))+')'}><rect class="pulse" width="59" height="66" fill={j%2?'var(--ink)':'var(--spot)'}/></g>
        {/each}
    </svg>
    <h1 aria-label="Fast Parts">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('FAST') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('PARTS') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Court Three</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>04 Jul · Court Three</strong>
    <h2>Fast Parts</h2>
    <p>17:00　Doors</p>
    <p>18:30　Dance battle</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(14.9% 0.032 281.8); --ink: oklch(96.1% 0.029 109.0); --spot: oklch(70.1% 0.258 320.0); --shade: oklch(90.5% 0.249 131.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
    .first { left:7%; top:61%; width:93%; height:20%; }
    .last { left:0%; top:81%; width:93%; height:19%; }
    .art { left:0%; top:1%; width:100%; height:60%; }
  @media (min-width:900px) {
    .first { left:0%; top:0%; width:56%; height:50%; }
    .last { left:0%; top:50%; width:50%; height:50%; }
    .art { left:54%; top:0%; width:46%; height:100%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.9s ease-in-out infinite alternate }
    @keyframes lift { to { scale:.91 } }
  }
</style>
