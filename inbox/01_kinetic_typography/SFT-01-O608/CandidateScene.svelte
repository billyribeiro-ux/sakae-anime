<script lang="ts">
  import '@fontsource-variable/fraunces';
</script>

<main>
  <header>
    <span>Plate 08</span>
    <span>Deep shade</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Fern">
      <defs><path id="name7" d="M50 511Q36 80 473 70"/></defs>
      <g transform="translate(81 94) scale(.87)">
        <g class="specimen" id="study7">
          <path d="M274 593C217 376 116 268 197 149S488 106 471 228S281 338 318 201Q353 142 389 215" fill="none" stroke="var(--spot)" stroke-width="28" />{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <ellipse rx="94" ry="25" transform={'translate('+(j%2?123+j*6:256+j*6)+' '+(249+j*23)+') rotate('+(j%2?31:-31)+')'} fill={j%2?'var(--shade)':'var(--spot)'}/>
        {/each}
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="128">
        <textPath href="#name7" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">Fern</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◇</span>
    <h1>Fiddlehead</h1>
    <p>A coiled young frond gradually opens from its base.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Fern">
      <use href="#study7" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.7% 0.015 33.1); --ink: oklch(28.3% 0.046 341.6); --spot: oklch(45.4% 0.150 8.1); --shade: oklch(69.1% 0.088 35.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "detail" "art" "button"; grid-template-rows:auto auto 1fr auto; overflow:clip }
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
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:46fr 54fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { rotate:7deg; translate:1% -2% } }
    @keyframes drift { from { transform:translateY(-11px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
