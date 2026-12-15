<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
</script>

<main>
  <header>
    <span>Profile 27</span>
    <span>Farm roofs</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Swallow">
      <defs><path id="name26" d="M27 313Q289 694 573 319"/></defs>
      <g transform="translate(100 23) scale(.67)">
        <g class="specimen" id="study26">
          <path d="M28 321Q195 275 303 117L332 52L364 92L407 104L355 128Q340 184 550 261L351 227Q293 295 562 573L312 420L172 584Q283 300 243 240Z" fill="var(--ink)" stroke="none" stroke-width="3" /><path d="M274 177L355 154L308 269Z" fill="var(--spot)" stroke="none" stroke-width="3" /><circle cx="349" cy="87" r="7" fill="var(--paper)"/>
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="119">
        <textPath href="#name26" startOffset="4%" textLength="534" lengthAdjust="spacingAndGlyphs">Swallow</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">×</span>
    <h1>Forked tail</h1>
    <p>The outer tail feathers fan apart during tight turns.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Swallow">
      <use href="#study26" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.2% 0.022 95.3); --ink: oklch(26.1% 0.006 134.9); --spot: oklch(47.2% 0.027 60.7); --shade: oklch(52.1% 0.137 36.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { translate:2% 0; rotate:-6deg } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
