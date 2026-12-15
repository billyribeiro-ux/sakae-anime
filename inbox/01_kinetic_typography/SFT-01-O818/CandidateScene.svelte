<script lang="ts">
  import '@fontsource-variable/fraunces';
  const headline = 'Root';
</script>

<main>
  <header><span>Living city</span><span>Issue 18</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      <path d="M390 -40L339 105L124 168L37 294M133 165L201 288M347 109L396 285M323 89L631 186L782 102M565 170L675 275M494 136L545 45" fill="none" stroke="var(--shade)" stroke-width="28" />{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <circle cx={44+127*j} cy={282-51*(j%2)} r="31" fill="var(--spot)"/>
        {/each}
    </svg>
  </div>
  <h2>Hidden network</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Living city</strong>
    <h3>Hidden network</h3>
    <p>A transparent tunnel reveals the branching roots beneath the square.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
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
  main { display:grid; height:100dvh; grid-template-areas:"agency" "picture" "letters" "story" "action"; grid-template-rows:auto 1.2fr 1fr auto auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(18vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {border-top:.09em solid; border-bottom:.13em solid} b:nth-child(odd){background:var(--shade);color:var(--paper); rotate:4deg}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:center }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; outline:1px dashed var(--spot);outline-offset:3px }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency agency" "story picture" "action picture" "letters letters";grid-template-rows:auto .68fr auto 1fr;grid-template-columns:45fr 55fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(4.4vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 2.22s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:scaleY(.75) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(0%)} }
  }
</style>
