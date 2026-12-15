<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const headline = 'Vault';
</script>

<main>
  <header><span>Archive service</span><span>Issue 11</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      <rect x="14" y="28" width="771" height="267" rx="38" fill="var(--shade)"/>{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <rect x={39+j*68} y="59" width="57" height="211" fill={j%4?'var(--ink)':'var(--spot)'}/>
        {/each}<circle cx="397" cy="155" r="104" fill="var(--paper)"/><circle cx="397" cy="155" r="72" fill="var(--spot)"/><circle cx="397" cy="155" r="44" fill="var(--paper)"/>
    </svg>
  </div>
  <h2>The memory bank</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Archive service</strong>
    <h3>The memory bank</h3>
    <p>Original film reels arrive in a temperature stable vault under the river.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(21.9% 0.024 181.4); --ink: oklch(94.0% 0.042 87.4); --spot: oklch(78.1% 0.124 70.2); --shade: oklch(46.7% 0.055 190.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; height:100dvh; grid-template-areas:"agency" "story" "picture" "letters" "action"; grid-template-rows:auto auto 1fr 1fr auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(15.4vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {border-top:.09em solid; border-bottom:.13em solid} b:nth-child(odd){background:var(--shade);color:var(--paper); rotate:4deg}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:right }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; outline:1px dashed var(--spot);outline-offset:3px }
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
    @keyframes flip { 50%,100% { transform:scaleY(.75) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(-2%)} }
  }
b:nth-child(odd){color:var(--ink)}
  b {border:1px solid; border-radius:50%;font-style:italic}
  h1 {gap:1.1vw}
  div {outline:none; rotate:-8deg; clip-path:polygon(5% 9%,100% 0,100% 88%,0 100%)}
  main {background:repeating-linear-gradient(37deg,transparent 0 17px,oklch(90% .06 130/.08) 17px 18px),var(--paper)}
  @media(min-width:920px){
    main {grid-template-areas:"agency agency" "story letters" "picture letters" "action letters";grid-template-rows:auto auto 1fr auto;grid-template-columns:66fr 34fr}
    h1 {flex-direction:column; font-size:min(11vw,13dvh); margin-right:4vw}
    h2 {text-align:left}
  }
  @media(max-width:919px){
    h1{grid-area:letters;rotate:4deg} b{border-radius:0; font-style:normal}
    div{background:var(--spot);border-radius:50% 40% 0 0;rotate:0deg;clip-path:none}
    svg{scale:.85 .72}
    h2 {font-style:italic; text-align:left}
  }
</style>
