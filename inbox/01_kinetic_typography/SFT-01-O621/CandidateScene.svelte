<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
</script>

<main>
  <header>
    <span>Form 21</span>
    <span>Limestone cave</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Bat">
      <defs><path id="name20" d="M58 193Q314 -4 542 193"/></defs>
      <g transform="translate(54 110) scale(.8)">
        <g class="specimen" id="study20">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><path d="M300 197L255 143L226 225Q147 113 7 135Q100 196 64 317Q169 239 188 384Q262 340 300 487Z" fill="var(--ink)" stroke="none" stroke-width="3" /><path d="M268 317L105 187Q185 217 187 346" fill="none" stroke="var(--spot)" stroke-width="7" /><circle cx="276" cy="216" r="7" fill="var(--paper)"/></g>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="130">
        <textPath href="#name20" startOffset="4%" textLength="440" lengthAdjust="spacingAndGlyphs">Bat</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◯</span>
    <h1>Wing fingers</h1>
    <p>Long finger bones support a wide, flexible membrane.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Bat">
      <use href="#study20" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.9% 0.024 181.4); --ink: oklch(94.0% 0.042 87.4); --spot: oklch(78.1% 0.124 70.2); --shade: oklch(46.7% 0.055 190.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:radial-gradient(ellipse at center,transparent 52%,color-mix(in oklch,var(--spot) 22%,transparent) 52.5%); border-radius:4px }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:left }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:start }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:49fr 51fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:1.11 .91 } }
    @keyframes drift { from { transform:translateY(-13px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
