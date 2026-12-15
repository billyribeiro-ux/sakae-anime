<script lang="ts">
  import '@fontsource-variable/archivo';
</script>

<main>
  <header>
    <span>Study 12</span>
    <span>Meadow</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Poppy">
      <defs><path id="name11" d="M30 169H572"/></defs>
      <g transform="translate(83 124) scale(.73)">
        <g class="specimen" id="study11">
          <path d="M294 590Q319 401 299 285" fill="none" stroke="var(--ink)" stroke-width="11" /><path d="M153 179Q131 381 284 415Q440 422 453 177" fill="var(--spot)" stroke="none" stroke-width="3" />{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(30.0*j-0)+' 300 183)'}><path d="M300 183L280 32L321 32Z" fill="var(--shade)" stroke="none" stroke-width="3" /></g>
        {/each}<circle cx="300" cy="183" r="64" fill="var(--ink)"/>
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="139">
        <textPath href="#name11" startOffset="4%" textLength="486" lengthAdjust="spacingAndGlyphs">POPPY</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">✳</span>
    <h1>Seed shaker</h1>
    <p>A dry capsule drops seeds through pores beneath its flat crown.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Poppy">
      <use href="#study11" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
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
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:36fr 64fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:.92 1.05 } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
