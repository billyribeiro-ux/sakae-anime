<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
</script>

<main>
  <header>
    <span>Entry 30</span>
    <span>Reef pass</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Sailfin">
      <defs><path id="name29" d="M128 63V551"/></defs>
      <g transform="translate(103 85) scale(.79)">
        <g class="specimen" id="study29">
          <path d="M64 315Q134 154 256 176Q316 -20 441 61L398 227L571 141L513 302L578 445L396 362Q463 603 327 558L218 407Z" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M190 248L211 401M272 194L301 426M352 134L381 424" fill="none" stroke="var(--shade)" stroke-width="39" /><circle cx="138" cy="289" r="17" fill="var(--ink)"/>
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="135">
        <textPath href="#name29" startOffset="4%" textLength="424" lengthAdjust="spacingAndGlyphs">Sailfin</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">△</span>
    <h1>Tall fins</h1>
    <p>Dorsal and anal fins unfold into a broad outline.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Sailfin">
      <use href="#study29" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.7% 0.072 289.8); --ink: oklch(93.2% 0.033 256.8); --spot: oklch(91.6% 0.108 183.1); --shade: oklch(70.8% 0.185 18.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(90deg,color-mix(in oklch,var(--shade) 27%,transparent) 21%,transparent 21%); border-radius:0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:center }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5.5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:center }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:43fr 57fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:0 4%;scale:.89 1 } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
