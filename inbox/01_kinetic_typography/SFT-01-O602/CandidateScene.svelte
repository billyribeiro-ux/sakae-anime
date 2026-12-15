<script lang="ts">
  import '@fontsource-variable/archivo';
</script>

<main>
  <header>
    <span>Figure 02</span>
    <span>Street canopy</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Ginkgo">
      <defs><path id="name1" d="M30 452L554 94"/></defs>
      <g transform="translate(39 28) scale(.92)">
        <g class="specimen" id="study1">
          <path d="M300 462Q226 327 20 277Q51 53 276 31L300 184L349 20Q568 82 587 266Q405 307 300 462" fill="var(--spot)" stroke="none" stroke-width="3" />{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(7.867*j-59)+' 300 462)'}><path d="M300 460Q300 287 277 73" fill="none" stroke="var(--paper)" stroke-width="3" /></g>
        {/each}<path d="M300 451Q298 527 367 592" fill="none" stroke="var(--ink)" stroke-width="13" />
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="146">
        <textPath href="#name1" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">GINKGO</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">△</span>
    <h1>A folding fan</h1>
    <p>Fine veins split repeatedly as they spread from the stem.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Ginkgo">
      <use href="#study1" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(94.0% 0.041 108.7); --ink: oklch(20.9% 0.008 95.4); --spot: oklch(50.5% 0.116 157.8); --shade: oklch(77.7% 0.147 51.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "detail" "art" "button"; grid-template-rows:auto auto 1fr auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:repeating-linear-gradient(45deg,transparent 0 23px,color-mix(in oklch,var(--ink) 13%,transparent) 23px 24px); border-radius:0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:right }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:end }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:52fr 48fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:0 4%;scale:.89 1 } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
