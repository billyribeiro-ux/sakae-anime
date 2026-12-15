<script lang="ts">
  import '@fontsource-variable/space-grotesk';
</script>

<main>
  <header>
    <span>Entry 35</span>
    <span>Oyster bed</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Pearl">
      <defs><path id="name34" d="M128 63V551"/></defs>
      <g transform="translate(103 85) scale(.79)">
        <g class="specimen" id="study34">
          {#each Array.from({length:32},(_,index)=>index) as j (j)}
          <circle cx={300-j*2.1} cy={300-j*3} r={270-j*8} fill={'oklch('+(52+1.44*j)+'% .09 '+(211+4*j)+')'}/>
        {/each}<circle cx="183" cy="149" r="34" fill="var(--paper)"/>
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="135">
        <textPath href="#name34" startOffset="4%" textLength="424" lengthAdjust="spacingAndGlyphs">Pearl</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◯</span>
    <h1>Layered light</h1>
    <p>Thin layers of nacre reflect and interfere with light.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Pearl">
      <use href="#study34" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(19.9% 0.043 264.6); --ink: oklch(95.3% 0.022 260.7); --spot: oklch(88.8% 0.150 174.8); --shade: oklch(52.3% 0.140 275.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "detail" "art" "button"; grid-template-rows:auto auto 1fr auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(90deg,color-mix(in oklch,var(--shade) 27%,transparent) 21%,transparent 21%); border-radius:0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:center }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5.5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:center }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:57fr 43fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:1.11 .91 } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
