<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:".8 1.14" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1430, delay:-n*77, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>A midnight screening</span><span>03 Oct</span></header>
  <section aria-label="Black Honey">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <rect x="40" y="60" width="530" height="480" rx="22" fill="var(--shade)"/><path d="M0 90L453 256V381L0 533" fill="var(--spot)"/>{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <rect class="pulse" x={45+64*j} y="45" width="64" rx="31" height={170+286*Math.abs(Math.sin(j*.84))} fill="var(--ink)"/>
        {/each}<circle cx="445" cy="309" r="69" fill="var(--paper)"/><circle cx="445" cy="309" r="32" fill="var(--spot)"/>
    </svg>
    <h1 aria-label="Black Honey">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Black') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Honey') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Rex Cinema</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>03 Oct · Rex Cinema</strong>
    <h2>Black Honey</h2>
    <p>17:00　Doors</p>
    <p>18:30　A midnight screening</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.8% 0.039 278.3); --ink: oklch(96.9% 0.037 88.5); --spot: oklch(65.9% 0.174 33.4); --shade: oklch(46.6% 0.102 352.7);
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
    .first { left:0%; top:0%; width:100%; height:22%; }
    .last { left:0%; top:78%; width:100%; height:22%; }
    .art { left:0%; top:21%; width:100%; height:57%; }
  @media (min-width:900px) {
    .first { left:0%; top:6%; width:48%; height:40%; }
    .last { left:0%; top:49%; width:48%; height:40%; }
    .art { left:50%; top:0%; width:52%; height:100%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.6s ease-in-out infinite alternate }
    @keyframes lift { to { translate:0 -7px } }
  }
</style>
