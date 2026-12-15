<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
</script>

<main>
  <header>
    <span>Plate 01</span>
    <span>Night garden</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Moth">
      <defs><path id="name0" d="M50 511Q36 80 473 70"/></defs>
      <g transform="translate(81 94) scale(.87)">
        <g class="specimen" id="study0">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><path d="M300 283Q171 94 28 115Q-6 258 123 332Q56 466 213 507L300 362Z" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M273 302Q149 106 71 154Q66 221 273 302M274 330Q84 324 176 473Q222 474 274 330" fill="var(--shade)" stroke="none" stroke-width="3" /><circle cx="157" cy="230" r="32" fill="var(--ink)"/><circle cx="157" cy="230" r="14" fill="var(--paper)"/><path d="M300 213Q270 124 213 101" fill="none" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}<ellipse cx="300" cy="307" rx="20" ry="123" fill="var(--ink)"/>
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="128">
        <textPath href="#name0" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">Moth</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◇</span>
    <h1>A feathery aerial</h1>
    <p>The moth samples the night air through branched antennae.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Moth">
      <use href="#study0" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(20.6% 0.037 17.9); --ink: oklch(91.6% 0.084 82.8); --spot: oklch(64.8% 0.178 41.2); --shade: oklch(44.8% 0.081 60.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:radial-gradient(circle at 61% 62%,color-mix(in oklch,var(--shade) 31%,transparent) 42%,transparent 42.4%); border-radius:50% }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:left }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:start }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:54fr 46fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { rotate:7deg; translate:1% -2% } }
    @keyframes drift { from { transform:translateY(-13px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
