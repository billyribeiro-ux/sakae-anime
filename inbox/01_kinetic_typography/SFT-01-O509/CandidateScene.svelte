<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/jetbrains-mono';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"16deg" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1566, delay:-n*77, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Astronomy night</span><span>12 Nov</span></header>
  <section aria-label="Zero Hour">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:31},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*101%580)+' '+(j*179%579)+')'}><path class="pulse" d="M-21 0H21M0 -21V21" stroke="var(--shade)" stroke-width="2"/><text x="8" y="-7" font-size="15" fill="var(--ink)">{j+1}</text></g>
        {/each}<path d="M302 60A242 242 0 1 0 522 405A266 266 0 0 1 302 60" fill="var(--spot)"/>
    </svg>
    <h1 aria-label="Zero Hour">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('ZERO') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('HOUR') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Summit Deck</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>12 Nov · Summit Deck</strong>
    <h2>Zero Hour</h2>
    <p>17:00　Doors</p>
    <p>18:30　Astronomy night</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(19.1% 0.060 286.7); --ink: oklch(96.6% 0.003 128.5); --spot: oklch(87.8% 0.189 127.4); --shade: oklch(54.1% 0.132 272.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
    tspan { animation:lift 1.6s ease-in-out infinite alternate }
    @keyframes lift { to { transform:skew(-12deg) } }
  }
  section {background:repeating-radial-gradient(circle at 50% 50%,transparent 0 6%,color-mix(in oklch,var(--shade) 70%,transparent) 6.1% 6.4%);pointer-events:none}
  .first {color:var(--ink); width:86%; left:6%; rotate:-4deg}
  .art {top:23%; height:54%; background:radial-gradient(circle, var(--shade) 44%, transparent 44.2%)}
  .last {color:var(--spot);top:77%; width:86%;left:8%; rotate:5deg}
  @media(min-width:900px){
    .first {left:0; top:3%; width:41%; height:32%}
    .art {left:28%; top:12%; width:43%; height:74%}
    .last {left:59%; top:63%; width:41%; height:32%}
  }
</style>
