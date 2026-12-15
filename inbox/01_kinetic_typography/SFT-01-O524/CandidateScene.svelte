<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/unbounded';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ translate:"0 25px" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1821, delay:-n*296, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Sculpture party</span><span>03 Nov</span></header>
  <section aria-label="Heavy Metal">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <path d="M68 535V42H533V535Z" fill="var(--spot)"/><path d="M149 505L93 127L311 322L517 112L482 511" fill="none" stroke="var(--ink)" stroke-width="95"/>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <path class="pulse" d="M45 55H567" transform={'translate(0 '+j*60+')'} stroke="var(--paper)" stroke-width="12"/>
        {/each}
    </svg>
    <h1 aria-label="Heavy Metal">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('HEAVY') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('METAL') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Foundry Yard</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>03 Nov · Foundry Yard</strong>
    <h2>Heavy Metal</h2>
    <p>17:00　Doors</p>
    <p>18:30　Sculpture party</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(44.2% 0.246 286.2); --ink: oklch(99.6% 0.020 106.8); --spot: oklch(96.6% 0.194 111.1); --shade: oklch(63.6% 0.236 1.2);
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
    .first { left:0%; top:0%; width:95%; height:18%; }
    .last { left:5%; top:18%; width:95%; height:18%; }
    .art { left:0%; top:38%; width:100%; height:62%; }
  @media (min-width:900px) {
    .first { left:0%; top:0%; width:100%; height:23%; }
    .last { left:48%; top:60%; width:52%; height:39%; }
    .art { left:0%; top:26%; width:46%; height:74%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 2.5s ease-in-out infinite alternate }
    @keyframes lift { to { scale:.96 1.14 } }
  }
</style>
