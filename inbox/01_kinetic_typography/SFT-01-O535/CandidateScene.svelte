<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/space-grotesk';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:"1 .61" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:2008, delay:-n*223, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>New cinema</span><span>29 May</span></header>
  <section aria-label="Silver Screen">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:36},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*5)+' 300 300)'}><ellipse class="pulse" cx="300" cy="300" rx="245" ry="69" stroke={j%3?'var(--spot)':'var(--ink)'} fill="var(--shade)" fill-opacity=".08" stroke-width="3"/></g>
        {/each}
    </svg>
    <h1 aria-label="Silver Screen">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Silver') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Screen') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Canal Room</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>29 May · Canal Room</strong>
    <h2>Silver Screen</h2>
    <p>17:00　Doors</p>
    <p>18:30　New cinema</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(25.7% 0.036 265.6); --ink: oklch(98.3% 0.010 228.9); --spot: oklch(79.3% 0.106 256.6); --shade: oklch(68.2% 0.126 312.0);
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
    .first { left:0%; top:0%; width:100%; height:22%; }
    .last { left:0%; top:78%; width:100%; height:22%; }
    .art { left:0%; top:21%; width:100%; height:57%; }
  @media (min-width:900px) {
    .first { left:0%; top:6%; width:48%; height:40%; }
    .last { left:0%; top:49%; width:48%; height:40%; }
    .art { left:50%; top:0%; width:52%; height:100%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 2.2s ease-in-out infinite alternate }
    @keyframes lift { to { translate:0 -7px } }
  }
.art{background:linear-gradient(90deg,var(--shade),transparent 98%);clip-path:polygon(0 0,100% 20%,100% 100%,0 76%)} .first{font-style:italic} .last{color:var(--spot);filter:drop-shadow(0px 4px var(--shade))}
</style>
