<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
</script>

<main>
  <header>
    <span>Entry 06</span>
    <span>Lakeside</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Reed">
      <defs><path id="name5" d="M128 63V551"/></defs>
      <g transform="translate(103 85) scale(.79)">
        <g class="specimen" id="study5">
          <path d="M283 21Q224 275 347 587M335 552Q291 471 115 319M337 579Q303 425 506 233" fill="none" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:24},(_,index)=>index) as j (j)}
          <g transform={'translate('+(256+12*Math.sin(j*.4))+' '+(61+j*11)+') rotate('+(j%2?42:-42)+')'}><ellipse cy="-49" rx="17" ry="73" fill={j%3?'var(--spot)':'var(--shade)'}/></g>
        {/each}
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="135">
        <textPath href="#name5" startOffset="4%" textLength="424" lengthAdjust="spacingAndGlyphs">REED</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">×</span>
    <h1>Wind vane</h1>
    <p>A plume of small flowers moves with the slightest change of wind.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Reed">
      <use href="#study5" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(86.0% 0.032 86.5); --ink: oklch(23.9% 0.006 91.6); --spot: oklch(45.3% 0.128 35.7); --shade: oklch(67.9% 0.077 92.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; padding:4dvh 6vw; display:grid; gap:2dvh; height:100dvh; grid-template-areas:"detail" "art" "head" "button"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  div { grid-area:art; min-height:0; position:relative; background:linear-gradient(90deg,color-mix(in oklch,var(--shade) 27%,transparent) 21%,transparent 21%); border-radius:0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:center }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,6vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:center }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"head art" "detail art" "button art"; grid-template-rows:auto 1fr auto; grid-template-columns:43fr 57fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.5s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 6s ease-in-out alternate infinite }
    @keyframes breathe { to { translate:2% 0; rotate:-6deg } }
    @keyframes drift { from { transform:translateY(-13px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
