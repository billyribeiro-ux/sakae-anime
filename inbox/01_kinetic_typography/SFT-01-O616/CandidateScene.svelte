<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
</script>

<main>
  <header>
    <span>Form 16</span>
    <span>High woods</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Cedar">
      <defs><path id="name15" d="M58 193Q314 -4 542 193"/></defs>
      <g transform="translate(54 110) scale(.8)">
        <g class="specimen" id="study15">
          <path d="M300 24Q590 197 499 451Q301 653 108 451Q8 197 300 24Z" fill="var(--shade)" stroke="none" stroke-width="3" />{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <path d="M-190 0Q0 120 190 0Q0 239 -190 0Z" transform={'translate(300 '+(54+j*44)+') scale('+(Math.sin(.3*j+.24))+')'} fill={j%2?'var(--ink)':'var(--spot)'}/>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="130">
        <textPath href="#name15" startOffset="4%" textLength="440" lengthAdjust="spacingAndGlyphs">CEDAR</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">△</span>
    <h1>Seed scales</h1>
    <p>Upright cones release scales and seeds high in the canopy.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Cedar">
      <use href="#study15" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.1% 0.004 164.7); --ink: oklch(94.4% 0.017 99.6); --spot: oklch(58.6% 0.141 37.8); --shade: oklch(67.6% 0.022 145.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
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
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:51fr 49fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:0 4%;scale:.89 1 } }
    @keyframes drift { from { transform:translateY(-13px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
