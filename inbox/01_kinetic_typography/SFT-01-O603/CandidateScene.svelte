<script lang="ts">
  import '@fontsource-variable/newsreader';
</script>

<main>
  <header>
    <span>Profile 03</span>
    <span>Tidal marsh</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Ibis">
      <defs><path id="name2" d="M27 313Q289 694 573 319"/></defs>
      <g transform="translate(100 23) scale(.67)">
        <g class="specimen" id="study2">
          <path d="M321 347L332 561H263M363 322L398 553L337 568" fill="none" stroke="var(--ink)" stroke-width="10" /><path d="M506 292Q409 331 314 258Q229 198 228 142C209 91 135 125 161 168Q173 192 205 188Q198 412 399 393Q478 389 506 292" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M240 267Q319 181 482 295L551 293Q399 428 240 267" fill="var(--shade)" stroke="none" stroke-width="3" /><circle cx="182" cy="139" r="7" fill="var(--ink)"/><path d="M163 161Q53 186 62 326" fill="none" stroke="var(--ink)" stroke-width="14" />
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="119">
        <textPath href="#name2" startOffset="4%" textLength="534" lengthAdjust="spacingAndGlyphs">Ibis</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◎</span>
    <h1>Curved bill</h1>
    <p>A long bill probes soft mud while the feet move slowly.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Ibis">
      <use href="#study2" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(85.0% 0.020 72.5); --ink: oklch(27.9% 0.027 359.7); --spot: oklch(42.3% 0.100 34.4); --shade: oklch(50.6% 0.041 68.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(150deg,transparent 0 56%,color-mix(in oklch,var(--shade) 47%,transparent) 56%); border-radius:0 50% 0 0 }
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
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:53fr 47fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:.85;rotate:-5deg } }
    @keyframes drift { from { transform:translateY(-11px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
