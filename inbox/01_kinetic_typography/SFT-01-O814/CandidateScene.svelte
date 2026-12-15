<script lang="ts">
  import '@fontsource-variable/unbounded';
  const headline = 'KICK';
</script>

<main>
  <header><span>Culture desk</span><span>Issue 14</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(139+j*263)+' 157)'}><rect x="-123" y="-126" width="244" height="252" fill="var(--spot)"/><circle r="113" fill="var(--ink)"/><circle r="68" fill="var(--paper)"/><circle r="45" fill="var(--shade)"/></g>
        {/each}
    </svg>
  </div>
  <h2>Bass under the bridge</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Culture desk</strong>
    <h3>Bass under the bridge</h3>
    <p>A travelling sound system sets up beneath the freight interchange.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(44.2% 0.246 286.2); --ink: oklch(99.6% 0.020 106.8); --spot: oklch(96.6% 0.194 111.1); --shade: oklch(63.6% 0.236 1.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; height:100dvh; grid-template-areas:"agency" "picture" "letters" "story" "action"; grid-template-rows:auto 1.2fr 1fr auto auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(16.5vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b { border:2px solid; border-radius:8px;box-shadow:4px 4px var(--shade) } b:nth-child(even){translate:0 -9%}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:right }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; rotate:-3deg }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency agency" "story picture" "action picture" "letters letters";grid-template-rows:auto .68fr auto 1fr;grid-template-columns:45fr 55fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(3.7vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 2.22s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:rotateY(24deg) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(1%)} }
  }
h1 {margin-top:4dvh; pointer-events:none} main > button {z-index:1}
</style>
