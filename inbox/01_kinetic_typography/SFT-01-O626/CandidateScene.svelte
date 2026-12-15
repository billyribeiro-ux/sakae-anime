<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
</script>

<main>
  <header>
    <span>Figure 26</span>
    <span>Wood pasture</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Oak">
      <defs><path id="name25" d="M30 452L554 94"/></defs>
      <g transform="translate(39 28) scale(.92)">
        <g class="specimen" id="study25">
          <path d="M130 235Q89 450 300 548Q522 432 470 235" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M70 280C22 39 567 39 534 279Q350 211 70 280" fill="var(--ink)" stroke="none" stroke-width="3" /><path d="M287 149L324 44" fill="none" stroke="var(--shade)" stroke-width="31" />{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <path d="M0 0Q30 58 64 0" stroke="var(--paper)" stroke-width="5" fill="none" transform={'translate('+(105+66*j)+' 179)'}/>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="146">
        <textPath href="#name25" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">OAK</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">✳</span>
    <h1>Acorn cap</h1>
    <p>Overlapping scales form a cup beneath the nut.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Oak">
      <use href="#study25" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(25.8% 0.004 308.3); --ink: oklch(93.6% 0.015 80.7); --spot: oklch(80.0% 0.073 72.7); --shade: oklch(49.6% 0.095 44.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "detail" "art" "button"; grid-template-rows:auto auto 1fr auto; overflow:clip }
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
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:52fr 48fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:.92 1.05 } }
    @keyframes drift { from { transform:translateY(-13px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
