<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
</script>

<main>
  <header>
    <span>Study 07</span>
    <span>Temple pond</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Koi">
      <defs><path id="name6" d="M30 169H572"/></defs>
      <g transform="translate(83 124) scale(.73)">
        <g class="specimen" id="study6">
          <path d="M219 131C165 54 411 -15 399 103Q389 210 276 274C165 350 262 449 316 471Q417 411 478 466Q418 505 454 578Q360 580 300 498C127 460 79 257 219 131" fill="var(--ink)" stroke="none" stroke-width="3" /><path d="M216 128Q282 201 378 168L326 263Q224 274 213 370L162 299ZM232 429Q301 409 315 465L291 478Z" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M241 198Q106 123 63 269L185 249ZM345 212Q441 158 471 284L325 239" fill="var(--shade)" stroke="none" stroke-width="3" /><circle cx="334" cy="77" r="10" fill="var(--paper)"/>
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="139">
        <textPath href="#name6" startOffset="4%" textLength="486" lengthAdjust="spacingAndGlyphs">Koi</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◯</span>
    <h1>Fin rays</h1>
    <p>The tail sweeps sideways and the front fins steer.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Koi">
      <use href="#study6" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(30.0% 0.051 20.5); --ink: oklch(94.2% 0.028 86.6); --spot: oklch(73.8% 0.137 37.6); --shade: oklch(59.8% 0.033 142.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(0deg,transparent 0 75%,color-mix(in oklch,var(--spot) 40%,transparent) 75%); border-radius:36px }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:left }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:start }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:64fr 36fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:1.11 .91 } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
