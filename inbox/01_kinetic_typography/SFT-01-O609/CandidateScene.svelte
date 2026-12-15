<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
</script>

<main>
  <header>
    <span>Figure 09</span>
    <span>Sand dunes</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Scarab">
      <defs><path id="name8" d="M30 452L554 94"/></defs>
      <g transform="translate(39 28) scale(.92)">
        <g class="specimen" id="study8">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><path d="M216 213L122 126L143 38M167 305L70 268L38 321M179 398L76 477L129 549" fill="none" stroke="var(--ink)" stroke-width="27" /><path d="M292 199C90 95 83 533 292 543ZM282 179L178 167Q188 82 285 63Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="7" /><path d="M273 234Q128 252 263 485Z" fill="var(--shade)" stroke="none" stroke-width="3" /></g>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="146">
        <textPath href="#name8" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">SCARAB</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">△</span>
    <h1>Armoured back</h1>
    <p>Two hardened covers part to release the flight wings.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Scarab">
      <use href="#study8" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.4% 0.052 270.5); --ink: oklch(92.7% 0.035 273.3); --spot: oklch(72.2% 0.145 275.2); --shade: oklch(58.8% 0.175 274.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:repeating-linear-gradient(45deg,transparent 0 23px,color-mix(in oklch,var(--ink) 13%,transparent) 23px 24px); border-radius:0 }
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
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:48fr 52fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:0 4%;scale:.89 1 } }
    @keyframes drift { from { transform:translateY(-10px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
