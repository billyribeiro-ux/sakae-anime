<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
</script>

<main>
  <header>
    <span>Study 19</span>
    <span>Lagoon</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Ray">
      <defs><path id="name18" d="M30 169H572"/></defs>
      <g transform="translate(83 124) scale(.73)">
        <g class="specimen" id="study18">
          <path d="M43 241Q167 122 243 119Q300 16 370 115Q516 162 577 245Q432 257 313 359Q159 260 43 241" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M309 315C253 523 461 407 397 577" fill="none" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><circle cx="274" cy="145" r="15" fill="var(--ink)"/><circle cx="205" cy="185" r="9" fill="var(--paper)"/><circle cx="97" cy="234" r="8" fill="var(--paper)"/><circle cx="146" cy="210" r="13" fill="var(--paper)"/><circle cx="256" cy="272" r="7" fill="var(--paper)"/></g>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="139">
        <textPath href="#name18" startOffset="4%" textLength="486" lengthAdjust="spacingAndGlyphs">RAY</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">✳</span>
    <h1>Undulation</h1>
    <p>Waves move along the edges of broad pectoral fins.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Ray">
      <use href="#study18" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(19.1% 0.060 286.7); --ink: oklch(96.6% 0.003 128.5); --spot: oklch(87.8% 0.189 127.4); --shade: oklch(54.1% 0.132 272.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,4.9vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { scale:.92 1.05 } }
    @keyframes drift { from { transform:translateY(-10px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
