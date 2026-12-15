<script lang="ts">
  import '@fontsource-variable/space-grotesk';
</script>

<main>
  <header>
    <span>Profile 15</span>
    <span>Reef slope</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Nautilus">
      <defs><path id="name14" d="M27 313Q289 694 573 319"/></defs>
      <g transform="translate(100 23) scale(.67)">
        <g class="specimen" id="study14">
          <circle cx="300" cy="300" r="268" fill="var(--shade)"/>{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <path d="M0 0Q-65 -208 0 -282Q105 -215 108 -111Z" transform={'translate(300 300) rotate('+j*32+') scale('+(1-j*.054)+')'} stroke="var(--paper)" stroke-width="3" fill={j%3?'var(--spot)':'var(--ink)'}/>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="119">
        <textPath href="#name14" startOffset="4%" textLength="534" lengthAdjust="spacingAndGlyphs">Nautilus</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◇</span>
    <h1>Air chambers</h1>
    <p>Older chambers stay sealed behind the growing animal.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Nautilus">
      <use href="#study14" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(92.3% 0.027 281.3); --ink: oklch(20.2% 0.045 283.5); --spot: oklch(55.5% 0.184 263.7); --shade: oklch(79.0% 0.054 301.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(150deg,transparent 0 56%,color-mix(in oklch,var(--shade) 47%,transparent) 56%); border-radius:0 50% 0 0 }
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
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:53fr 47fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 4.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { rotate:7deg; translate:1% -2% } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
