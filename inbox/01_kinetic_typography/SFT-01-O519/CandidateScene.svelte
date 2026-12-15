<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/jetbrains-mono';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ translate:"23px 0" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1736, delay:-n*223, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Observatory dance</span><span>06 Aug</span></header>
  <section aria-label="Orbit Ball">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <path d="M300 0V108" stroke="var(--spot)" stroke-width="2"/><circle cx="300" cy="317" r="213" fill="var(--shade)"/>{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <ellipse class="pulse" cx="300" cy="317" rx={12+j*12} ry="211" stroke="var(--ink)" fill="none" stroke-width="5"/>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <ellipse cx="300" cy="317" rx="213" ry={20+j*25} stroke="var(--paper)" fill="none" stroke-width="6"/>
        {/each}
    </svg>
    <h1 aria-label="Orbit Ball">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('ORBIT') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('BALL') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>High Ridge</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>06 Aug · High Ridge</strong>
    <h2>Orbit Ball</h2>
    <p>17:00　Doors</p>
    <p>18:30　Observatory dance</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(94.4% 0.039 83.8); --ink: oklch(25.4% 0.075 260.2); --spot: oklch(47.2% 0.206 261.1); --shade: oklch(69.3% 0.205 41.1);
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
    .first { left:0%; top:0%; width:100%; height:16%; }
    .last { left:0%; top:75%; width:100%; height:25%; }
    .art { left:0%; top:17%; width:100%; height:57%; }
  @media (min-width:900px) {
    .first { left:47%; top:0%; width:53%; height:70%; }
    .last { left:0%; top:70%; width:100%; height:30%; }
    .art { left:0%; top:0%; width:46%; height:68%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 2.2s ease-in-out infinite alternate }
    @keyframes lift { to { rotate:-6deg } }
  }
  section { background:repeating-radial-gradient(circle at 25% 32%,transparent 0 6px,oklch(43% .2 230/.16) 6px 8px) } .first {background:var(--shade)}
</style>
