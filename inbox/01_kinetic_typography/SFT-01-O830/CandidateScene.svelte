<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const headline = 'IRIS';
</script>

<main>
  <header><span>Light station</span><span>Issue 30</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      {#each Array.from({length:21},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(17.143*j-0)+' 409 154)'}><path d="M410 144L257 143L263 61L392 113" fill="var(--shade)"/></g>
        {/each}<circle cx="409" cy="154" r="74" fill="var(--spot)"/><circle cx="409" cy="154" r="39" fill="var(--ink)"/>
    </svg>
  </div>
  <h2>A changing aperture</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Light station</strong>
    <h3>A changing aperture</h3>
    <p>The southern lens opens a circular view into the harbour below.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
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
  main { display:grid; height:100dvh; grid-template-areas:"agency" "picture" "letters" "story" "action"; grid-template-rows:auto 1.2fr 1fr auto auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(18vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {border-inline:1px solid; border-radius:30% 30% 50% 50%} b:nth-child(even){background:var(--ink);color:var(--paper)}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:center }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; border-bottom:1px solid }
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
    @keyframes flip { 50%,100% { transform:rotateX(45deg) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(2%)} }
  }
div {background:repeating-conic-gradient(from 8deg,transparent 0 11deg,var(--shade) 11deg 13deg);clip-path:polygon(11% 0,100% 12%,85% 100%,0 87%)} svg {scale:1.32} b{border-radius:0 56% 0 56%;border-width:3px} h2{color:var(--spot);font-style:italic}
  h1 {perspective:2050px;scale:.93}
  b:nth-child(even) {border-radius:50%}
  h2 {text-align:left}
</style>
