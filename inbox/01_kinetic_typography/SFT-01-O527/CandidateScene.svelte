<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/cormorant-garamond/latin-400.css';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"-9deg", scale:".87 1" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1872, delay:-n*223, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Woodblock printing</span><span>17 Dec</span></header>
  <section aria-label="Cold Fire">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <circle cx="307" cy="318" r="239" fill="var(--spot)"/>{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <path class="pulse" d="M0 0L207 88H-193Z" transform={'translate(300 '+(56+j*36)+') scale('+(j*.083+.25)+')'} fill={j%2?'var(--ink)':'var(--paper)'}/>
        {/each}
    </svg>
    <h1 aria-label="Cold Fire">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Cold') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Fire') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Izu Court</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>17 Dec · Izu Court</strong>
    <h2>Cold Fire</h2>
    <p>17:00　Doors</p>
    <p>18:30　Woodblock printing</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.2% 0.022 95.3); --ink: oklch(26.1% 0.006 134.9); --spot: oklch(47.2% 0.027 60.7); --shade: oklch(52.1% 0.137 36.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
    tspan { animation:lift 2.2s ease-in-out infinite alternate }
    @keyframes lift { to { transform:skew(-12deg) } }
  }
</style>
