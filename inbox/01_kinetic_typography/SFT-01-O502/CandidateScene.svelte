<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/archivo';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"16deg" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1447, delay:-n*150, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Swiss print fair</span><span>08 Jun</span></header>
  <section aria-label="Futura Nord">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(104+j*165)+' 0)'}><path class="pulse" d="M-74 42H77V254H-74ZM-74 301H77V551H-74Z" fill={['var(--ink)','var(--spot)','var(--shade)'][j]}/></g>
        {/each}<circle cx="314" cy="300" r="152" fill="var(--paper)"/><path d="M309 137V453M150 296H468" stroke="var(--ink)" stroke-width="12"/>
    </svg>
    <h1 aria-label="Futura Nord">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('FUTURA') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('NORD') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Halle West</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>08 Jun · Halle West</strong>
    <h2>Futura Nord</h2>
    <p>17:00　Doors</p>
    <p>18:30　Swiss print fair</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
    .first { left:0%; top:1%; width:100%; height:20%; }
    .last { left:0%; top:22%; width:100%; height:19%; }
    .art { left:0%; top:40%; width:100%; height:60%; }
  @media (min-width:900px) {
    .first { left:0%; top:0%; width:44%; height:45%; }
    .last { left:0%; top:45%; width:100%; height:55%; }
    .art { left:46%; top:0%; width:54%; height:44%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.9s ease-in-out infinite alternate }
    @keyframes lift { to { transform:skew(-12deg) } }
  }
  main {background:linear-gradient(131deg,transparent 63%,var(--shade) 63%) var(--paper)} .last { rotate:-6deg; color:var(--paper); background:var(--ink) }
</style>
