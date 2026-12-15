<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/unbounded';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"-9deg", scale:".87 1" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1991, delay:-n*150, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Dub dance</span><span>14 Nov</span></header>
  <section aria-label="Bass Bend">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:19},(_,index)=>index) as j (j)}
          <circle class="pulse" cx={43+j*29} cy={300+134*Math.sin(j*.4)} r={91+26*Math.cos(j*.32)} stroke={j%3?'var(--shade)':'var(--spot)'} stroke-width="10" fill="var(--paper)"/>
        {/each}
    </svg>
    <h1 aria-label="Bass Bend">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('BASS') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('BEND') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Bay Six</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>14 Nov · Bay Six</strong>
    <h2>Bass Bend</h2>
    <p>17:00　Doors</p>
    <p>18:30　Dub dance</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(67.3% 0.217 34.5); --ink: oklch(18.5% 0.020 293.5); --spot: oklch(96.6% 0.032 87.3); --shade: oklch(30.1% 0.104 313.4);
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
    .first { left:0%; top:0%; width:97%; height:25%; }
    .last { left:12%; top:78%; width:88%; height:22%; }
    .art { left:0%; top:26%; width:100%; height:52%; }
  @media (min-width:900px) {
    .first { left:0%; top:0%; width:55%; height:30%; }
    .last { left:45%; top:70%; width:55%; height:30%; }
    .art { left:18%; top:19%; width:64%; height:62%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 1.9s ease-in-out infinite alternate }
    @keyframes lift { to { translate:5px 0 } }
  }
</style>
