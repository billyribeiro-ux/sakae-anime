<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/unbounded';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ scale:".76" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1481, delay:-n*296, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Bass weekender</span><span>04 Apr</span></header>
  <section aria-label="Floor Fever">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(105+j%3*193)+' '+(105+Math.floor(j/3)*193)+') rotate('+(j%2?8:-6)+')'}><rect x="-91" y="-91" width="182" height="182" fill={j%2?'var(--spot)':'var(--shade)'}/><circle class="pulse" r="80" fill="var(--paper)"/><circle r="29" fill="var(--ink)"/></g>
        {/each}
    </svg>
    <h1 aria-label="Floor Fever">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('FLOOR') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('FEVER') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>Boiler Hall</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>04 Apr · Boiler Hall</strong>
    <h2>Floor Fever</h2>
    <p>17:00　Doors</p>
    <p>18:30　Bass weekender</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(20.0% 0.002 106.6); --ink: oklch(96.8% 0.034 103.4); --spot: oklch(64.4% 0.221 34.0); --shade: oklch(88.2% 0.201 120.0);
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
    .first { left:0%; top:60%; width:90%; height:21%; }
    .last { left:10%; top:81%; width:90%; height:19%; }
    .art { left:0%; top:0%; width:100%; height:60%; }
  @media (min-width:900px) {
    .first { left:50%; top:3%; width:50%; height:45%; }
    .last { left:50%; top:50%; width:50%; height:45%; }
    .art { left:0%; top:0%; width:49%; height:100%; }
  }
  @media (prefers-reduced-motion:no-preference) {
    tspan { animation:lift 2.5s ease-in-out infinite alternate }
    @keyframes lift { to { rotate:5deg } }
  }
</style>
