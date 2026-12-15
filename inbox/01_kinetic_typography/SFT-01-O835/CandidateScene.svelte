<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const headline = 'CHIME';
</script>

<main>
  <header><span>Music lab</span><span>Issue 35</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      {#each Array.from({length:21},(_,index)=>index) as j (j)}
          <rect x={11+j*37} width="25" y={22+j*77%108} height={212-j*7} rx="13" fill={j%3?'var(--spot)':'var(--shade)'}/>
        {/each}
    </svg>
  </div>
  <h2>Wind made audible</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Music lab</strong>
    <h3>Wind made audible</h3>
    <p>A row of glass rods transforms a sea breeze into a soft chord.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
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
  main { display:grid; height:100dvh; grid-template-areas:"agency" "story" "picture" "letters" "action"; grid-template-rows:auto auto 1fr 1fr auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(15.4vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {border-bottom:.08em solid; background:var(--ink);color:var(--paper)} b:nth-child(3n){background:var(--spot)}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:right }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; background:linear-gradient(64deg,var(--paper) 70%,color-mix(in oklch,var(--shade) 24%,transparent) 70%) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency agency" "letters letters" "story picture" "action picture";grid-template-rows:auto 1fr .72fr auto;grid-template-columns:45fr 55fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(4.4vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 2.54s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:translateY(-11%) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(2%)} }
  }
main {background:repeating-linear-gradient(15deg,transparent 0 29px,color-mix(in oklch,var(--shade) 30%,transparent) 29px 31px),var(--paper)} h1{rotate:-3deg; scale:.91; margin-top:2dvh} b:nth-child(odd){background:var(--shade);color:var(--ink)} div{background:var(--ink);border-radius:50%} h2{font-style:italic}
  @media(min-width:920px) {
    main { grid-template-areas:"agency letters" "story letters" "picture letters" "action letters"; grid-template-columns:65fr 35fr; grid-template-rows:auto auto 1fr auto }
    h1 { flex-direction:column; font-size:12dvh; rotate:0deg; scale:.98; margin:0 }
    b { min-height:0; border:0; border-radius:0 3rem }
    b:nth-child(odd) { border-radius:3rem 0 }
    div { border-radius:100% 0 100% 0 / 28% 0 28% 0 }
  }
</style>
