<script lang="ts">
  import '@fontsource-variable/unbounded';
</script>

<main>
  <header>
    <span>Form 04</span>
    <span>Roadside</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Nettle">
      <defs><path id="name3" d="M58 193Q314 -4 542 193"/></defs>
      <g transform="translate(54 110) scale(.8)">
        <g class="specimen" id="study3">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><path d="M300 24L223 119L216 83L156 193L120 173L119 241L73 215L98 303L62 302L108 386L71 394L140 454L121 467L300 519Z" fill="var(--spot)" stroke="none" stroke-width="3" /><path d="M300 511L118 356M300 413L111 251M300 302L153 175M300 206L219 120" fill="none" stroke="var(--paper)" stroke-width="7" /></g>
        {/each}<path d="M300 49V597" fill="none" stroke="var(--ink)" stroke-width="9" />
        </g>
      </g>
      <text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="130">
        <textPath href="#name3" startOffset="4%" textLength="440" lengthAdjust="spacingAndGlyphs">NETTLE</textPath>
      </text>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">+</span>
    <h1>Saw edge</h1>
    <p>Small forward teeth repeat along the broad leaf margin.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Nettle">
      <use href="#study3" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(67.3% 0.217 34.5); --ink: oklch(18.5% 0.020 293.5); --spot: oklch(96.6% 0.032 87.3); --shade: oklch(30.1% 0.104 313.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,4.9vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { rotate:10deg } }
    @keyframes drift { from { transform:translateY(-10px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
