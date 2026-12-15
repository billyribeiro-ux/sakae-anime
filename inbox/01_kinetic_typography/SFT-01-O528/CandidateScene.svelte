<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/fraunces';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:"1 .61" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1889, delay:-n*296, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Botanical concerts</span><span>27 Jun</span></header>
  <section aria-label="Night Bloom">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <circle cx="301" cy="130" r="88" fill="var(--ink)"/>{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*13-78)+' 300 472)'}><path class="pulse" d="M300 479Q421 336 300 191Q179 336 300 479" fill={j%3?'var(--spot)':'var(--shade)'} stroke="var(--paper)" stroke-width="3"/></g>
        {/each}
    </svg>
    <h1 aria-label="Night Bloom">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Night') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('Bloom') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Aster Farm</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>27 Jun · Aster Farm</strong>
    <h2>Night Bloom</h2>
    <p>17:00　Doors</p>
    <p>18:30　Botanical concerts</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(19.8% 0.055 295.8); --ink: oklch(92.5% 0.020 40.5); --spot: oklch(74.8% 0.120 359.4); --shade: oklch(67.0% 0.119 285.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
    .first { left:0%; top:0%; width:100%; height:16%; }
    .last { left:0%; top:75%; width:100%; height:25%; }
    .art { left:0%; top:17%; width:100%; height:57%; }
  @media (min-width:900px) {
    .first { left:47%; top:0%; width:53%; height:70%; }
    .last { left:0%; top:70%; width:100%; height:30%; }
    .art { left:0%; top:0%; width:46%; height:68%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 2.5s ease-in-out infinite alternate }
    @keyframes lift { to { rotate:-6deg } }
  }
  .first {font-style:italic} .last {color:var(--spot)} main {background:radial-gradient(ellipse at 20% 76%,var(--shade),transparent 66%),var(--paper)}
</style>
