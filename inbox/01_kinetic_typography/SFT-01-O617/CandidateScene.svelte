<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
</script>

<main>
  <header>
    <span>Specimen 17</span>
    <span>River plain</span>
  </header>
  <div>
    <svg viewBox="0 0 600 600" role="img" aria-label="Crane">
      <defs><path id="name16" d="M41 501Q151 195 551 369"/></defs>
      <g transform="translate(0 -33) scale(.96)">
        <g class="specimen" id="study16">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={j ? 'translate(600 0) scale(-1 1)' : 'translate(0 0)'}><path d="M300 292Q171 117 15 101L73 162L35 171L141 220H89L300 341" fill="var(--ink)" stroke="none" stroke-width="3" /></g>
        {/each}<path d="M299 496L301 125Q302 86 367 115" fill="none" stroke="var(--ink)" stroke-width="24" /><circle cx="336" cy="104" r="29" fill="var(--spot)"/><path d="M369 104L558 123L362 124Z" fill="var(--shade)" stroke="none" stroke-width="3" />
        </g>
      </g>
      <g transform="translate(62 53) scale(.83)"><text fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="105">
        <textPath href="#name16" startOffset="4%" textLength="497" lengthAdjust="spacingAndGlyphs">Crane</textPath>
      </text></g>
    </svg>
  </div>
  <section>
    <span aria-hidden="true">◎</span>
    <h1>Glide</h1>
    <p>A crane flies with neck and legs extended.</p>
  </section>
  <button popovertarget="loupe">Magnify　＋</button>
  <aside id="loupe" popover="auto" aria-label="Large illustration">
    <svg viewBox="0 0 600 600" role="img" aria-label="Crane">
      <use href="#study16" />
    </svg>
    <button popovertarget="loupe" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(91.7% 0.032 73.5); --ink: oklch(27.9% 0.021 196.0); --spot: oklch(47.9% 0.184 30.5); --shade: oklch(59.4% 0.038 170.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  h1 { font-weight:inherit; margin:.15em 0; font-size:clamp(2rem,5vw,7.5rem); overflow-wrap:anywhere; line-height:1.03 }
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
    @keyframes breathe { to { scale:.85;rotate:-5deg } }
    @keyframes drift { from { transform:translateY(-12px) rotate(-4deg) } to { transform:translateY(11px) rotate(3deg) } }
  }
</style>
