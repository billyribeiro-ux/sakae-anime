<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/space-grotesk';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:".76" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1838, delay:-n*77, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>New choreography</span><span>21 Mar</span></header>
  <section aria-label="Mirror Waltz">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j?'translate(600 0) scale(-1 1)':'translate(0 0)'}><circle cx="161" cy="120" r="52" fill={j?'var(--spot)':'var(--ink)'}/><path class="pulse" d="M44 564Q317 328 81 148L304 298L193 317L279 522Z" fill={j?'var(--shade)':'var(--ink)'}/></g>
        {/each}
    </svg>
    <h1 aria-label="Mirror Waltz">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Mirror') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Waltz') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Prism Theatre</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>21 Mar · Prism Theatre</strong>
    <h2>Mirror Waltz</h2>
    <p>17:00　Doors</p>
    <p>18:30　New choreography</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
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
    .first { left:0%; top:0%; width:97%; height:25%; }
    .last { left:12%; top:78%; width:88%; height:22%; }
    .art { left:0%; top:26%; width:100%; height:52%; }
  @media (min-width:900px) {
    .first { left:0%; top:0%; width:55%; height:30%; }
    .last { left:45%; top:70%; width:55%; height:30%; }
    .art { left:18%; top:19%; width:64%; height:62%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.6s ease-in-out infinite alternate }
    @keyframes lift { to { translate:5px 0 } }
  }
  .art { scale:.82 }
</style>
