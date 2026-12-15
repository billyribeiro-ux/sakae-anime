<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
</script>

<main>
  <header>
    <span>Plate 20</span>
    <span>Polar night</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Aurora">
      <defs><path id="name19" d="M50 511Q36 80 473 70"/></defs>
      <g transform="translate(81 94) scale(.87)">
        <g class="specimen" id="study19">
          {#each Array.from({length:58},(_,index)=>index) as j (j)}
          <rect width="8" height={155+207*Math.abs(Math.cos(.146*j))} x={8+j*10} y={161+116*Math.sin(.123*j)} fill={'oklch(73% .21 '+(163+j*2)+')'}/>
        {/each}
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="128">
        <textPath href="#name19" startOffset="4%" textLength="500" lengthAdjust="spacingAndGlyphs">Aurora</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">×</span>
    <h1>Curtain</h1>
    <p>Light traces charged particles entering the upper atmosphere.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Aurora">
      <use href="#study19" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(22.7% 0.067 288.9); --ink: oklch(97.2% 0.019 196.8); --spot: oklch(92.4% 0.106 197.7); --shade: oklch(70.4% 0.167 314.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5.5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { translate:2% 0; rotate:-6deg } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
