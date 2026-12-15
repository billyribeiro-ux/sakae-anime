<script lang="ts">
  import '@fontsource-variable/space-grotesk';
</script>

<main>
  <header>
    <span>Specimen 05</span>
    <span>Open ocean</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Jelly">
      <defs><path id="name4" d="M41 501Q151 195 551 369"/></defs>
      <g transform="translate(0 -33) scale(.96)">
        <g class="specimen" id="study4">
          {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <path d="M0 0Q-43 119 0 155T0 311" fill="none" stroke={j%3?'var(--ink)':'var(--shade)'} stroke-width="7" transform={'translate('+(109+j*36)+' 259) scale(1 '+(.71+.28*Math.sin(j))+')'}/>
        {/each}<path d="M49 273C85 -63 530 -38 551 273Q461 331 361 261Q248 323 172 267Q121 330 49 273" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M101 187Q301 246 512 190" fill="none" stroke="var(--paper)" stroke-width="19" />
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="105">
        <textPath href="#name4" startOffset="4%" textLength="497" lengthAdjust="spacingAndGlyphs">Jelly</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">✳</span>
    <h1>Bell stroke</h1>
    <p>The dome contracts and pushes water down for lift.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Jelly">
      <use href="#study4" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(25.7% 0.036 265.6); --ink: oklch(98.3% 0.010 228.9); --spot: oklch(79.3% 0.106 256.6); --shade: oklch(68.2% 0.126 312.0);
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
  div { grid-area:art; min-height:0; position:relative; background:repeating-radial-gradient(circle at 56% 20%,color-mix(in oklch,var(--spot) 33%,transparent) 0 1px,transparent 1px 18px); border-radius:50% 0 }
  svg { width:100%; height:100%; display:block; overflow:visible }
  div svg { position:absolute; inset:0 }
  header { grid-area:head; display:flex; justify-content:space-between; font:600 clamp(.82rem,1.18vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid; padding-bottom:.8em }
  section { grid-area:detail; align-self:center; position:relative; text-align:right }
  section span { color:var(--spot); font:clamp(2rem,4.5vw,5rem)/1 sans-serif }
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5.5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
  p { font:400 clamp(1rem,1.48vw,2rem)/1.38 system-ui; margin:.5em 0 }
  main > button { grid-area:button; justify-self:end }
  aside { width:min(83vw,73dvh); padding:1rem; background:var(--paper); color:inherit; border:1px solid }
  aside::backdrop { background:oklch(9% 0 0/.76) }
  aside svg { height:auto; aspect-ratio:1 }
  @media (min-width:940px) {
    main { grid-template-areas:"art head" "art detail" "art button"; grid-template-rows:auto 1fr auto; grid-template-columns:61fr 39fr; padding:7dvh 5vw; column-gap:5vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .specimen { transform-box:fill-box; transform-origin:center; animation:breathe 3.0s ease-in-out alternate infinite }
    text { transform-origin:300px 300px; animation:drift 5s ease-in-out alternate infinite }
    @keyframes breathe { to { scale:.92 1.05 } }
    @keyframes drift { from { transform:translateY(-9px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
