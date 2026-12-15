<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
</script>

<main>
  <header>
    <span>Figure 31</span>
    <span>Orchard</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Owl">
      <defs><path id="name30" d="M49 184Q279 33 560 161"/></defs>
      <g transform="translate(89 131) scale(.74)">
        <g class="specimen" id="study30">
          <path d="M91 45L219 133H382L511 54Q455 195 496 354Q501 516 314 558Q115 548 95 372Q143 157 91 45" fill="var(--shade)" stroke="none" stroke-width="3" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><circle cx="207" cy="253" r="103" fill="var(--paper)"/><circle cx="212" cy="255" r="68" fill="var(--spot)"/><circle cx="217" cy="256" r="34" fill="var(--ink)"/></g>
        {/each}<path d="M261 323L300 396L339 322" fill="var(--ink)" stroke="none" stroke-width="3" />
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="146">
        <textPath href="#name30" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">Owl</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◎</span>
    <h1>Facial disc</h1>
    <p>A ring of feathers gathers sound toward the ears.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Owl">
      <use href="#study30" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.6% 0.047 302.1); --ink: oklch(90.7% 0.036 49.2); --spot: oklch(61.3% 0.204 17.4); --shade: oklch(44.3% 0.115 299.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:repeating-linear-gradient(45deg,transparent 0 23px,color-mix(in oklch,var(--ink) 13%,transparent) 23px 24px); border-radius:0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:right }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:end }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:48fr 52fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:.85;rotate:-5deg } }
    @keyframes drift { from { transform:translateY(-13px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
div{background:radial-gradient(ellipse at 50% 65%,var(--spot) 32%,transparent 32.4%),linear-gradient(146deg,var(--shade),transparent 61%);border-radius:50% 50% 0 0;}
section {text-align:left} h1 {font-style:italic; color:var(--spot)}
</style>
