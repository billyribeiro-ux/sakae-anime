<script lang="ts">
  import '@fontsource-variable/fraunces';
</script>

<main>
  <header>
    <span>Form 28</span>
    <span>Wet grass</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Iris">
      <defs><path id="name27" d="M58 193Q314 -4 542 193"/></defs>
      <g transform="translate(54 110) scale(.8)">
        <g class="specimen" id="study27">
          {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(120.0*j-0)+' 300 300)'}><path d="M300 300C216 255 131 3 284 45S390 204 300 300" fill="var(--shade)" stroke="none" stroke-width="3" /><path d="M300 300Q259 165 300 90Q347 162 300 300" fill="var(--spot)" stroke="none" stroke-width="3" /></g>
        {/each}{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(120.0*j-0)+' 300 300)'}><path d="M300 300Q427 403 302 519Q176 435 300 300" fill="var(--ink)" stroke="none" stroke-width="3" /><path d="M300 300L278 412L305 465L320 412Z" fill="var(--spot)" stroke="none" stroke-width="3" /></g>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="130">
        <textPath href="#name27" startOffset="4%" textLength="440" lengthAdjust="spacingAndGlyphs">Iris</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◯</span>
    <h1>Signal patch</h1>
    <p>A contrasting stripe guides visitors toward the flower centre.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Iris">
      <use href="#study27" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(19.8% 0.055 295.8); --ink: oklch(92.5% 0.020 40.5); --spot: oklch(74.8% 0.120 359.4); --shade: oklch(67.0% 0.119 285.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6.4vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { scale:1.11 .91 } }
    @keyframes drift { from { transform:translateY(-11px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
