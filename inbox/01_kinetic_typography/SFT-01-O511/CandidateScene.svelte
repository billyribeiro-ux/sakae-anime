<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:".76" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1600, delay:-n*223, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Blues on film</span><span>15 Jun</span></header>
  <section aria-label="Torch Song">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <path d="M285 171L600 392V600H283L196 312Z" fill="var(--shade)"/><rect x="182" y="22" width="236" height="351" rx="115" fill="var(--ink)"/>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <rect class="pulse" x="212" y={77+j*28} width="176" height="15" rx="8" fill="var(--paper)"/>
        {/each}<path d="M131 224Q134 466 300 428Q479 420 469 224M300 418V563H147H453" stroke="var(--spot)" fill="none" stroke-width="20"/>
    </svg>
    <h1 aria-label="Torch Song">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Torch') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Song') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Regal Theatre</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>15 Jun · Regal Theatre</strong>
    <h2>Torch Song</h2>
    <p>17:00　Doors</p>
    <p>18:30　Blues on film</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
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
  .first {font-style:italic} section { background:repeating-conic-gradient(from 0deg at 78% 20%,var(--shade) 0 4deg,transparent 4deg 10deg); } .last { color:var(--ink); background:var(--paper); rotate:3deg } .art {background:var(--spot);border-radius:50%}
section {pointer-events:none} footer{position:relative;z-index:1} .last {scale:.91}
</style>
