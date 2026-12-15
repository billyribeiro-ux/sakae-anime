<script lang="ts">
  import '@fontsource-variable/archivo';
</script>

<main>
  <header>
    <span>Specimen 22</span>
    <span>Grassland</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Thistle">
      <defs><path id="name21" d="M41 501Q151 195 551 369"/></defs>
      <g transform="translate(0 -33) scale(.96)">
        <g class="specimen" id="study21">
          <path d="M255 571Q242 464 311 261" fill="none" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:29},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(12.414*j-0)+' 300 257)'}><path d="M300 257L300 67M289 21L300 77L313 20" fill="none" stroke="var(--shade)" stroke-width="4" /></g>
        {/each}<circle cx="302" cy="252" r="61" fill="var(--spot)"/>
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="105">
        <textPath href="#name21" startOffset="4%" textLength="497" lengthAdjust="spacingAndGlyphs">THISTLE</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◇</span>
    <h1>Seed flight</h1>
    <p>Fine hairs carry a single fruit on the wind.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Thistle">
      <use href="#study21" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { rotate:7deg; translate:1% -2% } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
