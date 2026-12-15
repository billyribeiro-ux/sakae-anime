<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
</script>

<main>
  <header>
    <span>Profile 10</span>
    <span>Dry creek</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Opal">
      <defs><path id="name9" d="M27 313Q289 694 573 319"/></defs>
      <g transform="translate(100 23) scale(.67)">
        <g class="specimen" id="study9">
          <path d="M75 226L236 45L443 74L558 234L445 511L302 576L129 467Z" fill="var(--ink)" stroke="none" stroke-width="3" />{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <path d="M0 0L169 -46L285 14L385 -26L297 22L148 -11Z" transform={'translate('+(102+29*Math.sin(j))+' '+(142+j*21)+')'} fill={'oklch(75% .18 '+(139+13*j)+')'}/>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="119">
        <textPath href="#name9" startOffset="4%" textLength="534" lengthAdjust="spacingAndGlyphs">Opal</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◎</span>
    <h1>Colour play</h1>
    <p>Tiny silica spheres scatter light into shifting bands of colour.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Opal">
      <use href="#study9" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(24.2% 0.042 231.4); --ink: oklch(95.0% 0.034 314.1); --spot: oklch(75.1% 0.174 340.8); --shade: oklch(61.1% 0.186 279.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"head" "art" "detail" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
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
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:47fr 53fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 4s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:.85;rotate:-5deg } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
