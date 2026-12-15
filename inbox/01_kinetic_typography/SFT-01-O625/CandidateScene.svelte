<script lang="ts">
  import '@fontsource-variable/space-grotesk';
</script>

<main>
  <header>
    <span>Plate 25</span>
    <span>High cloud</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Frost">
      <defs><path id="name24" d="M50 511Q36 80 473 70"/></defs>
      <g transform="translate(81 94) scale(.87)">
        <g class="specimen" id="study24">
          {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(60.0*j-0)+' 300 300)'}><path d="M300 300V12M300 115L248 72M300 115L352 72M300 210L201 132M300 210L399 132" fill="none" stroke="var(--spot)" stroke-width="17" /><path d="M300 282L219 170L300 215L376 170Z" fill="var(--shade)" stroke="none" stroke-width="3" /></g>
        {/each}<circle cx="300" cy="300" r="45" fill="var(--ink)"/>
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="128">
        <textPath href="#name24" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">Frost</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">+</span>
    <h1>Six axes</h1>
    <p>Ice crystals follow a hexagonal lattice.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Frost">
      <use href="#study24" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.4% 0.041 214.1); --ink: oklch(27.2% 0.071 281.8); --spot: oklch(45.2% 0.203 307.0); --shade: oklch(54.4% 0.072 257.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:radial-gradient(circle at 61% 62%,color-mix(in oklch,var(--shade) 31%,transparent) 42%,transparent 42.4%); border-radius:50% }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:left }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5.5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:start }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:54fr 46fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { rotate:10deg } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
