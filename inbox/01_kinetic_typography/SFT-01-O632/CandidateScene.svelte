<script lang="ts">
  import '@fontsource-variable/archivo';
</script>

<main>
  <header>
    <span>Profile 32</span>
    <span>River woods</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Maple">
      <defs><path id="name31" d="M27 313Q289 694 573 319"/></defs>
      <g transform="translate(100 23) scale(.67)">
        <g class="specimen" id="study31">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><path d="M300 173Q232 360 39 494C-61 285 179 123 300 173" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M263 207Q106 265 62 460" fill="none" stroke="var(--ink)" stroke-width="5" /><circle cx="259" cy="186" r="41" fill="var(--shade)"/></g>
        {/each}<path d="M300 186V62" fill="none" stroke="var(--ink)" stroke-width="8" />
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="119">
        <textPath href="#name31" startOffset="4%" textLength="534" lengthAdjust="spacingAndGlyphs">MAPLE</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">+</span>
    <h1>Winged pair</h1>
    <p>A falling winged fruit turns like a rotor.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Maple">
      <use href="#study31" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(41.4% 0.188 261.8); --ink: oklch(95.7% 0.027 95.3); --spot: oklch(87.5% 0.170 98.5); --shade: oklch(18.9% 0.019 235.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "detail" "art" "button"; grid-template-rows:auto auto 1fr auto; overflow:clip }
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
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:47fr 53fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { rotate:10deg } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
