<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/plus-jakarta-sans';

  const animate: Attachment<SVGSVGElement> = node => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('.pulse'), (part,n) =>
      part.animate([{ rotate:"16deg" }, { scale:'1', translate:'0', rotate:'0deg' }], {
        duration:1685, delay:-n*296, direction:'alternate', easing:'ease-in-out', iterations:Infinity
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
  <header><span>Bridge walks</span><span>02 Mar</span></header>
  <section aria-label="Span Week">
    <svg class="art" viewBox="0 0 600 600" aria-hidden="true" {@attach animate}>
        <circle cx="348" cy="255" r="223" fill="var(--spot)"/>{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <path class="pulse" d="M0 410L70 202L141 410Z" transform={'translate('+(j*116-47)+' 0)'} stroke="var(--ink)" fill="none" stroke-width="13"/>
        {/each}<path d="M0 404H600M45 411V601M432 413V602" stroke="var(--ink)" stroke-width="33"/>
    </svg>
    <h1 aria-label="Span Week">
      <svg class="first" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('SPAN') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
      <svg class="last" viewBox="0 0 520 128" preserveAspectRatio="none" aria-hidden="true">
        <text x="260" y="103" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="129">{#each Array.from('WEEK') as letter, n (n)}<tspan style:animation-delay={-n*.19+'s'}>{letter}</tspan>{/each}</text>
      </svg>
    </h1>
  </section>
  <footer><span>East Quay</span><button popovertarget="bill">Running order ↗</button></footer>
  <aside popover="auto" id="bill">
    <strong>02 Mar · East Quay</strong>
    <h2>Span Week</h2>
    <p>17:00　Doors</p>
    <p>18:30　Bridge walks</p>
    <p>21:00　Closing set</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(89.6% 0.036 81.3); --ink: oklch(30.0% 0.020 66.9); --spot: oklch(53.3% 0.093 74.9); --shade: oklch(61.3% 0.036 71.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
    tspan { animation:lift 2.5s ease-in-out infinite alternate }
    @keyframes lift { to { translate:5px 0 } }
  }
  .art {scale:.78} .last {font-style:italic}
</style>
