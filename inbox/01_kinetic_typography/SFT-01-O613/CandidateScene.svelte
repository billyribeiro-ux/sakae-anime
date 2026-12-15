<script lang="ts">
  import '@fontsource-variable/newsreader';
</script>

<main>
  <header>
    <span>Plate 13</span>
    <span>Reef crest</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Coral">
      <defs><path id="name12" d="M50 511Q36 80 473 70"/></defs>
      <g transform="translate(81 94) scale(.87)">
        <g class="specimen" id="study12">
          <path d="M301 580V199M300 315L157 267L118 89M159 268L62 207V121M301 401L420 264V101M421 281L519 179V107M300 496L474 418L543 298M462 431V341M292 451L115 422L48 335M109 413V327" fill="none" stroke="var(--spot)" stroke-width="33" /><path d="M301 214L241 143V46M301 214L347 155V72" fill="none" stroke="var(--shade)" stroke-width="24" />
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="128">
        <textPath href="#name12" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">Coral</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">×</span>
    <h1>Colony</h1>
    <p>A branching colony is built by many small polyps.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Coral">
      <use href="#study12" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.0% 0.029 84.6); --ink: oklch(29.8% 0.023 49.8); --spot: oklch(51.3% 0.108 50.5); --shade: oklch(74.7% 0.072 85.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6.4vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { translate:2% 0; rotate:-6deg } }
    @keyframes drift { from { transform:translateY(-11px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
