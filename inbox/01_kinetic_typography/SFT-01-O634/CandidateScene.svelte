<script lang="ts">
  import '@fontsource-variable/unbounded';
</script>

<main>
  <header>
    <span>Specimen 34</span>
    <span>Warm slope</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Viper">
      <defs><path id="name33" d="M41 501Q151 195 551 369"/></defs>
      <g transform="translate(0 -33) scale(.96)">
        <g class="specimen" id="study33">
          <path d="M117 499C719 598 597 221 255 390S4 81 316 186" fill="none" stroke="var(--spot)" stroke-width="102" /><path d="M117 499C719 598 597 221 255 390S4 81 316 186" fill="none" stroke="var(--shade)" stroke-width="29" /><path d="M267 184Q331 69 473 172L417 242Q348 269 267 184" fill="var(--ink)" stroke="none" stroke-width="3" /><circle cx="409" cy="163" r="13" fill="var(--paper)"/><path d="M443 206L529 228L567 221M529 228L551 253" fill="none" stroke="var(--shade)" stroke-width="7" />
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="105">
        <textPath href="#name33" startOffset="4%" textLength="497" lengthAdjust="spacingAndGlyphs">VIPER</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">×</span>
    <h1>Tongue tips</h1>
    <p>A forked tongue samples chemical traces on both sides.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Viper">
      <use href="#study33" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(14.9% 0.032 281.8); --ink: oklch(96.1% 0.029 109.0); --spot: oklch(70.1% 0.258 320.0); --shade: oklch(90.5% 0.249 131.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:repeating-radial-gradient(circle at 56% 20%,color-mix(in oklch,var(--spot) 33%,transparent) 0 1px,transparent 1px 18px); border-radius:50% 0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:right }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,4.9vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:end }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:39fr 61fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:2% 0; rotate:-6deg } }
    @keyframes drift { from { transform:translateY(-10px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
