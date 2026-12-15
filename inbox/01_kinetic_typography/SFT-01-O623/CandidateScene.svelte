<script lang="ts">
  import '@fontsource-variable/newsreader';
</script>

<main>
  <header>
    <span>Entry 23</span>
    <span>Leaf litter</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Snail">
      <defs><path id="name22" d="M128 63V551"/></defs>
      <g transform="translate(103 85) scale(.79)">
        <g class="specimen" id="study22">
          <path d="M22 461L151 385L346 428Q546 445 503 328L534 310Q630 462 491 484Z" fill="var(--ink)" stroke="none" stroke-width="3" /><circle cx="251" cy="268" r="203" fill="var(--spot)"/><path d="M370 426C100 455 40 254 188 164Q346 95 361 257Q375 379 246 340Q181 306 247 257" fill="none" stroke="var(--paper)" stroke-width="19" /><path d="M516 344L506 216M517 336L573 244" fill="none" stroke="var(--ink)" stroke-width="6" /><circle cx="505" cy="215" r="11" fill="var(--ink)"/><circle cx="573" cy="241" r="11" fill="var(--ink)"/>
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="135">
        <textPath href="#name22" startOffset="4%" textLength="424" lengthAdjust="spacingAndGlyphs">Snail</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">△</span>
    <h1>Spiral</h1>
    <p>The shell grows by adding material around the open edge.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Snail">
      <use href="#study22" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(22.3% 0.029 60.8); --ink: oklch(93.7% 0.040 80.9); --spot: oklch(78.9% 0.112 69.2); --shade: oklch(57.7% 0.149 40.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "detail" "art" "button"; grid-template-rows:auto auto 1fr auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(90deg,color-mix(in oklch,var(--shade) 27%,transparent) 21%,transparent 21%); border-radius:0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:center }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6.4vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:center }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:57fr 43fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:0 4%;scale:.89 1 } }
    @keyframes drift { from { transform:translateY(-11px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
